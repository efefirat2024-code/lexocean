"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const PROGRESS_STEPS = [
  "Uploading document...",
  "Extracting contract text...",
  "Identifying clauses...",
  "Scoring risk factors...",
  "Generating executive summary...",
  "Finalizing report...",
];

type Status = "idle" | "dragging" | "analyzing";

export default function UploadPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((selected: File | null) => {
    if (!selected) return;
    if (selected.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }
    setError(null);
    setFile(selected);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setStatus("idle");
      handleFile(e.dataTransfer.files?.[0] ?? null);
    },
    [handleFile]
  );

  const startAnalysis = useCallback(() => {
    if (!file) return;
    setError(null);
    setStatus("analyzing");
  }, [file]);

  useEffect(() => {
    if (status !== "analyzing" || !file) return;

    let cancelled = false;
    let currentProgress = 0;
    const interval = setInterval(() => {
      if (currentProgress >= 90) return;
      currentProgress += Math.random() * 8 + 4;
      currentProgress = Math.min(currentProgress, 90);
      setProgress(currentProgress);
      setStepIndex(
        Math.min(
          PROGRESS_STEPS.length - 2,
          Math.floor((currentProgress / 90) * (PROGRESS_STEPS.length - 1))
        )
      );
    }, 350);

    (async () => {
      const body = new FormData();
      body.append("file", file);

      try {
        const res = await fetch("/api/analyze", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Analysis failed.");
        if (cancelled) return;

        clearInterval(interval);
        setProgress(100);
        setStepIndex(PROGRESS_STEPS.length - 1);
        sessionStorage.setItem("lexocean:lastAnalysis", JSON.stringify(data));

        window.setTimeout(() => {
          if (!cancelled) router.push("/analysis");
        }, 500);
      } catch (err) {
        if (cancelled) return;
        clearInterval(interval);
        setError(err instanceof Error ? err.message : "Analysis failed.");
        setStatus("idle");
        setProgress(0);
      }
    })();

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [status, file, router]);

  if (status === "analyzing") {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy/5">
            <svg
              className="h-8 w-8 animate-spin text-accent"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
              />
            </svg>
          </div>

          <h1 className="text-xl font-semibold tracking-tight text-navy">
            Analyzing your contract
          </h1>
          <p className="mt-2 text-sm text-muted">{PROGRESS_STEPS[stepIndex]}</p>

          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted">{Math.round(progress)}%</p>

          <p className="mt-8 text-xs text-muted">
            {file?.name ?? "contract.pdf"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-8 py-14">
      <h1 className="text-2xl font-semibold tracking-tight text-navy">
        Upload a contract
      </h1>
      <p className="mt-1 text-sm text-muted">
        Upload a maritime contract in PDF format to generate a risk analysis
        and executive report.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setStatus("dragging");
        }}
        onDragLeave={() => setStatus("idle")}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 text-center transition-colors ${
          status === "dragging"
            ? "border-accent bg-accent/5"
            : "border-border bg-white hover:border-accent/40 hover:bg-slate-50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-accent">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 8.25 12 3.75m0 0L7.5 8.25M12 3.75v12"
            />
          </svg>
        </div>

        {file ? (
          <>
            <p className="text-sm font-medium text-navy">{file.name}</p>
            <p className="mt-1 text-xs text-muted">
              {(file.size / 1024 / 1024).toFixed(2)} MB — click to replace
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-navy">
              Drag and drop your PDF here, or click to browse
            </p>
            <p className="mt-1 text-xs text-muted">PDF only, up to 25MB</p>
          </>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          disabled={!file}
          onClick={startAnalysis}
          className="inline-flex h-11 items-center justify-center rounded-full bg-navy px-8 text-sm font-medium text-white shadow-sm transition-colors hover:bg-navy-light disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Analyze Contract
        </button>
      </div>
    </div>
  );
}

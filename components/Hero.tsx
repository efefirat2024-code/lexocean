import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.12),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-navy shadow-sm">
            AI Maritime Contract Intelligence
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Review Maritime Contracts in Minutes.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            AI-powered contract intelligence built specifically for maritime
            professionals.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/upload"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-navy px-8 text-sm font-medium text-white shadow-lg shadow-navy/20 transition-all hover:bg-navy-light hover:shadow-xl hover:shadow-navy/25 sm:w-auto"
            >
              Upload Contract
            </Link>
            <button
              type="button"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-white px-8 text-sm font-medium text-navy transition-all hover:border-navy/20 hover:bg-slate-50 sm:w-auto"
            >
              Request Early Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

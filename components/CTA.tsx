export function CTA() {
  return (
    <section
      id="pricing"
      className="border-t border-border bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Ready to transform your contract workflow?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Join leading maritime operators on early access. Pricing tailored to
          fleet size.
        </p>
        <button
          type="button"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-navy px-8 text-sm font-medium text-white shadow-lg shadow-navy/20 transition-all hover:bg-navy-light"
        >
          Request Early Access
        </button>
      </div>
    </section>
  );
}

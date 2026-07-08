import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-white py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <p className="text-sm font-semibold tracking-tight text-navy">
          LexOcean
        </p>

        <div className="flex gap-8">
          <Link
            href="#product"
            className="text-sm text-muted transition-colors hover:text-navy"
          >
            Product
          </Link>
          <Link
            href="#pricing"
            className="text-sm text-muted transition-colors hover:text-navy"
          >
            Pricing
          </Link>
          <Link
            href="#contact"
            className="text-sm text-muted transition-colors hover:text-navy"
          >
            Contact
          </Link>
        </div>

        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} LexOcean. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

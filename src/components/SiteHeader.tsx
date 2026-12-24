import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-limewash/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link
          href="/"
          className="font-display text-2xl tracking-tight text-ink no-underline transition-colors hover:text-olive-text"
        >
          Studio Vellan
        </Link>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted"
        >
          <Link
            href="/"
            className="min-h-6 py-1 text-ink transition-colors hover:text-olive-text"
          >
            Selected work
          </Link>
          <Link
            href="/projects"
            className="min-h-6 py-1 transition-colors hover:text-ink"
          >
            Index
          </Link>
          <Link
            href="/studio"
            className="min-h-6 py-1 transition-colors hover:text-ink"
          >
            Studio
          </Link>
          <Link
            href="/services"
            className="min-h-6 py-1 transition-colors hover:text-ink"
          >
            Services
          </Link>
          <Link
            href="/enquiry"
            className="inline-flex min-h-9 items-center border border-ink px-3.5 py-1.5 text-ink transition-colors hover:bg-ink hover:text-limewash"
          >
            Enquiry
          </Link>
        </nav>
      </div>
      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[2px] w-full bg-olive"
      />
    </header>
  );
}

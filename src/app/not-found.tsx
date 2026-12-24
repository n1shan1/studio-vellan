import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-32">
      <p className="font-display text-lg italic text-olive-text">404</p>
      <h1 className="mt-3 font-display text-4xl font-normal text-ink sm:text-5xl">
        This room does not exist.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
        The page you requested could not be found. Return to the selected works
        or browse the full project index.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center border border-hairline px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
        >
          Project index
        </Link>
      </div>
    </div>
  );
}

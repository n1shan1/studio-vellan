import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-hairline bg-plaster/60">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-14 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl text-ink">Studio Vellan</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
            Interior architecture and material direction. Calm, light-led spaces
            built around honest stone, limewash, and timber.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <span className="inline-block border border-hairline bg-limewash px-2.5 py-1 font-medium text-olive-text">
              Concept project
            </span>
            <span>Generated architectural imagery</span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-medium text-ink">Studio contact</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>
              <a
                href="mailto:hello@studiovellan.example.com"
                className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
              >
                hello@studiovellan.example.com
              </a>
            </li>
            <li className="text-ink-muted">+1 (555) 014-8290</li>
            <li className="text-ink-muted">Fictional studio, concept demo</li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-sm font-medium text-ink">Practice</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>
              <Link
                href="/projects"
                className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
              >
                Project index
              </Link>
            </li>
            <li>
              <Link
                href="/studio"
                className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
              >
                Studio
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
              >
                Services and process
              </Link>
            </li>
            <li>
              <Link
                href="/enquiry"
                className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
              >
                Send a project enquiry
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

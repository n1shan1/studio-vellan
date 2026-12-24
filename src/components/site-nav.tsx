"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGES = [["/projects", "Projects"], ["/studio", "Studio"], ["/services", "Services"], ["/enquiry", "Enquiry"]] as const;

export function SiteNav({ label }: { label: string }) {
  const path = usePathname();
  return (
    <nav aria-label={label}>
      <ul>
        {PAGES.map(([href, name]) => (
          <li key={href}><Link href={href} aria-current={path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined}>{name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

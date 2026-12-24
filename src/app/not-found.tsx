import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page wrap">
      <h1 className="display">There&rsquo;s no room here.</h1>
      <p className="lead">The page may have moved, or the address has a typing mistake.</p>
      <p><Link href="/projects" className="button">See all projects</Link></p>
    </div>
  );
}

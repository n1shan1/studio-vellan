"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page wrap">
      <h1 className="display">This page didn&rsquo;t load.</h1>
      <p className="lead">Try again. If it still fails, come back in a few minutes.</p>
      <p><button type="button" className="button" onClick={reset}>Try again</button></p>
    </div>
  );
}

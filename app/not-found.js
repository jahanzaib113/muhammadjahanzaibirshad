import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="bg" aria-hidden="true">
        <div className="bg__grid" />
        <div className="bg__glow bg__glow--a" />
      </div>
      <div className="notfound__spot" aria-hidden="true" />
      <div className="notfound__inner">
        <p className="notfound__code">404</p>
        <h1>This page is off the stage</h1>
        <p>The link may be broken, or the page may have moved.</p>
        <Link href="/" className="btn btn--primary btn--lg">Back to the portfolio</Link>
      </div>
    </main>
  );
}

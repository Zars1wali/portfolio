import Link from "next/link";
import Arrow from "@/components/ui/Arrow";

export default function NotFound() {
  return (
    <div className="wrap lost">
      <p className="eyebrow">404</p>
      <h1 className="display">This page does not exist.</h1>
      <p className="lead">The address may be mistyped, or the page may have moved.</p>
      <div className="case__actions" style={{ marginTop: 8 }}>
        <Link className="btn btn--primary" href="/">
          Go to the home page
          <Arrow dir="right" />
        </Link>
        <Link className="btn btn--quiet" href="/projects">
          Browse the work
          <Arrow dir="right" />
        </Link>
      </div>
    </div>
  );
}

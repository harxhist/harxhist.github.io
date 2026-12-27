import Link from "next/link";
import { DotMatrix } from "@/components/DotMatrix";
import { Shell } from "@/components/Shell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <section className="panel hero compact">
        <h1>
          <DotMatrix text="404" />
        </h1>
        <div className="hero-foot">
          <p className="lead">This page doesn&apos;t exist, or it has been removed.</p>
          <p className="buttons">
            <Link className="button primary" href="/">
              Go to the home page
            </Link>
          </p>
        </div>
      </section>
    </Shell>
  );
}

import Link from "next/link";
import { Page } from "@/components/v2/Page";

export default function NotFound() {
  return (
    <Page>
      <section className="flex min-h-[70vh] flex-col justify-center pb-10 pt-4">
        <p className="rise v2-display text-[clamp(7rem,26vw,20rem)] font-bold leading-[0.8] tracking-[-0.05em] text-white">404</p>
        <h1 className="rise mt-6 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-0.03em]" style={{ "--delay": "80ms" } as React.CSSProperties}>
          This page doesn&rsquo;t exist.
        </h1>
        <p className="rise mt-5 max-w-[30rem] text-[1.0625rem] leading-[1.6]" style={{ "--delay": "160ms" } as React.CSSProperties}>
          It may have moved, or the link may be wrong. The work is still here.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--delay": "220ms" } as React.CSSProperties}>
          <Link href="/" className="v2-btn">
            Go home
          </Link>
          <Link href="/work" className="v2-btn v2-btn-ghost">
            See the work
          </Link>
        </div>
      </section>
    </Page>
  );
}

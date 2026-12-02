import Image from "next/image";
import Link from "next/link";
import type { Asset } from "@/lib/assets";
import type { Service } from "@/lib/site";
import { BagIcon, BoltIcon, CheckIcon, CodeIcon, PlusIcon, StackIcon } from "@/components/Icons";

const serviceIcons = [CodeIcon, StackIcon, BagIcon, BoltIcon];

/** Service cards: icon and title, a short line, then what is included. */
export function V2Services({ services }: { services: (Service & { includes: string[] })[] }) {
  return (
    <section id="services" className="pb-24 lg:pb-40" aria-labelledby="services-title">
      <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end">
        <div>
          <p className="v2-label">Services</p>
          <h2 id="services-title" className="v2-h2 mt-4 max-w-[12ch]">
            Solutions that deliver
          </h2>
        </div>
        <p className="text-[1.0625rem] leading-[1.6]">
          The same care on every project. The only difference is its size and what you need right now.
        </p>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {services.map((s, i) => {
          const Icon = serviceIcons[i % serviceIcons.length];
          return (
            <li key={s.title} className={`v2-glass flex flex-col rounded-xl p-6 md:p-8 ${i === 0 ? "!bg-[rgb(194_184_172/0.55)]" : ""}`}>
              <p className="v2-display flex items-center gap-3 text-[1.375rem] font-medium tracking-[-0.01em]">
                <span className="grid size-9 place-items-center rounded-md bg-black text-white">
                  <Icon size={18} />
                </span>
                {s.title}
              </p>
              <p className="mt-5 text-[1rem] leading-[1.6] opacity-85">{s.body}</p>
              <ul className="mt-6 flex flex-col gap-2.5 border-t border-black/10 pt-6">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.9375rem]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-black text-white">
                      <CheckIcon size={13} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="v2-btn mt-8 self-start">
                Start a project
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** A two-tone call to action. */
export function V2Cta({ email }: { email: string }) {
  return (
    <section id="start" className="pb-24 lg:pb-40" aria-labelledby="start-title">
      <h2 id="start-title" className="max-w-[13ch] text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
        Turn your Figma file <span className="text-white">into a fast website</span>
      </h2>
      <p className="mt-8 max-w-[30rem] text-[1.0625rem] leading-[1.6]">
        Every site has room to improve. Tell me what you have and what you need, and I&rsquo;ll reply by email with
        questions and a clear next step.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <span className="relative size-12 overflow-hidden rounded-full bg-black/10">
          <Image src="/images/portrait-color.webp" alt="" fill sizes="48px" className="object-cover object-top" />
        </span>
        <Link href="/contact" className="v2-btn">
          Start a project
        </Link>
        <a href={`mailto:${email}`} className="v2-btn v2-btn-ghost">
          Email me
        </a>
      </div>
    </section>
  );
}

export type Proof = { title: string; result: string; body: string; project: string; href: string; cover?: Asset };

/** Results from real projects, in a row you can swipe or scroll sideways. */
export function V2Results({ items }: { items: Proof[] }) {
  return (
    <section id="results" className="pb-24 lg:pb-40" aria-labelledby="results-title">
      <p className="v2-label">Proof</p>
      <h2 id="results-title" className="v2-h2 mt-4 max-w-[14ch]">
        Results from real projects
      </h2>
      <ul className="-mx-3 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 pb-4 [scrollbar-width:thin] md:-mx-5 md:px-5">
        {items.map((p) => (
          <li key={p.title} className="v2-glass flex w-[min(86vw,24rem)] shrink-0 snap-start flex-col rounded-xl p-6 md:p-8">
            <p className="flex items-start justify-between gap-4">
              <span className="v2-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.01em]">{p.title}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded bg-black text-[1.25rem] font-black leading-none text-white" aria-hidden>
                &rdquo;
              </span>
            </p>
            <p className="mt-5 text-[1.125rem] font-medium leading-snug">{p.result}</p>
            <p className="mt-3 text-[0.9375rem] leading-[1.6] opacity-75">{p.body}</p>
            <Link href={p.href} data-cursor="View" className="mt-auto flex items-center gap-3 pt-8">
              {p.cover && (
                <span className="relative h-10 w-16 overflow-hidden rounded-md">
                  <Image src={p.cover.src} alt="" fill sizes="64px" className="object-cover" />
                </span>
              )}
              <span className="text-[0.9375rem] leading-tight">
                <span className="block font-semibold">{p.project}</span>
                <span className="opacity-70 underline underline-offset-2">Read the case study</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export type Qa = { q: string; a: string };

/** Common questions in two columns of frosted disclosures. */
export function V2Faq({ faq, title = <>Got any <span className="text-white">questions?</span></> }: { faq: Qa[]; title?: React.ReactNode }) {
  const half = Math.ceil(faq.length / 2);
  const cols = [faq.slice(0, half), faq.slice(half)];
  return (
    <section id="faq" className="pb-8" aria-labelledby="faq-title">
      <p className="v2-label">FAQ</p>
      <h2 id="faq-title" className="v2-h2 mt-4">
        {title}
      </h2>
      <div className="mt-10 grid gap-3 md:grid-cols-2 md:items-start">
        {cols.map((col, c) => (
          <div key={c} className="flex flex-col gap-3">
            {col.map((item) => (
              <details key={item.q} className="faq v2-glass group rounded-lg">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 text-[1.0625rem] font-medium">
                  {item.q}
                  <PlusIcon size={18} className="faq-icon shrink-0" />
                </summary>
                <p className="px-5 pb-5 text-[0.9375rem] leading-[1.6] opacity-80">{item.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

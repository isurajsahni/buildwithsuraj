import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight, MailIcon, PinIcon } from "@/components/Icons";
import { Page, PageHead } from "@/components/v2/Page";
import { V2Faq } from "@/components/v2/Sections";
import { faq, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Suraj Sahni about a website, online store or web application.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Page>
      <PageHead label="Contact" title={<>Let&rsquo;s build something</>}>
        <p>
          A new website, an online store, a web app or a site that needs to be faster. Share a few details and I&rsquo;ll reply
          by email with questions and a next step.
        </p>
      </PageHead>

      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="flex flex-col gap-3">
          <a href={`mailto:${site.email}`} data-cursor="Email" className="v2-glass group flex items-center gap-4 rounded-xl p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-md bg-black text-white">
              <MailIcon size={22} />
            </span>
            <span className="min-w-0">
              <span className="v2-label !text-[0.6875rem]">Email</span>
              <span className="v2-display mt-1.5 block break-all text-[1.0625rem] font-medium">{site.email}</span>
            </span>
          </a>
          <div className="v2-glass flex items-center gap-4 rounded-xl p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-md bg-black text-white">
              <PinIcon size={22} />
            </span>
            <span>
              <span className="v2-label !text-[0.6875rem]">Based in</span>
              <span className="v2-display mt-1.5 block text-[1.0625rem] font-medium">{site.location}</span>
            </span>
          </div>
          <ul className="v2-glass flex flex-wrap gap-2 rounded-xl p-5">
            {site.social.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="v2-display inline-flex items-center gap-1 rounded-full border border-black/20 px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-black hover:text-white"
                >
                  {s.label} <ArrowUpRight size={14} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="v2-glass rounded-xl p-6 sm:p-8">
          <h2 className="text-[1.75rem] font-medium tracking-[-0.015em]">Tell me about your project</h2>
          <p className="mt-1.5 text-[0.9375rem] opacity-75">Takes about two minutes.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>

      <div className="mt-24 lg:mt-32">
        <V2Faq faq={faq} />
      </div>
    </Page>
  );
}

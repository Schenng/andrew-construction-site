import type { Metadata } from "next";
import { business, services } from "@/lib/content";
import CtaBanner from "@/components/CtaBanner";
import { CheckIcon, PhoneIcon, serviceIcons } from "@/components/icons";

export const metadata: Metadata = {
  title: "Services",
  description: `General contracting, plumbing, and construction services. ${business.emergencyNote}. Call ${business.phone} for a free estimate.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-slate-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="mt-2 text-slate-300">
            Quality work across three trades — all from one trusted contractor.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6">
        {services.map((service) => {
          const Icon = serviceIcons[service.slug];
          return (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  {Icon && <Icon className="h-7 w-7" />}
                </span>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckIcon className="h-4 w-4 shrink-0 text-amber-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}

        {/* Emergency callout */}
        <div className="rounded-lg border-2 border-amber-500 bg-amber-50 p-6 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Plumbing emergency?
            </h2>
            <p className="mt-1 text-slate-700">
              Burst pipe, major leak, no hot water — {business.emergencyNote.toLowerCase()}.
            </p>
          </div>
          <a
            href={business.phoneHref}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800 sm:mt-0"
          >
            <PhoneIcon className="h-5 w-5" />
            {business.phone}
          </a>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import { business } from "@/lib/content";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get a free estimate from ${business.name}. Call ${business.phone} or email ${business.email}. ${business.emergencyNote}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-slate-300">
            Call or email for a free, no-obligation estimate. Andrew answers his own phone.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Phone — primary */}
          <a
            href={business.phoneHref}
            className="flex items-start gap-4 rounded-lg border-2 border-amber-500 bg-amber-50 p-6 transition-shadow hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-slate-900">
              <PhoneIcon className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Call or Text</h2>
              <p className="mt-1 text-xl font-semibold text-amber-700">
                {business.phone}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Fastest way to reach us. {business.emergencyNote}.
              </p>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${business.email}`}
            className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <MailIcon className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Email</h2>
              <p className="mt-1 break-all font-semibold text-amber-700">
                {business.email}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Great for photos of your project — we reply within one business day.
              </p>
            </div>
          </a>

          {/* Service area */}
          <div className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <MapPinIcon className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Service Area</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {business.serviceArea}.
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <ClockIcon className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">Hours</h2>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                {business.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-6">
                    <span>{h.days}</span>
                    <span className="font-medium text-slate-800">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

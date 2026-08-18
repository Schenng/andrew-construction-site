import type { Metadata } from "next";
import { business, testimonials } from "@/lib/content";
import TestimonialCard from "@/components/TestimonialCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Testimonials",
  description: `See what customers say about ${business.name} — trusted for contracting, plumbing, and construction across the Niagara Region.`,
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-slate-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold">Testimonials</h1>
          <p className="mt-2 text-slate-300">
            Most of our work comes from repeat customers and referrals. Here&apos;s why.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

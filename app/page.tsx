import Image from "next/image";
import Link from "next/link";
import { business, services, team, testimonials } from "@/lib/content";
import TeamMemberCard from "@/components/TeamMemberCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";
import { PhoneIcon, ShieldIcon, ClockIcon, CheckIcon } from "@/components/icons";

const trustPoints = [
  { icon: ShieldIcon, label: "Licensed & Insured" },
  { icon: ClockIcon, label: `${business.yearsInBusiness}+ Years of Experience` },
  { icon: CheckIcon, label: "Free Estimates" },
  { icon: PhoneIcon, label: "24/7 Emergency Plumbing" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 text-white">
        <Image
          src="/hero.jpg"
          alt="Home renovation in progress with framing and tools"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay so the hero text stays readable over the bright photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="mb-3 font-semibold uppercase tracking-wide text-amber-400">
            Contracting · Plumbing · Construction
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            {business.tagline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            {business.serviceArea}. One call handles it all — from emergency
            repairs to full renovations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-amber-400"
            >
              <PhoneIcon className="h-5 w-5" />
              Call {business.phone}
            </a>
            <Link
              href="/services"
              className="flex items-center justify-center rounded-md border border-slate-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {trustPoints.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-slate-800">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-slate-900">
          What We Do
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Three trades, one trusted contractor. Every job done right, backed by
          {" "}{business.yearsInBusiness}+ years of hands-on experience.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Our Team
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Owner-operated by Andrew and Alisha — the two people behind every
            estimate, every schedule, and every job site.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {team.members.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials carousel */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            What Our Customers Say
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Real projects from real customers across the Niagara Region.
          </p>
          <div className="mt-10">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/testimonials"
              className="font-semibold text-amber-600 hover:text-amber-700"
            >
              Read more testimonials →
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

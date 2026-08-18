import type { Metadata } from "next";
import Image from "next/image";
import { team, business } from "@/lib/content";
import CtaBanner from "@/components/CtaBanner";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Team",
  description: `Meet Andrew and Alisha, the team behind ${business.name} — ${business.yearsInBusiness}+ years of contracting, plumbing, and construction experience in the Niagara Region.`,
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-slate-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold">Our Team</h1>
          <p className="mt-2 text-slate-300">{team.heading}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {team.members.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm sm:flex"
            >
              <div className="relative aspect-[4/5] sm:aspect-auto sm:w-56 sm:shrink-0">
                <Image
                  src={member.photo}
                  alt={`Photo of ${member.name}`}
                  fill
                  sizes="(min-width: 640px) 14rem, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900">
                {member.name}
              </h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-amber-600">
                  {member.role}
                </p>
                <p className="mt-3 leading-relaxed text-slate-600">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Our Story</h2>
            {team.story.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {team.values.map((value) => (
              <div key={value.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-slate-900">{value.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

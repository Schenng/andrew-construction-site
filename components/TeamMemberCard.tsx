import Image from "next/image";
import type { TeamMember } from "@/lib/content";

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm sm:flex">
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
        <h2 className="text-2xl font-bold text-slate-900">{member.name}</h2>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-amber-600">
          {member.role}
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">{member.bio}</p>
      </div>
    </div>
  );
}

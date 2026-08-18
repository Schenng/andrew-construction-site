import Link from "next/link";
import type { Service } from "@/lib/content";
import { serviceIcons } from "@/components/icons";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.slug];
  return (
    <div className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
        {Icon && <Icon className="h-7 w-7" />}
      </div>
      <h3 className="mb-2 text-xl font-bold text-slate-900">{service.title}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
        {service.shortDescription}
      </p>
      <Link
        href={`/services#${service.slug}`}
        className="text-sm font-semibold text-amber-600 hover:text-amber-700"
      >
        Learn more →
      </Link>
    </div>
  );
}

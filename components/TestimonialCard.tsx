import Image from "next/image";
import type { Testimonial } from "@/lib/content";
import { StarIcon } from "@/components/icons";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[3/2] w-full">
        <Image
          src={testimonial.image}
          alt={testimonial.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="h-4 w-4" />
          ))}
        </div>
        <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-4 border-t border-slate-100 pt-4">
          <div className="font-semibold text-slate-900">{testimonial.name}</div>
          <div className="text-xs text-slate-500">
            {testimonial.project} · {testimonial.location}
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

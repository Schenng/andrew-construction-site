import Link from "next/link";
import { business } from "@/lib/content";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <h3 className="mb-3 text-lg font-bold text-white">{business.name}</h3>
          <p className="text-sm leading-relaxed">{business.tagline}.</p>
          <p className="mt-3 text-sm text-amber-400">{business.emergencyNote}</p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-amber-400">About Us</Link></li>
            <li><Link href="/services" className="hover:text-amber-400">Services</Link></li>
            <li><Link href="/testimonials" className="hover:text-amber-400">Testimonials</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={business.phoneHref} className="flex items-center gap-2 hover:text-amber-400">
                <PhoneIcon className="h-4 w-4 shrink-0" /> {business.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="flex items-center gap-2 hover:text-amber-400">
                <MailIcon className="h-4 w-4 shrink-0" /> {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" /> {business.serviceArea}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Hours</h4>
          <ul className="space-y-2 text-sm">
            {business.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-slate-400">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {business.name}. Licensed &amp; insured.
      </div>
    </footer>
  );
}

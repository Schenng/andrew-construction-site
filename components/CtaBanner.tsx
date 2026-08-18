import { business } from "@/lib/content";
import { PhoneIcon } from "@/components/icons";

export default function CtaBanner() {
  return (
    <section className="bg-amber-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Ready to start your project?
          </h2>
          <p className="mt-1 text-slate-800">
            Call today for a free, no-obligation estimate.
          </p>
        </div>
        <a
          href={business.phoneHref}
          className="flex items-center gap-2 rounded-md bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
        >
          <PhoneIcon className="h-5 w-5" />
          {business.phone}
        </a>
      </div>
    </section>
  );
}

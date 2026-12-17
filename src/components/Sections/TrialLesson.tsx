import Link from "next/link";
import clsx from "clsx";
import { FaArrowRightLong } from "react-icons/fa6";
import { CONTACT_HREF } from "@/components/LayoutContact";

/** The free first week, with a call to get in touch. */
export const TrialLesson = ({ className }: { className?: string }) => (
  <div
    className={clsx(
      "flex flex-col md:flex-row md:items-end md:justify-between gap-4 bg-linear-to-r from-primary/30 via-primary/10 to-black p-6 md:p-8",
      className,
    )}
  >
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-primary-text mb-2">Gratis proefles</p>
      <h2 className="font-title font-medium text-2xl md:text-3xl text-white leading-tight">
        Stap mee in vanaf de eerste les
      </h2>
      <p className="mt-2 text-white/80">
        De eerste week is een <strong className="text-primary-text font-semibold">gratis proefles</strong>,
        voor alle stijlen en niveaus.
      </p>
    </div>
    <Link
      href={CONTACT_HREF}
      className="group shrink-0 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-primary-text transition-colors"
    >
      Interesse? Neem contact op
      <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
    </Link>
  </div>
);

export default TrialLesson;

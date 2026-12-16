import Image from "next/image";
import { getInitials } from "@/lib/authors";
import { cn } from "@/lib/utils";

const SIZES = {
  md: { box: "h-12 w-12 rounded-xl text-base", pad: "p-1.5", px: 48 },
  lg: { box: "h-20 w-20 rounded-2xl text-2xl md:h-24 md:w-24 md:text-3xl", pad: "p-2.5", px: 96 },
} as const;

interface OfficeMarkProps {
  name: string;
  logo?: string;
  size?: keyof typeof SIZES;
}

/** Office logo, or initials when there is none. Square, so it never reads as a person. */
export function OfficeMark({ name, logo, size = "md" }: OfficeMarkProps) {
  const { box, pad, px } = SIZES[size];
  if (logo) {
    return (
      <Image
        src={logo}
        alt=""
        width={px}
        height={px}
        className={cn("shrink-0 border border-slate-200 bg-white object-contain", box, pad)}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center border border-violet-200 bg-white font-display font-bold text-violet-700",
        box,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

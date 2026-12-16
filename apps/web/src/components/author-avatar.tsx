import Image from "next/image";
import { getInitials } from "@/lib/authors";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "h-9 w-9 text-xs", px: 36 },
  md: { box: "h-14 w-14 text-lg", px: 56 },
  lg: { box: "h-24 w-24 text-3xl md:h-28 md:w-28", px: 112 },
} as const;

interface AuthorAvatarProps {
  name: string;
  photo?: string;
  size?: keyof typeof SIZES;
  className?: string;
}

/** Round photo, or initials on violet when there is none. Decorative: the name sits beside it. */
export function AuthorAvatar({ name, photo, size = "md", className }: AuthorAvatarProps) {
  const { box, px } = SIZES[size];
  if (photo) {
    return (
      <Image
        src={photo}
        alt=""
        width={px}
        height={px}
        className={cn("shrink-0 rounded-full object-cover", box, className)}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-violet-100 font-display font-bold text-violet-700",
        box,
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

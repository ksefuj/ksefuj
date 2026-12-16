import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProfileIcon } from "@/components/profile-icons";

interface ProfileHeaderProps {
  breadcrumbLabel: string;
  homeLabel: string;
  homeHref: string;
  name: string;
  /** Avatar or logo. */
  mark: ReactNode;
  /** Lines under the name: role, office, city. */
  children: ReactNode;
}

/** Tinted band at the top of author and office pages. */
export function ProfileHeader({
  breadcrumbLabel,
  homeLabel,
  homeHref,
  name,
  mark,
  children,
}: ProfileHeaderProps) {
  return (
    <div className="border-b border-violet-100 bg-violet-50/70">
      <div className="mx-auto max-w-4xl px-4 pb-10 pt-8 md:px-6 md:pb-12">
        <Breadcrumbs
          label={breadcrumbLabel}
          items={[{ label: homeLabel, href: homeHref }, { label: name }]}
        />
        <header className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
          {mark}
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {name}
            </h1>
            {children}
          </div>
        </header>
      </div>
    </div>
  );
}

export const profileHeadingClasses = "font-display text-xl font-bold text-slate-900 md:text-2xl";

/** List with check marks: specializations, services. Two columns, or one in a `narrow` sidebar. */
export function ProfileCheckList({ items, narrow = false }: { items: string[]; narrow?: boolean }) {
  return (
    <ul
      className={
        narrow ? "mt-4 grid gap-y-2.5 text-sm" : "mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2"
      }
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 leading-snug text-slate-700">
          <ProfileIcon name="check" className="mt-px text-violet-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

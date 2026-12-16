import { getTranslations } from "next-intl/server";
import { TrackedLink } from "@/components/tracked-link";

interface OfficeInviteProps {
  locale: string;
  placement: "author_card" | "blog";
  className?: string;
}

/** One quiet line inviting accounting offices to write for the site. Deliberately low-key. */
export async function OfficeInvite({ locale, placement, className }: OfficeInviteProps) {
  const t = await getTranslations({ locale, namespace: "forOffices.invite" });
  const prefix = locale === "pl" ? "" : `/${locale}`;
  return (
    <p className={className ?? "mt-4 text-sm text-slate-500"}>
      {t("text")}{" "}
      <TrackedLink
        href={`${prefix}/dla-biur-rachunkowych`}
        prefetch={false}
        className="font-medium text-slate-600 underline underline-offset-2 hover:text-violet-700"
        event="for_offices_link_click"
        eventProps={{ locale, placement }}
      >
        {t("link")}
      </TrackedLink>
    </p>
  );
}

import { getTranslations } from "next-intl/server";
import { ProfileIcon } from "@/components/profile-icons";
import { TrackedAnchor } from "@/components/tracked-anchor";
import type { Office } from "@/lib/authors";

const contactRow =
  "flex items-start gap-3 font-medium text-slate-700 underline-offset-2 hover:text-violet-700 hover:underline";

/** Contact box of an office page: e-mail, phone and the website button (a followed link). */
export async function OfficeContactCard({ office, locale }: { office: Office; locale: string }) {
  const t = await getTranslations({ locale, namespace: "profiles" });
  const track = (channel: "website" | "email" | "phone") => ({
    event: "office_contact_click",
    eventProps: { locale, slug: office.slug, channel },
  });

  return (
    <section className="self-start rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-display text-lg font-bold text-slate-900">{t("contact")}</h2>
      {(office.email || office.phone) && (
        <ul className="mt-4 space-y-3 text-sm">
          {office.email && (
            <li>
              <TrackedAnchor
                href={`mailto:${office.email}`}
                {...track("email")}
                className={contactRow}
              >
                <ProfileIcon name="mail" className="text-slate-400" />
                <span className="sr-only">{t("sendEmail")}: </span>
                <span className="min-w-0 break-words">{office.email}</span>
              </TrackedAnchor>
            </li>
          )}
          {office.phone && (
            <li>
              <TrackedAnchor
                href={`tel:${office.phone.replace(/[^\d+]/g, "")}`}
                {...track("phone")}
                className={contactRow}
              >
                <ProfileIcon name="phone" className="text-slate-400" />
                <span className="sr-only">{t("call")}: </span>
                {office.phone}
              </TrackedAnchor>
            </li>
          )}
        </ul>
      )}
      <TrackedAnchor
        href={office.website}
        external
        follow
        {...track("website")}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
      >
        <ProfileIcon name="globe" className="h-4 w-4" />
        {t("visitWebsite")}
      </TrackedAnchor>
    </section>
  );
}

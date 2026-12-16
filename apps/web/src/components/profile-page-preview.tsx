import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { AuthorAvatar } from "@/components/author-avatar";
import { OfficeMark } from "@/components/office-mark";
import { ProfileIcon } from "@/components/profile-icons";
import { ProfileCheckList } from "@/components/profile-layout";
import { buildAuthorPath, buildOfficePath } from "@/lib/authors";

const SAMPLE_OFFICE_SLUG = "biuro-przyklad";
const SAMPLE_AUTHOR_SLUG = "anna-przykladowa";

const labelClasses = "font-display text-base font-bold text-slate-900";

interface FrameProps {
  address: string;
  caption: string;
  mark: ReactNode;
  name: string;
  /** Lines under the name. */
  intro: ReactNode;
  main: ReactNode;
  aside: ReactNode;
}

/** A page drawn as a browser window. Nothing inside is a link: the people and office are made up. */
function PageFrame({ address, caption, mark, name, intro, main, aside }: FrameProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="cursor-default overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          aria-hidden
          className="flex items-center gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5"
        >
          <span className="flex shrink-0 gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            ))}
          </span>
          <span className="min-w-0 truncate text-xs text-slate-500">{address}</span>
        </div>
        <div className="flex flex-col items-start gap-4 border-b border-violet-100 bg-violet-50/70 p-5 sm:flex-row sm:items-center sm:gap-6 md:p-8">
          {mark}
          <div className="min-w-0">
            <p className="font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-3xl">
              {name}
            </p>
            {intro}
          </div>
        </div>
        <div className="grid gap-8 p-5 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-10 md:p-8">
          <div className="min-w-0">{main}</div>
          <div className="min-w-0 space-y-6">{aside}</div>
        </div>
      </div>
      <figcaption className="text-sm text-slate-500">{caption}</figcaption>
    </figure>
  );
}

function ArticleTitles({ titles }: { titles: string[] }) {
  return (
    <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
      {titles.map((title) => (
        <li key={title} className="py-3 font-semibold leading-snug text-slate-900">
          {title}
        </li>
      ))}
    </ul>
  );
}

/** Sample office column and author page, shown to accountants as what they would get. */
export async function ProfilePagePreview({ locale }: { locale: string }) {
  const [t, tProfiles] = await Promise.all([
    getTranslations({ locale, namespace: "forOffices.preview" }),
    getTranslations({ locale, namespace: "profiles" }),
  ]);
  const person = t("personName");
  const office = t("officeName");
  const articles = t.raw("articles") as string[];
  const [latest, ...older] = articles;

  const city = (
    <span className="flex items-center gap-1.5">
      <ProfileIcon name="pin" className="h-4 w-4 text-slate-400" />
      {t("city")}
    </span>
  );

  return (
    <div className="space-y-10">
      <PageFrame
        address={`ksefuj.to${buildOfficePath(locale, SAMPLE_OFFICE_SLUG)}`}
        caption={t("officeCaption")}
        mark={<OfficeMark name={office} />}
        name={t("columnName")}
        intro={
          <>
            <p className="mt-1 text-slate-600">{t("columnTagline")}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <span>{tProfiles("columnBy", { name: office })}</span>
              {city}
            </p>
          </>
        }
        main={
          <>
            <div className="rounded-xl bg-violet-950 p-5 md:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-200">
                {tProfiles("latestPost")}
              </p>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-white md:text-2xl">
                {latest}
              </p>
              <p className="mt-4 text-sm text-violet-200">
                {person}, {office}
              </p>
            </div>
            <p className={`mt-8 ${labelClasses}`}>{tProfiles("morePosts")}</p>
            <ArticleTitles titles={older} />
          </>
        }
        aside={
          <>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className={labelClasses}>{tProfiles("contact")}</p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-slate-700">
                {(["mail", "phone"] as const).map((icon) => (
                  <li key={icon} className="flex items-center gap-2.5">
                    <ProfileIcon name={icon} className="h-4 w-4 text-slate-400" />
                    {t(`contact.${icon}`)}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white">
                <ProfileIcon name="globe" className="h-4 w-4" />
                {tProfiles("visitWebsite")}
              </p>
            </div>
            <div>
              <p className={labelClasses}>{tProfiles("columnAuthors")}</p>
              <div className="mt-3 flex items-center gap-3">
                <AuthorAvatar name={person} size="sm" />
                <p className="min-w-0 text-sm text-slate-500">
                  <span className="block font-semibold text-slate-900">{person}</span>
                  {t("role")}
                </p>
              </div>
            </div>
            <div>
              <p className={labelClasses}>{tProfiles("services")}</p>
              <ProfileCheckList items={t.raw("services") as string[]} narrow />
            </div>
          </>
        }
      />

      <PageFrame
        address={`ksefuj.to${buildAuthorPath(locale, SAMPLE_AUTHOR_SLUG)}`}
        caption={t("authorCaption")}
        mark={<AuthorAvatar name={person} className="ring-4 ring-white" />}
        name={person}
        intro={
          <p className="mt-1 text-slate-600">
            {t("role")}, <span className="font-medium text-violet-700">{office}</span>
          </p>
        }
        main={
          <>
            <p className="leading-relaxed text-slate-700">{t("bio")}</p>
            <p className={`mt-8 ${labelClasses}`}>{tProfiles("articles")}</p>
            <ArticleTitles titles={articles} />
          </>
        }
        aside={
          <>
            <div className="rounded-xl border border-slate-200 p-4">
              <OfficeMark name={office} />
              <p className={`mt-3 ${labelClasses}`}>{office}</p>
              <div className="mt-1 text-sm text-slate-500">{city}</div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-semibold text-violet-600">
                {tProfiles("viewOffice")}
              </p>
            </div>
            <div>
              <p className={labelClasses}>{tProfiles("specializations")}</p>
              <ProfileCheckList items={t.raw("specializations") as string[]} narrow />
            </div>
          </>
        }
      />
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { AdvanceMode, Profile, ProfileExtras, TaxForm, VatMode } from "@/lib/tax-deadlines";
import type { Translate } from "@/lib/terminy-render";

const EXTRAS_ORDER: readonly (keyof ProfileExtras)[] = [
  "vatUe",
  "vat9m",
  "contributionHoliday",
  "malyZusPlus",
  "taxFormChange",
  "ikze",
  "ksefTokens",
];

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

function Segmented<T extends string>({
  id,
  title,
  options,
  value,
  onChange,
  children,
}: {
  id: string;
  title: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p id={id} className="text-sm font-medium text-slate-700">
        {title}
      </p>
      <div role="radiogroup" aria-labelledby={id} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-left text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-300",
                selected
                  ? "border-violet-500 bg-violet-50 text-violet-800"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300",
              )}
            >
              <span className="block font-medium">{option.label}</span>
              {option.hint && <span className="block text-xs text-slate-500">{option.hint}</span>}
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}

/** The profile questions. Every change is applied right away, so the grid updates live. */
export function ProfileControls({
  t,
  profile,
  onChange,
  onReset,
}: {
  t: Translate;
  profile: Profile;
  onChange: (next: Profile) => void;
  onReset: () => void;
}) {
  const setVat = (vat: VatMode) => onChange({ ...profile, vat });
  const setAdvances = (advances: AdvanceMode) => onChange({ ...profile, advances });
  const setTaxForm = (taxForm: TaxForm) => onChange({ ...profile, taxForm });
  const toggleExtra = (key: keyof ProfileExtras) =>
    onChange({ ...profile, extras: { ...profile.extras, [key]: !profile.extras[key] } });
  const visibleExtras = EXTRAS_ORDER.filter((key) => key !== "vat9m" || profile.vat === "exempt");

  return (
    <div className="space-y-5">
      <Segmented
        id="terminy-vat"
        title={t("profile.vat.title")}
        value={profile.vat}
        onChange={setVat}
        options={[
          { value: "monthly", label: t("profile.vat.monthly") },
          { value: "quarterly", label: t("profile.vat.quarterly") },
          { value: "exempt", label: t("profile.vat.exempt") },
        ]}
      >
        {profile.vat === "exempt" && (
          <p className="text-xs text-slate-500">{t("profile.vat.exemptHint")}</p>
        )}
      </Segmented>

      <Segmented
        id="terminy-advances"
        title={t("profile.advances.title")}
        value={profile.advances}
        onChange={setAdvances}
        options={[
          { value: "monthly", label: t("profile.advances.monthly") },
          { value: "quarterly", label: t("profile.advances.quarterly") },
        ]}
      >
        <p className="text-xs text-slate-500">{t("profile.advances.hint")}</p>
      </Segmented>

      <Segmented
        id="terminy-form"
        title={t("profile.taxForm.title")}
        value={profile.taxForm}
        onChange={setTaxForm}
        options={[
          {
            value: "scale",
            label: t("profile.taxForm.scale"),
            hint: t("profile.taxForm.scaleHint"),
          },
          {
            value: "linear",
            label: t("profile.taxForm.linear"),
            hint: t("profile.taxForm.linearHint"),
          },
          {
            value: "lumpSum",
            label: t("profile.taxForm.lumpSum"),
            hint: t("profile.taxForm.lumpSumHint"),
          },
        ]}
      />

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-700">
          {t("profile.extras.title")}
          <span className="ml-2 font-normal text-slate-500">{t("profile.extras.hint")}</span>
        </legend>
        <div className="space-y-2">
          {visibleExtras.map((key) => (
            <label
              key={key}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-2.5 text-sm hover:border-violet-300"
            >
              <input
                type="checkbox"
                checked={profile.extras[key]}
                onChange={() => toggleExtra(key)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-violet-600"
              />
              <span>
                <span className="block font-medium text-slate-800">
                  {t(`profile.extras.${key}`)}
                </span>
                <span className="block text-xs text-slate-500">
                  {t(`profile.extras.${key}Hint`)}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={onReset}
        className="text-sm text-violet-600 underline transition-colors hover:text-violet-700"
      >
        {t("profile.reset")}
      </button>
    </div>
  );
}

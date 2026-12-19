"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  type AdvanceMode,
  countExtras,
  DEFAULT_PROFILE,
  type Profile,
  type ProfileExtras,
  type TaxForm,
  type VatMode,
} from "@/lib/tax-deadlines";
import type { Translate } from "@/lib/terminy-render";
import { Popover } from "./popover";

const EXTRAS_ORDER: readonly (keyof ProfileExtras)[] = [
  "vatUe",
  "vat9m",
  "contributionHoliday",
  "malyZusPlus",
  "taxFormChange",
  "ikze",
  "ksefTokens",
];

const chipClass =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300 aria-expanded:border-violet-400 aria-expanded:text-violet-700";

function Chevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-3.5 w-3.5 text-slate-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7.5 10 12.5 15 7.5" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-violet-600"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 6h7M14 6h3M3 14h3M10 14h7" />
      <circle cx="12" cy="6" r="2" />
      <circle cx="8" cy="14" r="2" />
    </svg>
  );
}

interface Option<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

function RadioList<T extends string>({
  label,
  options,
  value,
  onSelect,
  children,
}: {
  label: string;
  options: Option<T>[];
  value: T;
  onSelect: (value: T) => void;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div role="radiogroup" aria-label={label} className="space-y-1.5">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelect(option.value)}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-300",
                selected
                  ? "border-violet-500 bg-violet-50 text-violet-800"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0 rounded-full border-2",
                  selected
                    ? "border-violet-600 bg-violet-600 ring-2 ring-inset ring-white"
                    : "border-slate-300",
                )}
              />
              <span>
                <span className="block font-medium">{option.label}</span>
                {option.hint && <span className="block text-xs text-slate-500">{option.hint}</span>}
              </span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}

/**
 * Notion-style filter row between the toolbar and the grid: one dropdown chip per profile
 * dimension. Every change is applied right away, so the grid updates live.
 */
export function FilterBar({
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
  const closeLabel = t("calendar.close");
  const extrasCount = countExtras(profile);
  const visibleExtras = EXTRAS_ORDER.filter((key) => key !== "vat9m" || profile.vat === "exempt");
  const isDefault =
    profile.vat === DEFAULT_PROFILE.vat &&
    profile.advances === DEFAULT_PROFILE.advances &&
    profile.taxForm === DEFAULT_PROFILE.taxForm &&
    extrasCount === 0;

  const toggleExtra = (key: keyof ProfileExtras) =>
    onChange({ ...profile, extras: { ...profile.extras, [key]: !profile.extras[key] } });

  return (
    <div
      role="group"
      aria-label={t("filters.label")}
      className="flex flex-wrap items-center gap-x-2 gap-y-2"
    >
      <p className="flex w-full items-center gap-2 text-sm font-medium text-slate-600 md:mr-1 md:w-auto">
        <SlidersIcon />
        {t("filters.label")}
      </p>

      <Popover
        title={t("profile.vat.title")}
        closeLabel={closeLabel}
        triggerClassName={chipClass}
        trigger={
          <>
            {t(`filters.vat.${profile.vat}`)}
            <Chevron />
          </>
        }
        panelClassName="md:left-0 md:right-auto md:w-80"
      >
        {(close) => (
          <RadioList<VatMode>
            label={t("profile.vat.title")}
            value={profile.vat}
            onSelect={(vat) => {
              onChange({ ...profile, vat });
              close();
            }}
            options={[
              { value: "monthly", label: t("profile.vat.monthly") },
              { value: "quarterly", label: t("profile.vat.quarterly") },
              {
                value: "exempt",
                label: t("profile.vat.exempt"),
                hint: t("profile.vat.exemptHint"),
              },
            ]}
          />
        )}
      </Popover>

      <Popover
        title={t("profile.advances.title")}
        closeLabel={closeLabel}
        triggerClassName={chipClass}
        trigger={
          <>
            {t(`filters.advances.${profile.advances}`)}
            <Chevron />
          </>
        }
        panelClassName="md:left-0 md:right-auto md:w-80"
      >
        {(close) => (
          <RadioList<AdvanceMode>
            label={t("profile.advances.title")}
            value={profile.advances}
            onSelect={(advances) => {
              onChange({ ...profile, advances });
              close();
            }}
            options={[
              { value: "monthly", label: t("profile.advances.monthly") },
              { value: "quarterly", label: t("profile.advances.quarterly") },
            ]}
          >
            <p className="text-xs text-slate-500">{t("profile.advances.hint")}</p>
          </RadioList>
        )}
      </Popover>

      <Popover
        title={t("profile.taxForm.title")}
        closeLabel={closeLabel}
        triggerClassName={chipClass}
        trigger={
          <>
            {t(`filters.taxForm.${profile.taxForm}`)}
            <Chevron />
          </>
        }
        panelClassName="md:left-0 md:right-auto md:w-80"
      >
        {(close) => (
          <RadioList<TaxForm>
            label={t("profile.taxForm.title")}
            value={profile.taxForm}
            onSelect={(taxForm) => {
              onChange({ ...profile, taxForm });
              close();
            }}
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
        )}
      </Popover>

      <Popover
        title={t("profile.extras.title")}
        closeLabel={closeLabel}
        triggerClassName={cn(chipClass, extrasCount > 0 && "border-violet-300 text-violet-700")}
        trigger={
          <>
            {extrasCount > 0
              ? t("filters.remindersCount", { count: extrasCount })
              : `+ ${t("filters.reminders")}`}
            <Chevron />
          </>
        }
        panelClassName="md:left-0 md:right-auto md:w-96"
      >
        {() => (
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm text-slate-500">{t("profile.extras.hint")}</legend>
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
          </fieldset>
        )}
      </Popover>

      {!isDefault && (
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-violet-600 transition-colors hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          {t("filters.reset")}
        </button>
      )}
    </div>
  );
}

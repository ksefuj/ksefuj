"use client";

import { type Ref, useId } from "react";
import { cn } from "@/lib/utils";
import { useCheckT } from "./use-check-t";

interface QuestionFieldsetProps {
  /** Key under `questions`. */
  question: string;
  type: "radio" | "checkbox";
  values: readonly string[];
  selected: readonly string[];
  /** Responsive grid classes for the option cards. */
  columns: string;
  onToggle: (value: string, checked: boolean) => void;
  firstInputRef?: Ref<HTMLInputElement>;
  /** Fade in on mount. Off for the first question, which is part of the server-rendered page. */
  animate?: boolean;
}

/** One question: a fieldset of option cards, each a label around a visible native input. */
export function QuestionFieldset({
  question,
  type,
  values,
  selected,
  columns,
  onToggle,
  firstInputRef,
  animate,
}: QuestionFieldsetProps) {
  const t = useCheckT();
  const id = useId();
  const base = `questions.${question}`;
  const hintId = `${id}-hint`;
  const hasHint = t.has(`${base}.hint`);

  return (
    <fieldset
      className={cn("min-w-0 space-y-3", animate && "animate-fade-in motion-reduce:animate-none")}
      aria-describedby={hasHint ? hintId : undefined}
    >
      <legend className="font-display text-lg font-bold text-slate-900 md:text-xl">
        {t(`${base}.title`)}
      </legend>
      {hasHint && (
        <p id={hintId} className="text-sm text-slate-500">
          {t(`${base}.hint`)}
        </p>
      )}
      <div className={`grid grid-cols-1 gap-3 ${columns}`}>
        {values.map((value, index) => {
          const optionId = `${id}-${value}`;
          const hasOptionHint = t.has(`${base}.options.${value}.hint`);
          return (
            <label
              key={value}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-violet-300 has-[:checked]:border-violet-500 has-[:checked]:bg-violet-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet-500"
            >
              <input
                ref={index === 0 ? firstInputRef : undefined}
                type={type}
                name={type === "radio" ? `${id}-${question}` : undefined}
                value={value}
                checked={selected.includes(value)}
                onChange={(event) => onToggle(value, event.target.checked)}
                aria-labelledby={`${optionId}-label`}
                aria-describedby={hasOptionHint ? `${optionId}-hint` : undefined}
                className="mt-1 h-4 w-4 shrink-0 accent-violet-600"
              />
              <span className="min-w-0">
                <span
                  id={`${optionId}-label`}
                  className="block text-base font-semibold text-slate-900"
                >
                  {t(`${base}.options.${value}.label`)}
                </span>
                {hasOptionHint && (
                  <span id={`${optionId}-hint`} className="mt-0.5 block text-sm text-slate-500">
                    {t(`${base}.options.${value}.hint`)}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

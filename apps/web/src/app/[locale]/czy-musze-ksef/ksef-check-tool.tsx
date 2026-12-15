"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as amplitude from "@amplitude/analytics-browser";
import {
  type Answers,
  answersFromQuery,
  answersToQuery,
  type Buyer,
  BUYERS,
  checkKsefDuty,
  type Establishment,
  ESTABLISHMENTS,
  type Exemption,
  EXEMPTIONS,
  type Question,
  type Seller,
  SELLERS,
  visibleQuestions,
} from "@/lib/ksef-check";
import { CheckResultCard } from "./check-result";
import type { CheckArticle } from "./article-link";
import { QuestionFieldset } from "./question-fieldset";

export type { CheckArticle };

interface KsefCheckToolProps {
  locale: string;
  /** Articles the result can link to, by Polish slug, resolved for this locale on the server. */
  articles: Record<string, CheckArticle>;
}

const QUESTION_UI: Record<
  Question,
  { type: "radio" | "checkbox"; values: readonly string[]; columns: string }
> = {
  seller: { type: "radio", values: SELLERS, columns: "md:grid-cols-2" },
  establishment: { type: "radio", values: ESTABLISHMENTS, columns: "md:grid-cols-2" },
  buyers: { type: "checkbox", values: BUYERS, columns: "md:grid-cols-3" },
  exemption: { type: "radio", values: EXEMPTIONS, columns: "md:grid-cols-3" },
};

const EMPTY: Answers = { buyers: [] };

export function KsefCheckTool({ locale, articles }: KsefCheckToolProps) {
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [linkCopied, setLinkCopied] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // A result opened from a link is not tracked until the visitor changes something.
  const touched = useRef(false);
  const trackedVerdicts = useRef(new Set<string>());

  const result = checkKsefDuty(answers);
  const verdict = result?.verdict;

  useEffect(() => {
    const fromLink = answersFromQuery(window.location.search);
    if (fromLink.seller) {
      setAnswers(fromLink);
    }
    return () => clearTimeout(copiedTimer.current);
  }, []);

  useEffect(() => {
    if (verdict && touched.current && !trackedVerdicts.current.has(verdict)) {
      trackedVerdicts.current.add(verdict);
      amplitude.track("ksef_check_result", { locale, verdict });
    }
  }, [verdict, locale]);

  const update = useCallback((patch: Partial<Answers>) => {
    touched.current = true;
    setAnswers((current) => ({ ...current, ...patch }));
  }, []);

  const toggle = (question: Question, value: string, checked: boolean) => {
    switch (question) {
      case "seller":
        return update({ seller: value as Seller });
      case "establishment":
        return update({ establishment: value as Establishment });
      case "exemption":
        return update({ exemption: value as Exemption });
      case "buyers":
        return update({
          buyers: checked
            ? [...answers.buyers, value as Buyer]
            : answers.buyers.filter((buyer) => buyer !== value),
        });
    }
  };

  const selectedFor = (question: Question): readonly string[] => {
    const value = answers[question];
    return typeof value === "string" ? [value] : (value ?? []);
  };

  const copyLink = async () => {
    const path = `${locale === "pl" ? "" : `/${locale}`}/czy-musze-ksef`;
    const url = `${window.location.origin}${path}?${answersToQuery(answers)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    if (verdict) {
      amplitude.track("ksef_check_link_copied", { locale, verdict });
    }
    setLinkCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setLinkCopied(false), 2000);
  };

  const reset = () => {
    touched.current = true;
    setAnswers(EMPTY);
    setLinkCopied(false);
    window.history.replaceState(null, "", window.location.pathname);
    // The reset button disappears with the result, so keep keyboard focus on the form.
    firstInputRef.current?.focus();
  };

  return (
    <div className="space-y-8">
      {visibleQuestions(answers).map((question, index) => (
        <QuestionFieldset
          key={question}
          question={question}
          {...QUESTION_UI[question]}
          selected={selectedFor(question)}
          onToggle={(value, checked) => toggle(question, value, checked)}
          firstInputRef={question === "seller" ? firstInputRef : undefined}
          animate={index > 0}
        />
      ))}
      <CheckResultCard
        locale={locale}
        result={result}
        articles={articles}
        linkCopied={linkCopied}
        onCopyLink={copyLink}
        onReset={reset}
      />
    </div>
  );
}

import { useTranslations } from "next-intl";

interface CheckTranslator {
  (key: string, values?: Record<string, string>): string;
  has: (key: string) => boolean;
}

/** Translator for `ksefCheck.form`. Keys are built from the lib's ids, so they are not statically typed. */
export function useCheckT(): CheckTranslator {
  return useTranslations("ksefCheck.form" as never) as unknown as CheckTranslator;
}

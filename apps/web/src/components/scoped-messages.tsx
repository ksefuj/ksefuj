import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { pickMessages } from "@/i18n/pick-messages";

interface ScopedMessagesProps {
  locale: string;
  /** Dotted message paths (`"validator"`, `"landing.calendar"`) the client subtree reads. */
  namespaces: readonly string[];
  children: ReactNode;
}

/**
 * Wraps a client subtree with only the message namespaces it needs, so they are not serialized
 * into every page. A nested provider replaces the parent's messages, so list everything the
 * subtree reads, including root namespaces such as `landing.newsletter`.
 */
export async function ScopedMessages({ locale, namespaces, children }: ScopedMessagesProps) {
  const messages = await getMessages({ locale });
  return (
    <NextIntlClientProvider locale={locale} messages={pickMessages(messages, namespaces)}>
      {children}
    </NextIntlClientProvider>
  );
}

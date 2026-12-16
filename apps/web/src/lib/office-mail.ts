export const OFFICES_EMAIL = "hej@ksefuj.to";

/** `mailto:` link with a prefilled subject and body. Line breaks become CRLF, as mail clients expect. */
export function buildOfficesMailto(subject: string, body: string): string {
  const crlf = (text: string) => encodeURIComponent(text.replace(/\r?\n/g, "\r\n"));
  return `mailto:${OFFICES_EMAIL}?subject=${crlf(subject)}&body=${crlf(body)}`;
}

"use client";

import type { ComponentProps } from "react";
import * as amplitude from "@amplitude/analytics-browser";

interface TrackedAnchorProps extends Omit<ComponentProps<"a">, "target" | "rel"> {
  /**
   * Link to a site we do not control (an office, a social profile, a source article): opens in a
   * new tab and tells search engines we do not vouch for it (`nofollow noopener noreferrer`).
   */
  external?: boolean;
  /**
   * With `external`: a link we vouch for (an office we vetted ourselves, the original article of
   * its post). Renders `rel="noopener"` only: no nofollow, and no noreferrer so the target sees
   * the visit from ksefuj.to in its own statistics. Never use it for anything else.
   */
  follow?: boolean;
  /** Amplitude event fired on click. Props must be slugs, locale and positions only. */
  event?: string;
  eventProps?: Record<string, string | number>;
}

/** Plain `<a>` with the external-link attributes and an optional Amplitude click event. */
export function TrackedAnchor({
  external = false,
  follow = false,
  event,
  eventProps,
  onClick,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      {...(external
        ? { target: "_blank", rel: follow ? "noopener" : "nofollow noopener noreferrer" }
        : {})}
      onClick={(e) => {
        if (event) {
          amplitude.track(event, eventProps);
        }
        onClick?.(e);
      }}
    />
  );
}

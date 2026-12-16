import type { ReactNode } from "react";

/** Slim strip shown above draft pages (only ever rendered when drafts are visible). */
export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div
      role="note"
      className="border-b border-amber-200 bg-amber-50 px-4 py-1.5 text-center text-sm text-amber-800"
    >
      {children}
    </div>
  );
}

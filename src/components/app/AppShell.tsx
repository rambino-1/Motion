"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";
import { track } from "@/lib/analytics";
import { cx } from "@/components/ui/cx";

/** Mobile-first page frame: brand mark + language switch, content column, optional footer. */
export function AppShell({
  children,
  footer = true,
  className,
  headerExtra,
  fullHeight = true,
}: {
  children: React.ReactNode;
  footer?: boolean;
  className?: string;
  headerExtra?: React.ReactNode;
  /** Fill the viewport (default). Off for sections embedded in a longer page. */
  fullHeight?: boolean;
}) {
  const { locale, setLocale, m } = useI18n();
  const { preview, user } = useSession();

  return (
    <div className={cx("flex flex-col", fullHeight && "min-h-dvh")}>
      {preview && (
        <p className="bg-ink px-4 py-1.5 text-center text-xs font-semibold text-white" role="status">
          {m.common.previewMode}
        </p>
      )}
      <header className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 pt-4">
        <Link href="/" className="t-h3 rounded-md focus-visible:outline-3 focus-visible:outline-ink" lang="en" dir="ltr">
          TEO<span className="text-pink">.</span>
        </Link>
        <div className="flex items-center gap-2">
          {headerExtra}
          <LanguageSwitch
            locale={locale}
            onChange={(l) => {
              track("language_switch", { to: l });
              setLocale(l);
            }}
          />
        </div>
      </header>
      <main className={cx("mx-auto flex w-full max-w-md flex-1 flex-col px-4", className)}>{children}</main>
      {footer && (
        <footer className="mx-auto flex w-full max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-6 text-sm text-grey">
          <Link href="/privacy" className="underline-offset-4 hover:underline" onClick={() => track("privacy_view")}>
            {m.common.privacy}
          </Link>
          {user && (
            <Link href="/account" className="underline-offset-4 hover:underline">
              {m.common.account}
            </Link>
          )}
        </footer>
      )}
    </div>
  );
}

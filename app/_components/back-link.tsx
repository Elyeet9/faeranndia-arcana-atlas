"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LuArrowLeft } from "react-icons/lu";

/**
 * Prefers history.back() when the user navigated here from the same origin
 * (so filter state encoded in the previous URL is restored). Falls back to a
 * normal forward navigation to `href` when there is no usable history entry.
 */
export function BackLink({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    const ref = document.referrer;
    if (!ref) return;
    try {
      const refUrl = new URL(ref);
      if (refUrl.origin === window.location.origin && window.history.length > 1) {
        setCanGoBack(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const className =
    "link link-hover text-primary text-sm inline-flex items-center gap-1 mb-4";

  if (canGoBack) {
    return (
      <button type="button" onClick={() => router.back()} className={className}>
        <LuArrowLeft aria-hidden="true" className="size-4" /> {label}
      </button>
    );
  }

  return (
    <Link href={href} className={className}>
      <LuArrowLeft aria-hidden="true" className="size-4" /> {label}
    </Link>
  );
}

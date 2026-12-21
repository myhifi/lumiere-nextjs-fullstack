"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type MenuSearchProps = {
  placeholder: string;
  ariaLabel: string;
  clearLabel: string;
};

export function MenuSearch({
  placeholder,
  ariaLabel,
  clearLabel,
}: MenuSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const isFirstRender = useRef(true);

  // Adjust local state during render when the URL query changes
  // (e.g. "Clear filters"). Official React pattern — avoids
  // setState-in-effect cascading renders.
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setValue(urlQuery);
  }

  // Debounced URL sync: ?q=... while preserving ?category=...
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      const currentQuery = searchParams.get("q") ?? "";
      const trimmed = value.trim();

      if (currentQuery === trimmed) return;

      const params = new URLSearchParams(searchParams.toString());

      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }

      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 300);

    return () => clearTimeout(timer);
  }, [value, pathname, router, searchParams]);

  function handleClear() {
    setValue("");
  }

  return (
    <div className="relative w-full max-w-md mx-auto mb-6">
      {/* Search icon */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-s-3 flex items-center text-muted"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>

      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        dir="auto"
        className="w-full rounded-full border border-border bg-card ps-10 pe-10 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all"
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label={clearLabel}
          className="absolute inset-y-0 inset-e-2 my-auto flex h-7 w-7 items-center justify-center rounded-full text-muted hover:bg-accent-light hover:text-accent transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
}
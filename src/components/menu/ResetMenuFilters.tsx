"use client";

import { usePathname, useRouter } from "next/navigation";

type ResetMenuFiltersProps = {
  label: string;
};

export function ResetMenuFilters({ label }: ResetMenuFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <button
      type="button"
      onClick={() => router.push(pathname, { scroll: false })}
      className="px-5 py-2 rounded-full text-sm font-medium border border-border bg-card text-foreground hover:border-accent hover:text-accent transition-all"
    >
      {label}
    </button>
  );
}
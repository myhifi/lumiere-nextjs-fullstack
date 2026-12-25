"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { resetDemoData } from "@/actions/admin-demo-reset";

export function ResetDemoButton() {
  const t = useTranslations("Admin.auditLog");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function handleClick() {
    const confirmed = window.confirm(t("resetDemoConfirm"));
    if (!confirmed) return;

    setMessage(null);

    startTransition(async () => {
      const result = await resetDemoData();
      if (result.success) {
        setMessage({ type: "success", text: t("resetDemoSuccess") });
        router.refresh();
      } else {
        setMessage({ type: "error", text: t("resetDemoError") });
      }
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-red-300 bg-red-50 text-red-700 text-sm font-medium hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "..." : t("resetDemoButton")}
      </button>
      {message && (
        <p
          className={`text-xs ${
            message.type === "success" ? "text-green-700" : "text-red-700"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
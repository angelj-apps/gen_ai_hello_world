"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { askCardClarification } from "@/app/actions/clarify-tool";

type Props = {
  toolCardId: string;
  funStyle?: boolean;
};

export function CardClarifyForm({ toolCardId, funStyle = false }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [question, setQuestion] = useState("");

  function submit() {
    const trimmed = question.trim();
    if (!trimmed) {
      setError("Write what is still unclear.");
      return;
    }
    setError(null);
    startTransition(async () => {
      const result = await askCardClarification(toolCardId, "custom", trimmed);
      if (result.error) {
        setError(result.error);
        return;
      }
      setQuestion("");
      router.refresh();
    });
  }

  return (
    <div
      className={
        funStyle
          ? "rounded-xl border-2 border-line bg-surface px-4 py-4"
          : "border-t border-line pt-4"
      }
    >
      <p className="text-sm font-bold text-ink">Still unclear?</p>
      <p className="mt-1 text-sm leading-6 text-muted">
        Ask in your own words. The answer stays on this tool.
      </p>

      <label className="mt-3 flex flex-col gap-2 text-sm">
        <span className="sr-only">Follow-up question</span>
        <textarea
          rows={3}
          value={question}
          disabled={pending}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="How does menu[&quot;latte&quot;] find the price?"
          className={
            funStyle
              ? "w-full resize-y rounded-xl border-2 border-line bg-surface-raised px-3 py-2.5 text-sm leading-6 text-ink outline-none ring-accent focus:border-accent focus:ring-2 disabled:opacity-60"
              : "w-full resize-y border border-line bg-surface-raised px-3 py-2 text-sm leading-6 text-ink outline-none ring-accent focus:ring-2 disabled:opacity-60"
          }
        />
      </label>

      {pending ? (
        <div className="mt-3 flex flex-col gap-2" aria-live="polite">
          <div
            className="learn-fun-progress learn-fun-progress--wait"
            role="progressbar"
            aria-label="Writing a follow-up"
          >
            <span />
          </div>
          <p className="text-sm text-muted">Writing a follow-up…</p>
        </div>
      ) : (
        <div className="mt-3">
          <button
            type="button"
            disabled={!question.trim()}
            onClick={submit}
            className={
              funStyle
                ? "learn-fun-cta"
                : "bg-ink px-4 py-2 text-sm font-bold text-surface-raised transition hover:bg-accent disabled:opacity-50"
            }
          >
            Ask
          </button>
        </div>
      )}

      {error ? <p className="mt-2 text-sm font-medium text-danger">{error}</p> : null}
    </div>
  );
}

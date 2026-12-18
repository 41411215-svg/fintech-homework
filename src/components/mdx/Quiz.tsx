"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";

interface QuizProps {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_STORAGE_KEY = "fintech-homework-quiz-results";
const QUIZ_EVENT = "fintech-quiz-storage-change";

function readSavedQuizChoice(id: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, number>;
    return typeof parsed[id] === "number" ? parsed[id] : null;
  } catch {
    return null;
  }
}

function subscribeQuizStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(QUIZ_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(QUIZ_EVENT, callback);
  };
}

export function Quiz({
  id,
  question,
  options,
  correctIndex,
  explanation,
}: QuizProps) {
  const savedChoice = useSyncExternalStore(
    subscribeQuizStorage,
    useCallback(() => readSavedQuizChoice(id), [id]),
    () => null
  );

  const [draftSelected, setDraftSelected] = useState<number | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const submitted = !isResetting && savedChoice !== null;
  const selected = submitted ? savedChoice : draftSelected;

  const isCorrect = submitted && selected === correctIndex;

  function persistQuiz(index: number, passed: boolean) {
    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
      parsed[id] = index;
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(parsed));
      window.dispatchEvent(new Event(QUIZ_EVENT));
    } catch {
      // Ignore storage errors
    }

    // Best-effort sync to backend API if user is authenticated with Supabase
    fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: id, isCorrect: passed }),
    }).catch(() => {});
  }

  function handleSubmit() {
    if (draftSelected === null) return;
    setIsResetting(false);
    persistQuiz(draftSelected, draftSelected === correctIndex);
  }

  function handleReset() {
    setDraftSelected(null);
    setIsResetting(true);
  }

  return (
    <div className="not-prose my-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
        <HelpCircle className="h-4 w-4" />
        <span>隨堂觀念檢測</span>
      </div>

      <h3 className="mb-4 text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
        {question}
      </h3>

      <div className="space-y-2.5">
        {options.map((option, idx) => {
          const isPicked = selected === idx;
          const isAnswer = idx === correctIndex;

          let optionStyle =
            "border-zinc-200 bg-zinc-50/70 text-zinc-800 hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-emerald-500/60";

          if (submitted) {
            if (isAnswer) {
              optionStyle =
                "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/80 dark:bg-emerald-950/40 dark:text-emerald-100";
            } else if (isPicked) {
              optionStyle =
                "border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500/80 dark:bg-rose-950/40 dark:text-rose-100";
            } else {
              optionStyle =
                "border-zinc-200 bg-zinc-50/40 text-zinc-500 opacity-75 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-500";
            }
          } else if (isPicked) {
            optionStyle =
              "border-emerald-600 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-emerald-100 dark:ring-emerald-400";
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={submitted}
              onClick={() => setDraftSelected(idx)}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${optionStyle}`}
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-medium">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-relaxed">{option}</span>
              {submitted && isAnswer ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : null}
              {submitted && isPicked && !isAnswer ? (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {!submitted ? (
          <button
            type="button"
            disabled={selected === null}
            onClick={handleSubmit}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-45"
          >
            送出答案
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重新作答
          </button>
        )}
      </div>

      {submitted ? (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${
            isCorrect
              ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200"
              : "border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200"
          }`}
        >
          <p className="mb-1 font-semibold">
            {isCorrect ? "答對了！" : "差一點，再看一次核心觀念："}
          </p>
          <p className="opacity-90">{explanation}</p>
        </div>
      ) : null}
    </div>
  );
}

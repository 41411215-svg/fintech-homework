"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Lock,
  Mail,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useProgress } from "@/components/course/ProgressProvider";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { supabaseConfigured, refreshProgress } = useProgress();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(
    searchParams.get("error") ? "登入驗證失敗，請重試一次。" : null
  );
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setLoading(true);
    setStatusMsg(null);
    setIsSuccess(false);

    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        await refreshProgress();
        router.push("/dashboard");
        router.refresh();
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setIsSuccess(true);
        setStatusMsg("註冊請求已送出！請檢查信箱驗證信（若已關閉信箱驗證可直接切換登入）。");
      }
    } catch (err) {
      setIsSuccess(false);
      setStatusMsg(err instanceof Error ? err.message : "操作失敗，請稍後再試");
    } finally {
      setLoading(false);
    }
  }

  async function handleOAuth(provider: "google" | "github") {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  }

  if (!supabaseConfigured) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
          <Database className="h-3.5 w-3.5" />
          <span>尚未設定 Supabase 環境變數（試用模式運作中）</span>
        </div>

        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          如何啟用 Supabase 帳號與雲端進度同步？
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          目前網站已自動切換為「本機試用模式」，你可以直接瀏覽所有金融科技課程與測驗。若要啟用真實登入與雲端資料庫，只需 3 個步驟：
        </p>

        <ol className="mt-5 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
          <li className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/70">
            <span className="font-semibold">1. 建立免費 Supabase 專案</span>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              前往 supabase.com 建立專案後，將專案內的{" "}
              <code className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-800">
                supabase/schema.sql
              </code>{" "}
              貼入 SQL Editor 執行建表。
            </p>
          </li>
          <li className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/70">
            <span className="font-semibold">2. 設定環境變數</span>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              複製{" "}
              <code className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-800">
                .env.example
              </code>{" "}
              為{" "}
              <code className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-800">
                .env.local
              </code>
              （或在 Vercel Project Settings 設定），填入{" "}
              <code className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-800">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              與{" "}
              <code className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-800">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>
              。
            </p>
          </li>
          <li className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/70">
            <span className="font-semibold">3. 重新啟動開發伺服器或部署</span>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              頁面會自動偵測設定並顯示 Email / Google / GitHub 登入表單。
            </p>
          </li>
        </ol>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/courses"
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            先去逛課程（免登入可用）
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            回到學習儀表板
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
          {mode === "signin" ? "登入 FinTech 學院" : "建立學習帳號"}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
          登入後即可跨裝置雲端保存課程進度與隨堂測驗紀錄。
        </p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`rounded-lg py-2 text-xs font-semibold transition ${
            mode === "signin"
              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
        >
          登入帳號
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`rounded-lg py-2 text-xs font-semibold transition ${
            mode === "signup"
              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
        >
          註冊新帳號
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
          <span>Email 信箱</span>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-zinc-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pr-3 pl-9 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
          <span>密碼</span>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-zinc-400" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="至少 6 碼"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pr-3 pl-9 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </label>

        {statusMsg ? (
          <div
            className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
              isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{statusMsg}</span>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
        >
          {loading
            ? "處理中..."
            : mode === "signin"
              ? "登入"
              : "註冊帳號"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-zinc-400">
        <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span>或使用第三方登入</span>
        <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleOAuth("google")}
          className="rounded-xl border border-zinc-200 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Google 登入
        </button>
        <button
          type="button"
          onClick={() => handleOAuth("github")}
          className="rounded-xl border border-zinc-200 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          GitHub 登入
        </button>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
            載入登入頁面中...
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </main>
  );
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "fintech-homework-lesson-progress";

export interface AuthUserSummary {
  id: string;
  email?: string;
  name: string;
}

interface ProgressContextValue {
  completedKeys: string[];
  isCompleted: (courseSlug: string, lessonSlug: string) => boolean;
  toggleLesson: (courseSlug: string, lessonSlug: string) => Promise<void>;
  supabaseConfigured: boolean;
  user: AuthUserSummary | null;
  isLoaded: boolean;
  refreshProgress: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function readLocalProgress(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalProgress(keys: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  } catch {
    // Ignore storage quota errors
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedKeys, setCompletedKeys] = useState<string[]>([]);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshProgress = useCallback(async () => {
    try {
      const res = await fetch("/api/progress", { cache: "no-store" });
      if (!res.ok) {
        setCompletedKeys(readLocalProgress());
        setIsLoaded(true);
        return;
      }

      const data = (await res.json()) as {
        configured: boolean;
        authenticated: boolean;
        user?: AuthUserSummary;
        completed?: string[];
      };

      setSupabaseConfigured(data.configured);
      setUser(data.authenticated ? (data.user ?? null) : null);

      if (data.authenticated && Array.isArray(data.completed)) {
        setCompletedKeys(data.completed);
      } else {
        setCompletedKeys(readLocalProgress());
      }
    } catch {
      setCompletedKeys(readLocalProgress());
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/progress", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setCompletedKeys(readLocalProgress());
          return;
        }
        const data = (await res.json()) as {
          configured: boolean;
          authenticated: boolean;
          user?: AuthUserSummary;
          completed?: string[];
        };
        if (!active) return;
        setSupabaseConfigured(data.configured);
        setUser(data.authenticated ? (data.user ?? null) : null);
        if (data.authenticated && Array.isArray(data.completed)) {
          setCompletedKeys(data.completed);
        } else {
          setCompletedKeys(readLocalProgress());
        }
      })
      .catch(() => {
        if (active) setCompletedKeys(readLocalProgress());
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const isCompleted = useCallback(
    (courseSlug: string, lessonSlug: string) =>
      completedKeys.includes(`${courseSlug}/${lessonSlug}`),
    [completedKeys]
  );

  const toggleLesson = useCallback(
    async (courseSlug: string, lessonSlug: string) => {
      const key = `${courseSlug}/${lessonSlug}`;
      const currentlyCompleted = completedKeys.includes(key);
      const nextCompleted = !currentlyCompleted;

      const updated = nextCompleted
        ? Array.from(new Set([...completedKeys, key]))
        : completedKeys.filter((item) => item !== key);

      setCompletedKeys(updated);
      writeLocalProgress(updated);

      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseSlug,
            lessonSlug,
            completed: nextCompleted,
          }),
        });
      } catch {
        // Optimistic local state already updated
      }
    },
    [completedKeys]
  );

  return (
    <ProgressContext.Provider
      value={{
        completedKeys,
        isCompleted,
        toggleLesson,
        supabaseConfigured,
        user,
        isLoaded,
        refreshProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return ctx;
}

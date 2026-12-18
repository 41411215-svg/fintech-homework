import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

interface CalloutProps {
  type?: "info" | "warning" | "tip";
  title?: string;
  children: ReactNode;
}

const STYLES = {
  info: {
    wrapper:
      "border-sky-500/30 bg-sky-50/80 text-sky-950 dark:bg-sky-950/30 dark:text-sky-100",
    icon: "text-sky-600 dark:text-sky-400",
    Icon: Info,
  },
  warning: {
    wrapper:
      "border-amber-500/40 bg-amber-50/85 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100",
    icon: "text-amber-600 dark:text-amber-400",
    Icon: AlertTriangle,
  },
  tip: {
    wrapper:
      "border-emerald-500/35 bg-emerald-50/80 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100",
    icon: "text-emerald-600 dark:text-emerald-400",
    Icon: Lightbulb,
  },
};

export function Callout({ type = "info", title, children }: CalloutProps) {
  const { wrapper, icon, Icon } = STYLES[type] ?? STYLES.info;

  return (
    <div
      className={`not-prose my-6 rounded-2xl border px-5 py-4 shadow-sm ${wrapper}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${icon}`} />
        <div className="min-w-0 flex-1 space-y-1.5 text-sm leading-relaxed">
          {title ? <p className="font-semibold tracking-tight">{title}</p> : null}
          <div className="opacity-90 [&>p]:m-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

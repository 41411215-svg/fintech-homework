import type { MDXComponents } from "mdx/types";
import { Callout } from "./Callout";
import { CompoundCalculator } from "./CompoundCalculator";
import { Quiz } from "./Quiz";

export const mdxComponents: MDXComponents = {
  Callout,
  Quiz,
  CompoundCalculator,
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  thead: (props) => (
    <thead
      className="bg-zinc-100/80 text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
      {...props}
    />
  ),
  th: (props) => (
    <th
      className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-zinc-100 px-4 py-3 text-zinc-700 dark:border-zinc-800/70 dark:text-zinc-300"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-100 shadow-sm"
      {...props}
    />
  ),
};

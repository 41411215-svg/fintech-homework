import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

export async function renderMdxContent(
  source: string,
  components: MDXComponents
): Promise<ReactNode> {
  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: "github-dark-default",
          keepBackground: false,
        },
      ],
    ],
    development: false,
  });

  return <MDXContent components={components} />;
}

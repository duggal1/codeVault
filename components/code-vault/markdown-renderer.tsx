"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { LIGHT_THEME } from "@/lib/constants";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

const codeBlockColors: Record<string, React.CSSProperties> = {
  'code[class*="language-"]': { color: "#18181b", background: "transparent" },
  'pre[class*="language-"]': { color: "#18181b", background: "#fafafa" },
  comment: { color: "#a1a1aa" },
  prolog: { color: "#a1a1aa" },
  doctype: { color: "#a1a1aa" },
  cdata: { color: "#a1a1aa" },
  punctuation: { color: "#71717a" },
  property: { color: "#d946ef" },
  tag: { color: "#2563eb" },
  boolean: { color: "#ea580c" },
  number: { color: "#ea580c" },
  constant: { color: "#dc2626" },
  symbol: { color: "#dc2626" },
  deleted: { color: "#dc2626" },
  selector: { color: "#059669" },
  "attr-name": { color: "#7c3aed" },
  string: { color: "#059669" },
  char: { color: "#059669" },
  builtin: { color: "#0891b2" },
  inserted: { color: "#059669" },
  operator: { color: "#71717a" },
  entity: { color: "#0891b2" },
  url: { color: "#0891b2" },
  variable: { color: "#0891b2" },
  atrule: { color: "#7c3aed" },
  "attr-value": { color: "#059669" },
  function: { color: "#2563eb" },
  "class-name": { color: "#d946ef" },
  keyword: { color: "#7c3aed", fontWeight: "500" },
  regex: { color: "#ea580c" },
  important: { color: "#ea580c", fontWeight: "500" },
};

export function MarkdownRenderer({ code }: { code: string }) {
  return (
    <div className="markdown-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="text-[22px] font-semibold tracking-tight text-zinc-900 mt-8 mb-4 first:mt-0" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-[18px] font-semibold tracking-tight text-zinc-900 mt-7 mb-3 first:mt-0" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-[15px] font-medium tracking-tight text-zinc-900 mt-6 mb-2 first:mt-0" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="text-[13px] font-medium tracking-tight text-zinc-900 mt-5 mb-2 first:mt-0" {...props} />
          ),
          p: ({ node, ...props }) => (
            <p className="text-[13.5px] leading-[1.75] text-zinc-700 mt-4 mb-4 first:mt-0 last:mb-0" {...props} />
          ),
          a: ({ node, ...props }) => (
            <a
              className="text-blue-600 hover:text-blue-700 underline underline-offset-2 decoration-blue-200 hover:decoration-blue-300 transition-colors"
              {...props}
            />
          ),
          strong: ({ node, ...props }) => (
            <strong className="font-semibold text-zinc-900" {...props} />
          ),
          em: ({ node, ...props }) => (
            <em className="text-zinc-600 italic" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul className="list-disc list-outside ml-5 mt-3 mb-3 space-y-1.5" {...props} />
          ),
          ol: ({ node, ...props }) => (
            <ol className="list-decimal list-outside ml-5 mt-3 mb-3 space-y-1.5" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="text-[13.5px] leading-[1.75] text-zinc-700 pl-1" {...props} />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote
              className="border-l-2 border-pink-200 pl-4 py-1 my-4 bg-pink-50/50 rounded-r-md"
              {...props}
            />
          ),
          code: ({ node, inline, className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || "");
            return !inline && match ? (
              <SyntaxHighlighter
                language={match[1]}
                style={codeBlockColors}
                showLineNumbers
                lineNumberStyle={{
                  minWidth: "2.5em",
                  paddingRight: "1em",
                  color: "#d4d4d8",
                  textAlign: "right",
                  userSelect: "none",
                  fontSize: "12px",
                  fontFamily: "ui-monospace,monospace",
                }}
                customStyle={{
                  background: "#fafafa",
                  margin: 0,
                  borderRadius: "8px",
                  padding: "16px",
                  overflow: "auto",
                  fontSize: "13px",
                  lineHeight: "1.7",
                }}
                codeTagProps={{
                  style: {
                    fontFamily: 'ui-monospace,"Geist Mono",SFMono-Regular,Menlo,monospace',
                    fontSize: "13px",
                    lineHeight: "1.7",
                  },
                }}
                wrapLongLines={false}
                useInlineStyles
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
              <code
                className="bg-zinc-100 text-pink-600 px-1.5 py-0.5 rounded-md text-[12.5px] font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ node, ...props }) => (
            <pre className="mt-4 mb-4 rounded-lg border border-zinc-100 overflow-hidden" {...props} />
          ),
          hr: ({ node, ...props }) => (
            <hr className="border-zinc-100 my-6" {...props} />
          ),
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full border border-zinc-100 text-sm" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => (
            <th
              className="border border-zinc-100 bg-zinc-50 px-3 py-2 text-left font-medium text-zinc-900"
              {...props}
            />
          ),
          td: ({ node, ...props }) => (
            <td
              className="border border-zinc-100 px-3 py-2 text-zinc-700"
              {...props}
            />
          ),
          img: ({ node, ...props }) => (
            <img className="max-w-full rounded-lg border border-zinc-100 my-4" {...props} />
          ),
        }}
      >
        {code}
      </ReactMarkdown>
    </div>
  );
}

"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { LIGHT_THEME } from "@/lib/constants";

export function HighlightedCode({ id, code, language, updatedAt }: {
  id: string; code: string; language: string; updatedAt: number;
}) {
  const prismLang = language === "tsx" ? "jsx" : language === "bash" ? "bash" : language;
  return (
    <SyntaxHighlighter
      key={`hl-${id}-${updatedAt}`}
      language={prismLang}
      style={LIGHT_THEME}
      showLineNumbers
      lineNumberStyle={{
        minWidth: "3em", paddingRight: "1.5em", color: "#d4d4d8",
        textAlign: "right", userSelect: "none",
        fontSize: "12px", fontFamily: "ui-monospace,monospace",
      }}
      customStyle={{ background: "transparent", margin: 0, padding: 0, overflow: "visible" }}
      codeTagProps={{ style: { fontFamily: 'ui-monospace,"Geist Mono",SFMono-Regular,Menlo,monospace', fontSize: "13.5px", lineHeight: "1.7" } }}
      wrapLongLines={false}
      useInlineStyles
    >
      {code}
    </SyntaxHighlighter>
  );
}

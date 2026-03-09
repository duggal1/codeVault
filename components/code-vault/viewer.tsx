"use client";

import { Badge } from "@/components/ui/badge";
import { LANG_COLORS } from "@/lib/constants";
import { Snippet } from "@/types/snippet";
import { CopyBtn } from "./copy-btn";
import { HighlightedCode } from "./highlighted-code";
import { MarkdownRenderer } from "./markdown-renderer";
import {
  PencilEdit01Icon as Pencil,
  Delete02Icon as Trash2,
  HashtagIcon as Hash,
  Clock01Icon as Clock
} from "hugeicons-react";
import { cn, relTime } from "@/lib/utils";

interface ViewerProps {
  active: Snippet;
  onEdit: () => void;
  onDelete: (id: string) => void;
}

export function Viewer({ active, onEdit, onDelete }: ViewerProps) {
  const isMarkdown = active.language === "markdown";

  return (
    <>
      <header className="flex items-center justify-between px-10 py-4 border-b border-zinc-100 shrink-0">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <h2 className="text-[13px] tracking-tight text-zinc-900 truncate">{active.title}</h2>
            <Badge className={cn("px-1.5 py-0 h-4 text-[9px] tracking-tight font-normal border rounded-2xl cursor-pointer leading-none shrink-0", LANG_COLORS[active.language] ?? "bg-zinc-100 text-zinc-500 border-zinc-200")}>{active.language}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[10px] text-zinc-300 tracking-tight"><Hash className="w-2.5 h-2.5" />{active.code.split("\n").length} lines</span>
            <span className="flex items-center gap-1 text-[10px] text-zinc-300 tracking-tight"><Clock className="w-2.5 h-2.5" />{relTime(active.updatedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <CopyBtn code={active.code} />
          <button onClick={onEdit} className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl cursor-pointer text-[11px] tracking-tight text-zinc-400 hover:text-zinc-900 border border-zinc-100 hover:bg-zinc-50 hover:border-zinc-200 transition-all">
            <Pencil className="w-3 h-3" />Edit
          </button>
          <button onClick={() => onDelete(active.id)} className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl cursor-pointer text-[11px] tracking-tight text-zinc-300 hover:text-rose-500 border border-transparent hover:border-rose-100 hover:bg-rose-50 transition-all">
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="p-10">
          {isMarkdown ? (
            <MarkdownRenderer code={active.code} />
          ) : (
            <HighlightedCode
              id={active.id}
              code={active.code}
              language={active.language}
              updatedAt={active.updatedAt}
            />
          )}
        </div>
      </div>
    </>
  );
}

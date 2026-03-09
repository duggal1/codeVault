"use client";

import { RefObject } from "react";
import { Tick01Icon as Check } from "hugeicons-react";

interface EditorProps {
  editTitle: string;
  setEditTitle: (s: string) => void;
  editCode: string;
  setEditCode: (s: string) => void;
  saving: boolean;
  onDone: () => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
}

export function Editor({
  editTitle, setEditTitle, editCode, setEditCode, saving, onDone, textareaRef
}: EditorProps) {
  const isMarkdown = editTitle.toLowerCase().includes("markdown") || 
                     /^#\s|.+\*\*.+\*\*|\[.+\]\(.+\)/.test(editCode);

  return (
    <>
      <header className="flex items-center justify-between px-10 py-4 border-b border-zinc-100 shrink-0">
        <input
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          placeholder="Snippet title..."
          className="flex-1 min-w-0 bg-transparent outline-none text-[13px] tracking-tight text-zinc-900 placeholder:text-zinc-300 mr-6"
        />
        <div className="flex items-center gap-2 shrink-0">
          {saving && (
            <span className="flex items-center gap-1 text-[10px] text-emerald-500 tracking-tight">
              <Check className="w-3 h-3" />saved
            </span>
          )}
          <button onClick={onDone} className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl cursor-pointer text-[11px] tracking-tight text-white bg-zinc-900 hover:bg-zinc-800 transition-all">
            Done
          </button>
        </div>
      </header>
      <div className="flex-1 overflow-hidden">
        <textarea
          ref={textareaRef}
          value={editCode}
          onChange={e => setEditCode(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder={isMarkdown ? "# Heading\n\nWrite your **markdown** here..." : "Paste or write your code..."}
          className="w-full h-full resize-none outline-none bg-transparent text-[13.5px] leading-[1.7] text-zinc-800 p-10 placeholder:text-zinc-200"
          style={{ fontFamily: 'ui-monospace,"Geist Mono",SFMono-Regular,Menlo,monospace', tabSize: 2 }}
          onPaste={e => e.stopPropagation()}
        />
      </div>
    </>
  );
}

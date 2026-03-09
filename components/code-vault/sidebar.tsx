"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Snippet } from "@/types/snippet";
import { relTime } from "@/lib/utils";
import { LANG_COLORS } from "@/lib/constants";
import {
  PlusSignIcon as Plus,
  Search01Icon as Search,
  Cancel01Icon as X,
  Delete02Icon as Trash2,
  Tick01Icon as Check
} from "hugeicons-react";

interface SidebarProps {
  snippets: Snippet[];
  activeId: string | null;
  search: string;
  setSearch: (s: string) => void;
  onNew: () => void;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  flash: boolean;
  generating?: boolean;
}

export function Sidebar({
  snippets, activeId, search, setSearch, onNew, onSelect, onDelete, flash, generating
}: SidebarProps) {
  const filtered = snippets.filter(s =>
    [s.title, s.searchName, s.language, s.code].some(f => f?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <aside className="w-72 shrink-0 flex flex-col border-r border-zinc-100 bg-white overflow-hidden">
      <div className="px-6 pt-8 pb-5 border-b border-zinc-100 shrink-0">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-900 rounded-md flex items-center justify-center overflow-hidden">
              <Image src="/logo.svg" alt="CodeVault" width={14} height={14} className="invert" />
            </div>
            <span className="text-zinc-900 text-[13px] tracking-tight">CodeVault</span>
            {flash && <span className="ml-1 flex items-center gap-1 text-[10px] text-emerald-500 tracking-tight"><Check className="w-3 h-3" />saved</span>}
            {generating && <span className="ml-1 flex items-center gap-1 text-[10px] text-blue-500 tracking-tight">generating...</span>}
          </div>
          <button onClick={onNew} className="w-7 h-7 flex items-center justify-center rounded-2xl cursor-pointer hover:bg-zinc-50 text-zinc-300 hover:text-zinc-900 border border-zinc-100 hover:border-zinc-200 transition-all">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center gap-2 border border-zinc-100 rounded-2xl cursor-pointer px-3.5 py-2 focus-within:border-zinc-200 transition-colors">
          <Search className="w-3 h-3 text-zinc-300 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search snippets..." className="flex-1 min-w-0 bg-transparent outline-none text-[12px] tracking-tight text-zinc-700 placeholder:text-zinc-300" />
          {search && <button onClick={() => setSearch("")}><X className="w-3 h-3 text-zinc-300 hover:text-600 transition-colors" /></button>}
        </div>
      </div>

      <div className="px-6 py-2 border-b border-zinc-50 shrink-0">
        <span className="text-[10px] tracking-tight text-zinc-300">{filtered.length} snippet{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 && <p className="text-[11px] text-zinc-300 tracking-tight text-center py-10">No results</p>}
        {filtered.map(s => (
          <button key={s.id} onClick={() => onSelect(s.id)}
            className={cn("w-full text-left px-6 py-4 group transition-colors border-b border-zinc-50", s.id === activeId ? "bg-zinc-50" : "hover:bg-zinc-50/60")}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className={cn("text-[12px] tracking-tight truncate mb-2 transition-colors", s.id === activeId ? "text-zinc-900" : "text-zinc-500 group-hover:text-zinc-700")}>{s.title}</p>
                {s.searchName && s.searchName !== s.title && (
                  <p className="text-[10px] text-zinc-400 tracking-tight truncate mb-2">{s.searchName}</p>
                )}
                <div className="flex items-center gap-2">
                  <Badge className={cn("px-1.5 py-0 h-4 text-[9px] tracking-tight font-normal border rounded-2xl cursor-pointer leading-none", LANG_COLORS[s.language] ?? "bg-zinc-100 text-zinc-500 border-zinc-200")}>{s.language}</Badge>
                  <span className="text-[10px] text-zinc-300 tracking-tight">{relTime(s.updatedAt)}</span>
                </div>
              </div>
              <button onClick={e => { e.stopPropagation(); onDelete(s.id); }} className="opacity-0 group-hover:opacity-100 transition-opacity mt-0.5 shrink-0 p-1 rounded-2xl cursor-pointer hover:bg-white border border-transparent hover:border-zinc-100">
                <Trash2 className="w-3 h-3 text-zinc-300 hover:text-rose-400 transition-colors" />
              </button>
            </div>
          </button>
        ))}
      </div>

      <div className="px-6 py-3 border-t border-zinc-50 shrink-0">
        <p className="text-[10px] text-zinc-300 tracking-tight">⌘V anywhere · auto-saved · AI-powered search</p>
      </div>
    </aside>
  );
}

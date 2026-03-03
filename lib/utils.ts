import { LANG_PATTERNS, LS_KEY } from "./constants";
import { Snippet } from "@/types/snippet";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";


export function detectLanguage(code: string): string {
  for (const [lang, re] of LANG_PATTERNS) if (re.test(code)) return lang;
  return "javascript";
}

export function relTime(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60)    return "just now";
  if (s < 3600)  return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export function autoTitle(code: string): string {
  const first = code.split("\n").find(l => l.trim().length > 3)?.trim() ?? "";
  const clean = first.replace(/^[//*#<!--\s]+/, "").trim().slice(0, 48);
  return clean.length > 4 ? clean : "Untitled Snippet";
}

export function loadSnippets(): Snippet[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]"); } catch { return []; }
}

export function saveSnippets(s: Snippet[]) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch { /* quota */ }
}



export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
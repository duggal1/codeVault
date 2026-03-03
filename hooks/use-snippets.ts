import { useState, useEffect, useCallback, useRef } from "react";
import { Snippet } from "@/types/snippet";
import { loadSnippets, saveSnippets, detectLanguage, uid, autoTitle } from "@/lib/utils";

export function useSnippets() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editCode, setEditCode] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [flash, setFlash] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = loadSnippets();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSnippets(stored);
    if (stored.length > 0) setActiveId(stored[0].id);
  }, []);

  useEffect(() => {
    if (!isEditing || !activeId) return;
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      const lang = detectLanguage(editCode);
      setSnippets(prev => {
        const u = prev.map(s =>
          s.id === activeId
            ? { ...s, code: editCode, title: editTitle || s.title, language: lang, updatedAt: Date.now() }
            : s
        );
        saveSnippets(u);
        return u;
      });
      setSaving(true);
      setTimeout(() => setSaving(false), 1200);
    }, 400);
    return () => { if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current); };
  }, [editCode, editTitle, isEditing, activeId]);

  const exitEdit = useCallback(() => {
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
      autoSaveTimer.current = null;
    }
    if (activeId) {
      const lang = detectLanguage(editCode);
      setSnippets(prev => {
        const u = prev.map(s =>
          s.id === activeId
            ? { ...s, code: editCode, title: editTitle || s.title, language: lang, updatedAt: Date.now() }
            : s
        );
        saveSnippets(u);
        return u;
      });
    }
    setIsEditing(false);
  }, [activeId, editCode, editTitle]);

  const handleGlobalPaste = useCallback((e: ClipboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.tagName === "TEXTAREA" || t.tagName === "INPUT") return;
    const text = e.clipboardData?.getData("text/plain") ?? "";
    if (!text.trim()) return;
    const lang = detectLanguage(text);
    const s: Snippet = { id: uid(), title: autoTitle(text), code: text, language: lang, updatedAt: Date.now() };
    setSnippets(prev => { const u = [s, ...prev]; saveSnippets(u); return u; });
    setActiveId(s.id);
    setIsEditing(false);
    setFlash(true);
    setTimeout(() => setFlash(false), 2000);
  }, []);

  useEffect(() => {
    window.addEventListener("paste", handleGlobalPaste);
    return () => window.removeEventListener("paste", handleGlobalPaste);
  }, [handleGlobalPaste]);

  const handleNew = useCallback(() => {
    if (isEditing) exitEdit();
    const s: Snippet = { id: uid(), title: "New Snippet", code: "", language: "javascript", updatedAt: Date.now() };
    setSnippets(prev => { const u = [s, ...prev]; saveSnippets(u); return u; });
    setActiveId(s.id); setEditCode(""); setEditTitle("New Snippet"); setIsEditing(true);
  }, [isEditing, exitEdit]);

  const del = useCallback((id: string) => {
    setSnippets(prev => {
      const u = prev.filter(s => s.id !== id); saveSnippets(u);
      if (activeId === id) { setActiveId(u[0]?.id ?? null); setIsEditing(false); }
      return u;
    });
  }, [activeId]);

  const startEdit = useCallback((active: Snippet) => {
    setEditCode(active.code); setEditTitle(active.title); setIsEditing(true);
  }, []);

  return {
    snippets, setSnippets,
    activeId, setActiveId,
    isEditing, setIsEditing,
    editCode, setEditCode,
    editTitle, setEditTitle,
    flash, setFlash,
    saving, setSaving,
    exitEdit, handleNew, del, startEdit
  };
}

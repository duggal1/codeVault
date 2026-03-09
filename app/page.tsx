"use client";

import { useState, useCallback, useRef } from "react";
import { useSnippets } from "@/hooks/use-snippets";
import { useVisitCount } from "@/hooks/use-visit-count";
import { Sidebar } from "@/components/code-vault/sidebar";
import { Editor } from "@/components/code-vault/editor";
import { Viewer } from "@/components/code-vault/viewer";
import { EmptyState, WelcomeState } from "@/components/code-vault/empty-state";

export default function CodeVaultPage() {
  const [search, setSearch] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const visitCount = useVisitCount();
  
  const {
    snippets,
    activeId, setActiveId,
    isEditing, setIsEditing,
    editCode, setEditCode,
    editTitle, setEditTitle,
    flash,
    saving,
    generating,
    exitEdit, handleNew, del, startEdit
  } = useSnippets();

  const active = snippets.find(s => s.id === activeId) ?? null;

  const handleStartEdit = useCallback(() => {
    if (!active) return;
    startEdit(active);
    setTimeout(() => textareaRef.current?.focus(), 50);
  }, [active, startEdit]);

  const switchSnippet = useCallback((id: string) => {
    if (isEditing) exitEdit();
    setActiveId(id);
    setIsEditing(false);
  }, [isEditing, exitEdit, setActiveId, setIsEditing]);

  const handleCreateNew = useCallback(() => {
    handleNew();
    setTimeout(() => textareaRef.current?.focus(), 50);
  }, [handleNew]);

  // Welcome screen for the first visit with no snippets
  if (snippets.length === 0 && (visitCount === null || visitCount === 1)) {
    return <WelcomeState onNew={handleCreateNew} />;
  }

  return (
    <div className="h-screen bg-white flex font-sans antialiased overflow-hidden">
      <Sidebar
        snippets={snippets}
        activeId={activeId}
        search={search}
        setSearch={setSearch}
        onNew={handleCreateNew}
        onSelect={switchSnippet}
        onDelete={del}
        flash={flash}
        generating={generating}
      />

      <main className="flex-1 flex flex-col overflow-hidden bg-white">
        {isEditing && active ? (
          <Editor 
            editTitle={editTitle}
            setEditTitle={setEditTitle}
            editCode={editCode}
            setEditCode={setEditCode}
            saving={saving}
            onDone={exitEdit}
            textareaRef={textareaRef}
          />
        ) : active ? (
          <Viewer 
            active={active}
            onEdit={handleStartEdit}
            onDelete={del}
          />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}

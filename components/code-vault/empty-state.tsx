"use client";

import Image from "next/image";

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center select-none">
      <div className="text-center">
        <div className="w-8 h-8 opacity-10 mx-auto mb-4 grayscale">
          <Image src="/logo.svg" alt="CodeVault" width={32} height={32} />
        </div>
        <p className="text-zinc-400 text-[13px] tracking-tight">Select a snippet</p>
        <p className="text-zinc-300 text-[11px] tracking-tight mt-1">or paste code anywhere</p>
      </div>
    </div>
  );
}

export function WelcomeState({ onNew }: { onNew: () => void }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center font-sans antialiased">
      <div className="text-center select-none">
        <div className="w-14 h-14 bg-zinc-50 rounded-3xl flex items-center justify-center mx-auto mb-6 ring-1 ring-zinc-100 overflow-hidden">
          <Image src="/logo.svg" alt="CodeVault" width={24} height={24} />
        </div>
        <h1 className="text-zinc-900 text-[15px] font-normal tracking-tight mb-2">CodeVault</h1>
        <p className="text-zinc-400 text-[13px] tracking-tight mb-6 max-w-55 mx-auto leading-relaxed">Paste any code anywhere to save it instantly.</p>
        <button onClick={onNew} className="px-6 py-2.5 bg-zinc-900 text-white text-[12px] tracking-tight rounded-2xl cursor-pointer hover:bg-zinc-800 transition-colors">New Snippet</button>
      </div>
    </div>
  );
}

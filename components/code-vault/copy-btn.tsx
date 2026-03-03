"use client";

import { useState } from "react";
import { Tick01Icon as Check, Copy01Icon as Copy } from "hugeicons-react";

export function CopyBtn({ code }: { code: string }) {
  const [ok, setOk] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setOk(true);
    setTimeout(() => setOk(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl cursor-pointer text-[11px] tracking-tight border transition-all text-zinc-400 border-zinc-100 hover:text-zinc-900 hover:bg-zinc-50 hover:border-zinc-200"
    >
      {ok
        ? <><Check className="w-3 h-3 text-emerald-500" /><span className="text-emerald-500">Copied</span></>
        : <><Copy className="w-3 h-3" /><span>Copy</span></>
      }
    </button>
  );
}

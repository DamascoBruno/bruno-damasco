"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 border-2 border-black bg-white text-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] brutal-shadow-sm hover:bg-black hover:text-white transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-600" />
          <span>EMAIL_COPIADO ✓</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          <span>COPIAR_EMAIL</span>
        </>
      )}
    </button>
  );
}

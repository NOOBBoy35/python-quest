"use client";

import React from 'react';
import { AlertCircle, X, Lightbulb } from 'lucide-react';

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  error: string;
  hint: string;
}

export function ErrorModal({ isOpen, onClose, error, hint }: ErrorModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-background rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 bg-[#ef4444]/10 border-b border-[#ef4444]/20 text-[#b91c1c]">
          <AlertCircle className="w-6 h-6 flex-shrink-0" />
          <h2 className="text-lg font-bold">Challenge Error</h2>
          <button 
            onClick={onClose}
            className="ml-auto p-1.5 text-[#b91c1c]/70 hover:text-[#b91c1c] hover:bg-[#b91c1c]/10 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6">
          <p className="text-foreground/80 leading-relaxed mb-6">
            Oops! It looks like there's an issue with your code:
          </p>
          
          <div className="bg-surface border border-border rounded-lg p-4 font-mono text-sm text-[#b91c1c] break-words mb-6 shadow-inner">
            {error}
          </div>

          <div className="bg-[var(--color-matcha)]/10 border border-[var(--color-matcha)]/20 rounded-lg p-4 flex gap-3">
            <Lightbulb className="w-5 h-5 flex-shrink-0 text-[var(--color-matcha-dark)] mt-0.5" />
            <div>
              <span className="font-semibold text-[var(--color-matcha-dark)] block mb-1">Hint</span>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {hint}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-8 w-full py-2.5 rounded-lg font-medium bg-surface-hover hover:bg-border text-foreground transition-colors"
          >
            Try Again
          </button>
        </div>

      </div>
    </div>
  );
}

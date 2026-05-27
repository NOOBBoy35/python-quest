"use client";

import React, { useEffect } from 'react';
import { PartyPopper, CheckCircle2, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleTitle: string;
}

export function SuccessModal({ isOpen, onClose, moduleTitle }: SuccessModalProps) {
  
  useEffect(() => {
    if (isOpen) {
      // Fire confetti when the modal opens!
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#4ade80', '#22c55e', '#16a34a', '#818cf8', '#6366f1']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#4ade80', '#22c55e', '#16a34a', '#818cf8', '#6366f1']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-background rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-foreground/50 hover:text-foreground hover:bg-surface-hover rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-8 text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[var(--color-matcha)]/10 flex items-center justify-center mb-6 relative">
            <CheckCircle2 className="w-10 h-10 text-[var(--color-matcha)] absolute z-10" />
            <PartyPopper className="w-16 h-16 text-[var(--color-matcha)]/20 absolute -top-2 -right-2 transform rotate-12" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Awesome Job!</h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            You successfully completed the <strong className="text-[var(--color-matcha-dark)]">{moduleTitle}</strong> challenge.
          </p>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-bold bg-[var(--color-matcha)] text-white hover:bg-[var(--color-matcha-dark)] shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            Continue Learning
          </button>
        </div>

      </div>
    </div>
  );
}

"use client";

import React from 'react';
import { CurriculumModule } from '../data/curriculum';
import { Sparkles, ArrowRight, Lightbulb, Loader2 } from 'lucide-react';

interface LessonContentProps {
  module: CurriculumModule;
  onComplete: () => void;
  isCompleted: boolean;
  isChecking: boolean;
}

export function LessonContent({ module, onComplete, isCompleted, isChecking }: LessonContentProps) {
  return (
    <div className="h-full flex flex-col p-8 lg:p-12 max-w-3xl mx-auto w-full overflow-y-auto">
      <header className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-indigo)]/10 text-[var(--color-indigo-dark)] text-xs font-semibold mb-4 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          Module
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-3">{module.title}</h1>
        <p className="text-lg text-foreground/70">{module.description}</p>
      </header>

      <div className="space-y-6 flex-1">
        {module.lessons.map((lesson, idx) => (
          <div 
            key={idx} 
            className={`p-5 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-500 delay-${idx * 100} 
              ${lesson.type === 'analogy' 
                ? 'bg-[var(--color-matcha)]/10 border border-[var(--color-matcha)]/20' 
                : 'bg-surface border border-border shadow-sm'
              }
            `}
            style={{ animationFillMode: 'both', animationDelay: `${idx * 150}ms` }}
          >
            {lesson.type === 'analogy' && (
              <div className="flex items-center gap-2 mb-2 text-[var(--color-matcha-dark)] font-semibold text-sm uppercase tracking-wide">
                <Lightbulb className="w-4 h-4" />
                Analogy
              </div>
            )}
            <div className="text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {lesson.content}
            </div>
          </div>
        ))}

        <div 
          className="mt-8 p-6 rounded-xl bg-gradient-to-br from-[var(--color-indigo)]/5 to-transparent border border-[var(--color-indigo)]/20 animate-in fade-in slide-in-from-bottom-4 duration-500"
          style={{ animationFillMode: 'both', animationDelay: `${module.lessons.length * 150}ms` }}
        >
          <h3 className="text-lg font-bold text-[var(--color-indigo-dark)] mb-2 flex items-center gap-2">
            Mini-Challenge!
          </h3>
          <p className="text-foreground/80 mb-4">{module.challenge}</p>
          
          <button
            onClick={onComplete}
            disabled={isCompleted || isChecking}
            className={`
              inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm
              ${isCompleted 
                ? 'bg-[var(--color-matcha)] text-white opacity-80 cursor-default' 
                : 'bg-[var(--color-indigo)] hover:bg-[var(--color-indigo-dark)] text-white hover:shadow-md active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-wait'
              }
            `}
          >
            {isChecking ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Checking Code...
              </>
            ) : isCompleted ? 'Completed! Great job!' : 'Mark as Completed'}
            {!isCompleted && !isChecking && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

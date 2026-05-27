"use client";

import React from 'react';
import { CheckCircle2, Circle, LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { CurriculumModule, ModuleId } from '../data/curriculum';

interface SidebarProps {
  modules: CurriculumModule[];
  activeModuleId: string;
  completedModules: Set<string>;
  onSelectModule: (id: ModuleId) => void;
  onOpenQuiz: () => void;
}

export function Sidebar({ modules, activeModuleId, completedModules, onSelectModule, onOpenQuiz }: SidebarProps) {
  return (
    <aside className="w-72 flex-shrink-0 bg-surface border-r border-border h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icons.Code2 className="w-6 h-6 text-[var(--color-indigo)]" />
          Python Quest
        </h1>
        <p className="text-sm text-foreground/60 mt-1">Your coding journey begins.</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {modules.map((mod) => {
          const IconComponent = (Icons as any)[mod.icon] || Icons.BookOpen;
          const isActive = activeModuleId === mod.id;
          const isCompleted = completedModules.has(mod.id);

          return (
            <button
              key={mod.id}
              onClick={() => onSelectModule(mod.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all duration-200 group relative
                ${isActive 
                  ? 'bg-[var(--color-matcha)]/10 text-[var(--color-matcha-dark)]' 
                  : 'text-foreground/80 hover:bg-surface-hover hover:text-foreground'
                }
              `}
            >
              <div className={`mt-0.5 transition-colors ${isActive ? 'text-[var(--color-matcha)]' : 'text-foreground/40 group-hover:text-foreground/60'}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-semibold truncate ${isActive ? 'text-[var(--color-matcha-dark)]' : 'text-foreground'}`}>
                    {mod.title}
                  </h3>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-matcha)] flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-border flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs opacity-70 mt-0.5 truncate">{mod.description}</p>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-[var(--color-indigo)]/10 p-4 rounded-xl">
          <p className="text-sm text-[var(--color-indigo-dark)] font-medium mb-2">Progress</p>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <div 
              className="bg-[var(--color-indigo)] h-full transition-all duration-500 ease-out" 
              style={{ width: `${(completedModules.size / modules.length) * 100}%` }}
            />
          </div>
          <p className="text-xs text-[var(--color-indigo-dark)]/70 mt-2 text-right">
            {completedModules.size} of {modules.length} completed
          </p>
        </div>
        <button
          onClick={onOpenQuiz}
          className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-[var(--color-matcha)] hover:bg-[var(--color-matcha-dark)] text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
        >
          <Icons.Trophy className="w-5 h-5" />
          Grand Quiz
        </button>
      </div>
    </aside>
  );
}

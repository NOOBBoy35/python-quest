"use client";

import React from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import { Play, Loader2, RotateCcw } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isRunning?: boolean;
  isLoadingEnvironment?: boolean;
}

export function CodeEditor({ code, onChange, onRun, onReset, isRunning, isLoadingEnvironment }: CodeEditorProps) {
  const highlight = (code: string) => {
    return Prism.highlight(code, Prism.languages.python, 'python');
  };

  return (
    <div className="flex flex-col h-full w-full bg-surface border border-border rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface-hover border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="ml-2 text-sm font-medium text-foreground/70 font-mono">main.py</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-foreground/60 hover:text-foreground bg-transparent hover:bg-black/5 rounded-md transition-colors"
            title="Reset to default code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={onRun}
            disabled={isRunning || isLoadingEnvironment}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-[var(--color-matcha)] hover:bg-[var(--color-matcha-dark)] disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-all shadow-sm active:scale-95"
          >
            {isLoadingEnvironment ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Loading Env...
              </>
            ) : isRunning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Run Code
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 overflow-auto bg-surface p-4 relative text-sm">
        <Editor
          value={code}
          onValueChange={onChange}
          highlight={highlight}
          padding={10}
          className="font-mono text-[0.9rem] min-h-full outline-none focus:outline-none"
          textareaClassName="focus:outline-none"
        />
      </div>
    </div>
  );
}

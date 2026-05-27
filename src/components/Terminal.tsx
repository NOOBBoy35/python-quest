"use client";

import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

interface TerminalProps {
  output: string[];
  error: string | null;
}

export function Terminal({ output, error }: TerminalProps) {
  return (
    <div className="flex flex-col h-full w-full bg-[#1e1e1e] rounded-xl overflow-hidden shadow-sm font-mono text-sm border border-border/50 transition-all duration-300">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#252526] border-b border-[#333]">
        <TerminalIcon className="w-4 h-4 text-gray-400" />
        <span className="text-gray-400 text-xs font-medium">Output Console</span>
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 overflow-auto text-gray-300 whitespace-pre-wrap leading-relaxed">
        {output.length === 0 && !error && (
          <span className="text-gray-500 italic">Click "Run Code" to see the output here...</span>
        )}
        
        {output.map((line, i) => (
          <div key={i} className="mb-1">{line}</div>
        ))}
        
        {error && (
          <div className="mt-2 text-red-400 font-medium">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

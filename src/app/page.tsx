"use client";

import React, { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { LessonContent } from "@/components/LessonContent";
import { CodeEditor } from "@/components/CodeEditor";
import { Terminal } from "@/components/Terminal";
import { QuizModal } from "@/components/QuizModal";
import { ErrorModal } from "@/components/ErrorModal";
import { SuccessModal } from "@/components/SuccessModal";
import { curriculum } from "@/data/curriculum";
import { usePyodide } from "@/hooks/usePyodide";

export default function Home() {
  const [activeModuleId, setActiveModuleId] = useState(curriculum[0].id);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  
  const { pyodide, isLoading, output, error, runCode, clearOutput } = usePyodide();
  const [isRunning, setIsRunning] = useState(false);
  const [isCheckingModule, setIsCheckingModule] = useState(false);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [challengeError, setChallengeError] = useState("");

  // Initialize code states
  useEffect(() => {
    const initialCodes: Record<string, string> = {};
    curriculum.forEach(mod => {
      initialCodes[mod.id] = mod.initialCode;
    });
    setCodes(initialCodes);
  }, []);

  const activeModule = curriculum.find(m => m.id === activeModuleId) || curriculum[0];
  const currentCode = codes[activeModuleId] || "";

  const handleCodeChange = (newCode: string) => {
    setCodes(prev => ({ ...prev, [activeModuleId]: newCode }));
  };

  const handleResetCode = () => {
    setCodes(prev => ({ ...prev, [activeModuleId]: activeModule.initialCode }));
    clearOutput();
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    await runCode(currentCode);
    setIsRunning(false);
  };

  const handleCompleteModule = async () => {
    if (completedModules.has(activeModuleId) || !pyodide) return;
    
    setIsCheckingModule(true);
    setChallengeError("");
    
    try {
      // Inject the raw code so the validation script can inspect it (e.g. to ensure they used specific operators)
      pyodide.globals.set("__student_code__", currentCode);
      
      // Run the student's code + the validation assertions
      await pyodide.runPythonAsync(currentCode + '\n' + activeModule.challengeValidationCode);
      
      // If it succeeds without throwing, mark as complete!
      setCompletedModules(prev => {
        const newSet = new Set(prev);
        newSet.add(activeModuleId);
        return newSet;
      });
      setIsSuccessModalOpen(true);
    } catch (err: any) {
      let msg = err.message;
      if (msg.includes('AssertionError: ')) {
         msg = msg.split('AssertionError: ')[1].split('\\n')[0];
      }
      setChallengeError(msg || "Your code has an error.");
      setIsErrorModalOpen(true);
    } finally {
      setIsCheckingModule(false);
    }
  };

  return (
    <main className="flex h-screen w-full bg-background overflow-hidden selection:bg-[var(--color-matcha)]/30">
      {/* Sidebar Navigation */}
      <Sidebar 
        modules={curriculum} 
        activeModuleId={activeModuleId}
        completedModules={completedModules}
        onSelectModule={(id) => {
          setActiveModuleId(id as any);
          clearOutput();
        }}
        onOpenQuiz={() => setIsQuizModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Lesson Content Container */}
        <div className="flex-1 overflow-y-auto border-r border-border bg-background">
          <LessonContent 
            module={activeModule}
            onComplete={handleCompleteModule}
            isCompleted={completedModules.has(activeModuleId)}
            isChecking={isCheckingModule}
          />
        </div>

        {/* Code Playground Split-Pane */}
        <div className="w-full lg:w-[45%] flex flex-col bg-surface p-4 gap-4 h-full border-t lg:border-t-0 border-border z-10 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.05)]">
          <div className="flex-1 min-h-0">
            <CodeEditor 
              code={currentCode}
              onChange={handleCodeChange}
              onRun={handleRunCode}
              onReset={handleResetCode}
              isRunning={isRunning}
              isLoadingEnvironment={isLoading}
            />
          </div>
          <div className="h-[200px] min-h-[200px] lg:h-[35%] lg:min-h-[250px]">
            <Terminal 
              output={output}
              error={error}
            />
          </div>
        </div>

      </div>

      <QuizModal 
        isOpen={isQuizModalOpen} 
        onClose={() => setIsQuizModalOpen(false)} 
        pyodide={pyodide}
      />
      <ErrorModal
        isOpen={isErrorModalOpen}
        onClose={() => setIsErrorModalOpen(false)}
        error={challengeError}
        hint={activeModule.challengeHint}
      />
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        moduleTitle={activeModule.title}
      />
    </main>
  );
}

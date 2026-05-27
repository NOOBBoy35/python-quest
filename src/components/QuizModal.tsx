"use client";

import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, XCircle, ChevronRight, Trophy, BookOpen, Code2, AlertCircle } from 'lucide-react';
import { curriculum, ModuleId } from '../data/curriculum';
import { questions, Question, CodeQuestion, MCQQuestion } from '../data/questions';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  pyodide: any;
}

type Phase = 'setup' | 'quiz' | 'results';

export function QuizModal({ isOpen, onClose, pyodide }: QuizModalProps) {
  const [phase, setPhase] = useState<Phase>('setup');
  const [selectedModules, setSelectedModules] = useState<Set<ModuleId>>(new Set());
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  
  // MCQ state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // Code Challenge state
  const [studentCode, setStudentCode] = useState<string>('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isCheckingCode, setIsCheckingCode] = useState(false);

  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setPhase('setup');
      setSelectedModules(new Set());
      setQuizQuestions([]);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedOption(null);
      setStudentCode('');
      setCodeError(null);
      setIsCheckingCode(false);
      setIsAnswerRevealed(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleModule = (id: ModuleId) => {
    const newSet = new Set(selectedModules);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedModules(newSet);
  };

  const startQuiz = () => {
    if (selectedModules.size === 0) return;
    
    // Filter questions based on selected modules
    let pool = questions.filter(q => selectedModules.has(q.moduleId));
    
    // Separate MCQs and Code challenges
    const mcqs = pool.filter(q => q.type === 'mcq').sort(() => Math.random() - 0.5);
    const codeQs = pool.filter(q => q.type === 'code').sort(() => Math.random() - 0.5);
    
    // Pick up to 8 MCQs and up to 2 Code challenges for a balanced 10-question quiz
    const finalQuestions = [...mcqs.slice(0, 8), ...codeQs.slice(0, 2)];
    
    if (finalQuestions.length === 0) return;

    setQuizQuestions(finalQuestions);
    setPhase('quiz');
    
    const firstQ = finalQuestions[0];
    if (firstQ.type === 'code') {
      setStudentCode(firstQ.initialCode);
    }
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswerRevealed) return;
    setSelectedOption(idx);
  };

  const handleNext = async () => {
    const q = quizQuestions[currentQuestionIndex];

    if (!isAnswerRevealed) {
      if (q.type === 'mcq' && selectedOption !== null) {
        setIsAnswerRevealed(true);
        if (selectedOption === q.correctAnswerIndex) {
          setScore(prev => prev + 1);
        }
      } else if (q.type === 'code' && pyodide) {
        setIsCheckingCode(true);
        setCodeError(null);
        try {
          // Execute student code followed by validation assertions
          await pyodide.runPythonAsync(studentCode + '\n' + q.validationCode);
          // If it doesn't throw, they passed!
          setScore(prev => prev + 1);
        } catch (err: any) {
          // Capture the AssertionError message or any syntax error
          let msg = err.message;
          if (msg.includes('AssertionError: ')) {
             msg = msg.split('AssertionError: ')[1].split('\\n')[0];
          }
          setCodeError(msg || "Your code has an error.");
        } finally {
          setIsCheckingCode(false);
          setIsAnswerRevealed(true);
        }
      }
    } else {
      // Move to next question or results
      if (currentQuestionIndex < quizQuestions.length - 1) {
        const nextIdx = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIdx);
        
        // Reset state for next question
        setSelectedOption(null);
        setCodeError(null);
        setIsAnswerRevealed(false);
        
        const nextQ = quizQuestions[nextIdx];
        if (nextQ.type === 'code') {
          setStudentCode(nextQ.initialCode);
        } else {
          setStudentCode('');
        }
      } else {
        setPhase('results');
      }
    }
  };

  const renderSetup = () => (
    <div className="animate-in fade-in zoom-in-95 duration-200">
      <div className="text-center mb-6">
        <Trophy className="w-12 h-12 text-[var(--color-indigo)] mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-foreground">Grand Quiz Preparation</h2>
        <p className="text-foreground/70 mt-1">Select the topics you have covered to generate your custom quiz.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto p-1">
        {curriculum.map(mod => {
          const isSelected = selectedModules.has(mod.id);
          return (
            <button
              key={mod.id}
              onClick={() => toggleModule(mod.id)}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all
                ${isSelected 
                  ? 'border-[var(--color-matcha)] bg-[var(--color-matcha)]/10' 
                  : 'border-border bg-surface hover:border-[var(--color-indigo)]/50 hover:bg-[var(--color-indigo)]/5'
                }`}
            >
              <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-colors
                ${isSelected ? 'bg-[var(--color-matcha)] border-[var(--color-matcha)]' : 'border-foreground/30 bg-surface'}`}>
                {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className={`font-medium ${isSelected ? 'text-[var(--color-matcha-dark)]' : 'text-foreground/80'}`}>
                {mod.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end gap-3">
        <button onClick={onClose} className="px-5 py-2.5 rounded-lg font-medium text-foreground/60 hover:text-foreground hover:bg-surface-hover transition-colors">
          Cancel
        </button>
        <button 
          onClick={startQuiz}
          disabled={selectedModules.size === 0}
          className="px-5 py-2.5 rounded-lg font-medium bg-[var(--color-indigo)] text-white hover:bg-[var(--color-indigo-dark)] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );

  const renderMCQ = (q: MCQQuestion) => (
    <div className="space-y-3">
      {q.options.map((opt, idx) => {
        let btnClass = "border-border bg-surface hover:border-[var(--color-indigo)]/50";
        let icon = null;

        if (isAnswerRevealed) {
          if (idx === q.correctAnswerIndex) {
            btnClass = "border-[var(--color-matcha)] bg-[var(--color-matcha)]/10 text-[var(--color-matcha-dark)]";
            icon = <CheckCircle2 className="w-5 h-5 text-[var(--color-matcha)]" />;
          } else if (idx === selectedOption) {
            btnClass = "border-[#ef4444] bg-[#ef4444]/10 text-[#b91c1c]";
            icon = <XCircle className="w-5 h-5 text-[#ef4444]" />;
          } else {
            btnClass = "border-border bg-surface opacity-50";
          }
        } else if (selectedOption === idx) {
          btnClass = "border-[var(--color-indigo)] bg-[var(--color-indigo)]/10 ring-2 ring-[var(--color-indigo)]/20";
        }

        return (
          <button
            key={idx}
            onClick={() => handleOptionClick(idx)}
            className={`w-full flex items-center justify-between p-4 rounded-xl border text-left font-medium transition-all ${btnClass}`}
          >
            <span>{opt}</span>
            {icon}
          </button>
        );
      })}

      {isAnswerRevealed && (
        <div className="mt-6 p-4 rounded-xl bg-[var(--color-indigo)]/5 border border-[var(--color-indigo)]/10 animate-in fade-in slide-in-from-bottom-2">
          <p className="flex items-start gap-2 text-sm text-[var(--color-indigo-dark)] leading-relaxed">
            <BookOpen className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span><strong>Explanation:</strong> {q.explanation}</span>
          </p>
        </div>
      )}
    </div>
  );

  const renderCode = (q: CodeQuestion) => (
    <div className="space-y-4">
      <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-inner">
        <div className="bg-surface-hover px-4 py-2 border-b border-border flex items-center gap-2">
          <Code2 className="w-4 h-4 text-foreground/60" />
          <span className="text-xs font-mono text-foreground/60">main.py</span>
        </div>
        <div className="min-h-[150px] max-h-[300px] overflow-auto p-4 text-sm">
          <Editor
            value={studentCode}
            onValueChange={setStudentCode}
            highlight={code => Prism.highlight(code, Prism.languages.python, 'python')}
            padding={0}
            disabled={isAnswerRevealed}
            className="font-mono focus:outline-none"
            textareaClassName="focus:outline-none"
          />
        </div>
      </div>

      {isAnswerRevealed && (
        <div className={`mt-6 p-4 rounded-xl border animate-in fade-in slide-in-from-bottom-2 ${
          codeError 
            ? 'bg-[#ef4444]/5 border-[#ef4444]/20' 
            : 'bg-[var(--color-matcha)]/10 border-[var(--color-matcha)]/20'
        }`}>
          <p className={`flex items-start gap-2 text-sm leading-relaxed ${
            codeError ? 'text-[#b91c1c]' : 'text-[var(--color-matcha-dark)]'
          }`}>
            {codeError ? (
              <>
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span><strong>Error:</strong> {codeError}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span><strong>Correct:</strong> {q.successMessage}</span>
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );

  const renderQuiz = () => {
    if (quizQuestions.length === 0) return null;
    const q = quizQuestions[currentQuestionIndex];

    const isNextDisabled = !isAnswerRevealed && (q.type === 'mcq' ? selectedOption === null : studentCode.trim() === '');

    return (
      <div className="animate-in slide-in-from-right-8 duration-300">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-semibold text-[var(--color-indigo-dark)] bg-[var(--color-indigo)]/10 px-3 py-1 rounded-full">
            Question {currentQuestionIndex + 1} of {quizQuestions.length} {q.type === 'code' ? '(Boss Battle)' : ''}
          </span>
          <span className="text-sm text-foreground/60">
            Score: {score}
          </span>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-6 leading-relaxed">
          {q.text}
        </h3>

        {q.type === 'mcq' ? renderMCQ(q as MCQQuestion) : renderCode(q as CodeQuestion)}

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleNext}
            disabled={isNextDisabled || isCheckingCode}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium bg-[var(--color-indigo)] text-white hover:bg-[var(--color-indigo-dark)] disabled:opacity-50 transition-all shadow-sm"
          >
            {isCheckingCode ? 'Checking...' : isAnswerRevealed ? (currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'See Results') : 'Check Answer'}
            {isAnswerRevealed && !isCheckingCode && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    let message = "Keep practicing!";
    if (percentage === 100) message = "Perfect Score! You are a Python Master!";
    else if (percentage >= 80) message = "Great job! You know your stuff.";
    else if (percentage >= 60) message = "Good effort! A little more review and you'll be perfect.";

    return (
      <div className="text-center animate-in zoom-in-95 duration-500 py-8">
        <div className="relative inline-block mb-6">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle cx="64" cy="64" r="56" className="stroke-border" strokeWidth="12" fill="none" />
            <circle 
              cx="64" cy="64" r="56" 
              className="stroke-[var(--color-matcha)] transition-all duration-1000 ease-out" 
              strokeWidth="12" fill="none" 
              strokeDasharray="351.86" 
              strokeDashoffset={351.86 - (351.86 * percentage) / 100}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-3xl font-bold text-foreground">{percentage}%</span>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-foreground mb-2">{message}</h2>
        <p className="text-foreground/70 mb-8">
          You got {score} out of {quizQuestions.length} questions correct.
        </p>

        <button
          onClick={onClose}
          className="px-8 py-3 rounded-full font-bold bg-[var(--color-matcha)] text-white hover:bg-[var(--color-matcha-dark)] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Finish & Return
        </button>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-background rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-foreground/50 hover:text-foreground hover:bg-surface-hover rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {phase === 'setup' && renderSetup()}
          {phase === 'quiz' && renderQuiz()}
          {phase === 'results' && renderResults()}
        </div>

      </div>
    </div>
  );
}

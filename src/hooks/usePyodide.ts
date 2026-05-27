import { useState, useEffect, useCallback, useRef } from 'react';

declare global {
  interface Window {
    loadPyodide: (config: { indexURL: string, stdout?: (text: string) => void, stderr?: (text: string) => void }) => Promise<any>;
  }
}

export function usePyodide() {
  const [pyodide, setPyodide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // We use a ref so the init function can access the latest state setter without recreating the pyodide instance
  const setOutputRef = useRef(setOutput);
  setOutputRef.current = setOutput;

  useEffect(() => {
    const initPyodide = async () => {
      try {
        if (!window.loadPyodide) {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js';
          script.async = true;
          document.body.appendChild(script);

          await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = reject;
          });
        }

        const py = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/',
          stdout: (text: string) => {
            setOutputRef.current((prev) => [...prev, text]);
          },
          stderr: (text: string) => {
            setOutputRef.current((prev) => [...prev, `Error: ${text}`]);
          }
        });

        setPyodide(py);
        setIsLoading(false);
      } catch (err: any) {
        console.error(err);
        setError('Failed to load Python environment.');
        setIsLoading(false);
      }
    };

    if (typeof window !== 'undefined') {
      initPyodide();
    }
  }, []);

  const runCode = useCallback(async (code: string) => {
    if (!pyodide) return;
    
    setOutput([]); // clear previous output
    setError(null);
    
    try {
      await pyodide.runPythonAsync(code);
    } catch (err: any) {
      setError(err.message);
    }
  }, [pyodide]);

  const clearOutput = useCallback(() => {
    setOutput([]);
    setError(null);
  }, []);

  return { pyodide, isLoading, output, error, runCode, clearOutput };
}

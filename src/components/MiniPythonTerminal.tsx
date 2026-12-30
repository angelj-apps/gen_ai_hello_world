"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useTransition,
} from "react";
import { PythonCodeEditor } from "@/components/PythonCodeEditor";
import { codeUsesInput, ensurePyodide, runPython } from "@/lib/pyodide-runner";

export type MiniPythonTerminalHandle = {
  runForGrade: () => Promise<{
    code: string;
    output: string;
    error: string | null;
  }>;
};

type Props = {
  /** Uncontrolled seed (tool cards). Ignored when `value` is set. */
  seedCode?: string;
  /** Controlled code (practice). */
  value?: string;
  onChange?: (code: string) => void;
  /** Optional button to reload seedCode into the editor. */
  resetLabel?: string;
  placeholder?: string;
  /** Block all interaction (e.g. while submitting). */
  disabled?: boolean;
  /** Show code but prevent edits; Run still works. */
  readOnly?: boolean;
  /** Hide Run / output — editor chrome only. */
  editorOnly?: boolean;
};

export const MiniPythonTerminal = forwardRef<MiniPythonTerminalHandle, Props>(
  function MiniPythonTerminal(
    {
      seedCode = "",
      value,
      onChange,
      resetLabel,
      placeholder = 'print("hello")',
      disabled = false,
      readOnly = false,
      editorOnly = false,
    },
    ref,
  ) {
    const controlled = value !== undefined;
    const [localCode, setLocalCode] = useState(seedCode);
    const code = controlled ? value : localCode;
    const codeRef = useRef(code);
    codeRef.current = code;

    const [ready, setReady] = useState(false);
    const readyRef = useRef(false);
    const [loadingRuntime, setLoadingRuntime] = useState(false);
    const [output, setOutput] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [hasRun, setHasRun] = useState(false);
    const [stdin, setStdin] = useState("");
    const stdinRef = useRef(stdin);
    stdinRef.current = stdin;
    const [running, startRun] = useTransition();
    const usesInput = codeUsesInput(code);

    useEffect(() => {
      if (controlled) return;
      setLocalCode((prev) => (prev.trim() ? prev : seedCode));
    }, [seedCode, controlled]);

    useEffect(() => {
      let cancelled = false;
      setLoadingRuntime(true);
      ensurePyodide()
        .then(() => {
          if (!cancelled) {
            setReady(true);
            readyRef.current = true;
          }
        })
        .catch((err) => {
          if (!cancelled) {
            setError(
              err instanceof Error
                ? err.message
                : "Could not start Python runtime.",
            );
          }
        })
        .finally(() => {
          if (!cancelled) setLoadingRuntime(false);
        });
      return () => {
        cancelled = true;
      };
    }, []);

    function setCode(next: string) {
      codeRef.current = next;
      if (controlled) onChange?.(next);
      else setLocalCode(next);
    }

    async function execute(current: string) {
      if (!readyRef.current) {
        await ensurePyodide();
        setReady(true);
        readyRef.current = true;
      }
      const result = await runPython(current, { stdin: stdinRef.current });
      const chunks: string[] = [];
      if (result.stdout) chunks.push(result.stdout);
      if (result.stderr) chunks.push(result.stderr);
      const text = chunks.join("\n").trimEnd();
      let runError = result.error;
      if (
        runError &&
        codeUsesInput(current) &&
        /EOFError|EOF when reading a line/i.test(runError)
      ) {
        runError =
          "input() needs a value. Type one line per input() in Program input, then Run again.";
      }
      const display =
        text ||
        (runError
          ? ""
          : "Nothing printed. Use print(...) to show a value in the console.");
      setOutput(display);
      setError(runError);
      setHasRun(true);
      return { code: current, output: text, error: runError };
    }

    useImperativeHandle(ref, () => ({
      runForGrade: () => execute(codeRef.current),
    }));

    function run() {
      setError(null);
      setOutput("");
      setHasRun(true);
      startRun(async () => {
        try {
          setLoadingRuntime(!ready);
          await execute(code);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Run failed.");
        } finally {
          setLoadingRuntime(false);
        }
      });
    }

    return (
      <div className="flex flex-col gap-2 border border-line bg-code-bg p-3">
        {loadingRuntime && !ready ? (
          <p className="font-mono text-xs text-code-ink/70">Loading Python…</p>
        ) : null}

        <PythonCodeEditor
          value={code}
          onChange={setCode}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          minHeight={`${Math.min(7, Math.max(3, code.split("\n").length + 1)) * 1.25}rem`}
        />

        {!editorOnly && usesInput ? (
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] text-code-ink/70">
              Program input — one line per input()
            </span>
            <textarea
              value={stdin}
              onChange={(event) => setStdin(event.target.value)}
              disabled={disabled}
              rows={2}
              placeholder="Type what the user would enter…"
              className="min-h-[3.25rem] resize-y border border-line/40 bg-black/20 px-3 py-2 font-mono text-xs leading-5 text-code-ink outline-none focus:border-accent"
            />
          </label>
        ) : null}

        {!editorOnly ? (
          <>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={
                  disabled ||
                  running ||
                  (!ready && loadingRuntime) ||
                  !code.trim()
                }
                onClick={run}
                className="bg-accent px-3 py-1.5 text-xs font-medium text-surface-raised transition hover:opacity-90 disabled:opacity-50"
              >
                {running ? "Running…" : "Run"}
              </button>
              {resetLabel && seedCode.trim() && !controlled && !readOnly ? (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setCode(seedCode)}
                  className="border border-line/50 px-3 py-1.5 font-mono text-[11px] text-code-ink/80 transition hover:border-accent hover:text-code-ink disabled:opacity-50"
                >
                  {resetLabel}
                </button>
              ) : null}
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  setOutput("");
                  setError(null);
                  setHasRun(false);
                }}
                className="border border-line/50 px-3 py-1.5 font-mono text-[11px] text-code-ink/80 transition hover:border-accent hover:text-code-ink disabled:opacity-50"
              >
                Clear output
              </button>
            </div>

            {error ? (
              <pre className="whitespace-pre-wrap font-mono text-xs text-red-300">
                {error}
              </pre>
            ) : null}

            {hasRun ? (
              <pre className="min-h-[2.25rem] max-h-20 overflow-auto whitespace-pre-wrap border border-line/30 bg-black/30 px-3 py-1.5 font-mono text-xs leading-5 text-code-ink">
                {output || "Running…"}
              </pre>
            ) : null}
          </>
        ) : null}
      </div>
    );
  },
);

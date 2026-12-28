import { CheckIcon, CopyIcon } from "lucide-react";
import { tokens, useCopy } from "../site";

const LANG: Record<string, string> = { bash: "Terminal", toml: "TOML", yaml: "YAML", json: "JSON" };

/** A fenced code block in the docs: the same highlighting as the landing page's command boxes, and a Copy button. */
export function CodeBlock({ lang, text }: { lang: string; text: string }) {
  const [copied, copy] = useCopy();
  // Shell blocks copy without their comment lines, like the landing page's boxes.
  const toCopy = lang === "bash" ? text.split("\n").filter((l) => !l.startsWith("#")).join("\n") : text;
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#0b0d12]">
      <div className="flex h-10 items-center justify-between border-b border-white/8 pr-2 pl-4">
        <span className="text-muted-foreground text-xs">{LANG[lang] || "Code"}</span>
        <button type="button" onClick={() => copy(toCopy)} aria-label={copied ? "Copied" : "Copy"}
          className="text-muted-foreground hover:text-foreground inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs transition-colors hover:bg-white/6">
          {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}{copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#d4d7de]">
        <code>{text.split("\n").map((line, i) => <span key={i} className="block min-h-[1lh]">{tokens(line)}</span>)}</code>
      </pre>
    </div>
  );
}

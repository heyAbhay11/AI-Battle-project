import { useState } from "react";
import { CopyIcon } from "./Icons";
import { marked } from "marked";
import katex from "katex";
import "katex/dist/katex.min.css";

const renderMarkdownWithKatex = (text) => {
  if (!text) return "";
  if (typeof text !== "string") {
    return String(text);
  }

  // 1. Process block math: $$math$$
  let processed = text.replace(/\$\$([\s\S]+?)\$\$/g, (match, math) => {
    try {
      return `<div class="katex-block-wrapper my-4 overflow-x-auto">${katex.renderToString(math, { displayMode: true, throwOnError: false })}</div>`;
    } catch (e) {
      return match;
    }
  });

  // 2. Process inline math: $math$
  processed = processed.replace(/\$([^\$\s](?:[^\$]*?[^\$\s])?)\$/g, (match, math) => {
    try {
      return katex.renderToString(math, { displayMode: false, throwOnError: false });
    } catch (e) {
      return match;
    }
  });

  // 3. Render with marked
  return marked.parse(processed, { async: false });
};

export default function FighterCard({
  side,
  name,
  
  content,
  time,
  score,
  dimmed,
}) {
  const [copied, setCopied] = useState(false);
  const isLeft = side === "left";

  const copy = async () => {
    const temporary = document.createElement("div");
    temporary.innerHTML = content;
    const text = temporary.innerText;

    try {
      await navigator.clipboard?.writeText(text);
    } finally {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-(--radius) border border-(--border) bg-(--surface) shadow-(--shadow) transition-opacity duration-300 ${
        isLeft ? "border-t-[3px] border-t-white" : "border-t-[3px] border-t-white"
      } ${dimmed ? "opacity-45" : "opacity-90"}`}
    >
      <div className="flex items-center justify-between border-b border-(--border) pt-4 pb-2 px-4.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isLeft
                ? "bg-(--blue) shadow-[0_0_10px_var(--blue)]"
                : "bg-(--red) shadow-[0_0_10px_var(--red)]"
            }`}
          />
          <div>
            <div className="font-['Oswald'] text-[17px] font-semibold tracking-[.02em]">
              {name}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={copy}
          className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12.5px] ${
            copied
              ? "border-(--gold) text-(--gold)"
              : "border-(--border) bg-transparent text-(--muted) hover:border-(--muted) hover:text-(--text)"
          }`}
        >
          {copied ? "Copied" : <><CopyIcon /> Copy</>}
        </button>
      </div>

      <div 
        className="min-h-47.5 max-h-112.5 overflow-y-auto flex-1 p-4.5 text-[17px] leading-[1.65] markdown-content [&::-webkit-scrollbar]:hidden scrollbar-none [-ms-overflow-style:none]"
        dangerouslySetInnerHTML={{ __html: renderMarkdownWithKatex(content) }}
      />

      <div className="flex border-t border-(--border)">
        <div className="flex-1 border-r border-(--border) p-3 px-4 text-center">
          <div className="text-[10.5px] uppercase tracking-[.09em] text-(--muted)">
            Time
          </div>
          <div className={`mono mt-1 text-base font-bold ${isLeft ? "text-(--blue)" : "text-(--red)"}`}>
            {time}
          </div>
        </div>

        <div className="flex-1 p-3 px-4 text-center">
          <div className="text-[10.5px] uppercase tracking-[.09em] text-(--muted)">
            Judge score
          </div>
          <div className={`mono mt-1 text-base font-bold ${isLeft ? "text-(--blue)" : "text-(--red)"}`}>
            {score.toFixed(1)}
          </div>
          <div className="mt-2 h-1.25 overflow-hidden rounded-full bg-(--surface-2)">
            <div
              className={`h-full rounded-full ${isLeft ? "bg-(--blue)" : "bg-(--red)"}`}
              style={{ width: `${score * 10}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

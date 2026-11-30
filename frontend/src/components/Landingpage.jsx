import { useState } from "react";
import { ArrowRightIcon, PaperclipIcon } from "./icons";

export default function LandingPage({ examples, onStartBattle }) {
  const [input, setInput] = useState("");

  const submit = () => {
    onStartBattle(input);
  };

  return (
    <section className="min-h-[calc(100dvh-4.5rem)] w-full px-6 pb-10 pt-19">
      <div className="text-center">
        <div className="mx-auto mb-6.5 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3.5 py-1.75 text-[12.5px] font-semibold uppercase tracking-[.14em] text-(--muted)">
          <span className="h-1.5 w-1.5 rounded-full bg-(--red) shadow-[0_0_8px_var(--red)]" />
          Two models. One prompt. A verdict.
        </div>

        <h1 className="display text-[clamp(44px,7vw,84px)] font-bold leading-[.98]">
          Same prompt Different 
          <br />
          minds  <span className="text-(--red)">One winner</span>
        </h1>

        <p className="mx-auto mt-6 max-w-140 text-[18px] leading-[1.6] text-(--muted)">
          Send one question to two AI models at once, then let an independent
          judge model score both answers on accuracy, clarity, and usefulness
          so you don't have to guess which one to trust.
        </p>

        <div className="mx-auto mt-11 flex max-w-180 items-center gap-2.5 rounded-[18px]   bg-(--surface) p-2 pl-5.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Ask anything… "
            className="min-w-0 flex-1 border-0 bg-transparent py-3.5 text-[16.5px] text-(--text) outline-none focus:outline-none focus-visible:outline-none placeholder:text-(--muted)"
          />

          <button
            type="button"
            className="btn btn-icon"
            title="Attach a file"
            aria-label="Attach a file"
          >
            <PaperclipIcon />
          </button>

          <button type="button" className="btn btn-primary" onClick={submit}>
            Battle
            <ArrowRightIcon />
          </button>
        </div>

        <div className="mx-auto mt-5.5 flex max-w-190 flex-wrap justify-center gap-2.25">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onStartBattle(example)}
              className="cursor-pointer rounded-full border border-(--border) bg-(--surface) px-3.5 py-2 text-[13.5px] text-(--muted) transition hover:border-(--red) hover:bg-(--red-dim) hover:text-(--text)"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-10.5 mt-26 text-center">
        <h2 className="display mt-2 text-[clamp(28px,4vw,38px)] font-bold">
          How a battle works
        </h2>
        <p className="mt-2.5 text-(--muted)">Three moves, every time.</p>
      </div>

      <div className="steps relative grid grid-cols-3">
        {[
          ["1", "Ask", "Type one question or drop in a file for context. It's sent to both fighters models at the exact same moment."],
          ["2", "Compare", "Watch both models answer side by side, corner by corner, with response time tracked live."],
          ["3", "Judge", "A neutral judge model scores each answer on correctness, clarity, usefulness and calls the winner."], 
        ].map(([number, title, description], index) => (
          <div key={number} className="relative z-1 px-4.5 text-center">
            <div
              className={`mx-auto mb-4.5 flex h-13 w-13 items-center justify-center  rounded-full   border-2 bg-(--surface) font-['Oswald'] text-[19px] font-semibold ${index === 0
                  ? "border-(--blue) text-(--blue)"
                  : index === 1
                    ? "border-(--gold) text-(--gold)"
                    : "border-(--red) text-(--red) shadow-[0_0_20px_var(--red-glow)]"
                }`}
            >
              {number}
            </div>
            <h3 className="mb-2 text-[17px] font-bold">{title}</h3>
            <p className="text-[14px] leading-[1.55] text-(--muted)">
              {description}
            </p>
          </div>
        ))}
      </div>

      <footer className="px-6 pb-0 pt-17.5 text-center text-[13px] text-(--muted)">
        AI Chat Arena — built for people who want a second opinion on their
        second opinion.
      </footer>
    </section>
  );
}

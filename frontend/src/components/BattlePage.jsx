import { useState } from "react";
import PromptBar from "./PromptBar";
import FighterCard from "./FightCard";
import { PaperclipIcon } from "./icons";

export default function BattlePage({
  prompt,
  mock,
  isRerunning,
  onBack,
  onRerun,
  error,
  onRetry,
}) {
  const [followUp, setFollowUp] = useState("");

  const submitFollowUp = () => {
    if (!followUp.trim()) return;
    onRerun(followUp);
    setFollowUp("");
  };

  if (error) {
    return (
      <section className="min-h-[calc(100dvh-4.5rem)] w-full px-6 pb-20 pt-7 flex flex-col items-center justify-center">
        <div className="max-w-md w-full border border-(--red) bg-(--red-dim) rounded-[14px] p-6 text-center">
          <h2 className="font-['Oswald'] text-2xl font-bold uppercase text-(--red) mb-3">Battle Failed</h2>
          <p className="text-sm text-(--text) mb-5">{error}</p>
          <div className="flex gap-4 justify-center">
            <button className="btn btn-ghost" onClick={onBack}>Go Back</button>
            <button className="btn btn-primary" onClick={onRetry}>Try Again</button>
          </div>
        </div>
      </section>
    );
  }

  if (isRerunning && !mock) {
    return (
      <section className="min-h-[calc(100dvh-4.5rem)] w-full px-6 pb-20 pt-7">
        <PromptBar prompt={prompt} onBack={onBack} onRerun={onRerun} />
        
        <div className="mt-8 flex flex-col items-center justify-center gap-4 py-20 text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-(--red) border-t-transparent" />
          <div>
            <h3 className="font-['Oswald'] text-xl font-semibold uppercase tracking-wider text-(--text) mb-1">
              Engaging AI Models
            </h3>
            <p className="text-sm text-(--muted)">
              Mistral AI and Cohere are preparing their answers, and Gemini is ready to judge...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!mock) {
    return null;
  }

  const leftWins = mock.leftScore > mock.rightScore;
  const winner = leftWins ? "Mistral" : "Cohere";
  const winnerScore = leftWins ? mock.leftScore : mock.rightScore;
  const otherScore = leftWins ? mock.rightScore : mock.leftScore;
  const margin = Math.abs(mock.leftScore - mock.rightScore).toFixed(1);


  return (
    <section className="min-h-[calc(100dvh-4.5rem)] w-full px-6 pb-20 pt-7">
      <PromptBar prompt={prompt} onBack={onBack} onRerun={onRerun} />

      {isRerunning && (
        <div className="mb-5 flex items-center gap-2.5 rounded-[10px] border border-(--red) bg-(--red-dim) px-3.5 py-2.5 text-[13.5px] text-(--red)">
          <span className="h-3.5 w-3.5 animate-[spin_.7s_linear_infinite] rounded-full border-2 border-(--red) border-t-transparent" />
          Something looked off, so we're rerunning this battle with your edited
          prompt…
        </div>
      )}

      <div className={`arena-grid mb-6.5 grid grid-cols-[1fr_auto_1fr] items-start gap-5 transition-opacity ${isRerunning ? "opacity-45" : "opacity-100"}`}>
        <FighterCard
          side="left"
          name="Mistral"
          corner="Blue corner"
          content={mock.left}
          time={mock.leftTime}
          score={mock.leftScore}
          dimmed={isRerunning}
        />

        <div className="vs-divider flex flex-col items-center justify-center gap-2.5 pt-12.5">
          <div className="vs-line min-h-15 w-0.5 flex-1 bg-linear-to-b from-(--blue) to-(--red) opacity-35" />
          <div className="display flex h-16 w-16 items-center justify-center rounded-full border-2 border-(--border) bg-linear-to-br from-(--blue-dim) to-(--red-dim) text-[19px] font-bold">
            VS
          </div>
          <div className="vs-line min-h-15 w-0.5 flex-1 bg-linear-to-b from-(--blue) to-(--red) opacity-35" />
        </div>

        <FighterCard
          side="right"
          name="Cohere"
          corner="Red corner"
          content={mock.right}
          time={mock.rightTime}
          score={mock.rightScore}
          dimmed={isRerunning}
        />
      </div>

      <div className="mb-6.5 flex flex-wrap items-center justify-between gap-4 rounded-(--radius) border border-(--gold) bg-linear-to-b from-(--surface) to-(--surface-2) p-5 px-6.5 shadow-(--win-glow)">
        <div className="flex">
          <div>
            <div className="font-['Oswald'] text-[15px] font-bold uppercase tracking-[.08em] text-(--white)">
              Winner
            </div>
            <div className="font-['Oswald'] text-[19px] font-bold text-(--red)">
              {winner}
            </div>
          </div>
        </div>

        <div className="mono text-[15px] text-(--muted)">
          <b className="text-(--text)">{winnerScore.toFixed(1)}</b> vs{" "}
          <b className="text-(--text)">{otherScore.toFixed(1)}</b>
        </div>

        <div className="rounded-full border border-(--red) bg-(--red-dim) px-3.5 py-2 mono text-[13px] font-bold text-(--red)">
          +{margin} margin
        </div>
      </div>

      <div className="mb-7.5 rounded-(--radius) border border-(--border) bg-(--surface) p-6.5">
        <div className="mb-5 flex items-center gap-2.5">
          <h3 className="font-['Oswald'] text-[19px] font-semibold uppercase tracking-[.02em]">
            Judge's recommendation
          </h3>
        </div>

        <div className="verdict-grid grid grid-cols-2 gap-5">
          <VerdictColumn color="blue" name="Mistral" text={mock.reasonLeft} />
          <VerdictColumn color="red" name="Cohere" text={mock.reasonRight} />
        </div>

        <div className="mt-5 border-t border-dashed border-(--border) pt-5">
          <h4 className="mb-3 text-[13px] font-bold uppercase tracking-[.06em] text-(--muted)">
            Improvement areas
          </h4>

          <div className="flex flex-col gap-2.25 text-sm leading-normal">
            <div className="flex gap-2.5">
              <span className="h-fit rounded-md bg-(--blue-dim) px-2 py-0.75 text-[11px] font-bold text-(--blue)">
                Mistral
              </span>
              <span>
                Trade one technical aside for a second everyday analogy — the
                reader shouldn't have to hold two mental models at once.
              </span>
            </div>
            <div className="flex gap-2.5">
              <span className="h-fit rounded-md bg-(--red-dim) px-2 py-0.75 text-[11px] font-bold text-(--red)">
                Cohere
              </span>
              <span>
                Tighten the closing paragraph; the last two sentences repeat
                the same point in different words.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="follow-up-bar fixed bottom-5 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-295 -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-(--border) bg-(--surface) p-2 pl-5 shadow-(--shadow)">
        <input
          value={followUp}
          onChange={(e) => setFollowUp(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitFollowUp()}
          placeholder="Ask a follow-up…"
          className="min-w-0 flex-1 border-0 bg-transparent py-3 text-[15.5px] text-(--text) outline-none focus:outline-none focus-visible:outline-none placeholder:text-(--muted)"
        />

        <button
          type="button"
          className="btn btn-icon"
          title="Attach a file"
          aria-label="Attach a file"
        >
          <PaperclipIcon />
        </button>

        <button type="button" className="btn btn-primary" onClick={submitFollowUp}>
          Battle
        </button>
      </div>
    </section>
  );
}

function VerdictColumn({ color, name, text }) {
  const isBlue = color === "blue";

  return (
    <div className="rounded-[11px] border border-(--border) bg-(--surface-2) p-4 px-4.5">
      <h4 className={`mb-2.5 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[.06em] ${isBlue ? "text-(--blue)" : "text-(--red)"}`}>
        <span className={`h-2 w-2 rounded-full ${isBlue ? "bg-(--blue)" : "bg-(--red)"}`} />
        {name}
      </h4>
      <p className="text-sm leading-[1.65] text-(--text)">{text}</p>
    </div>
  );
}

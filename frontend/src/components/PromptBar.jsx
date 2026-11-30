import { useEffect, useState } from "react";
import { ArrowLeftIcon, EditIcon } from "./icons";

export default function PromptBar({ prompt, onBack, onRerun }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(prompt);

  useEffect(() => {
    setValue(prompt);
  }, [prompt]);

  const save = () => {
    if (!value.trim()) return;
    setEditing(false);
    onRerun(value);
  };

  const cancel = () => {
    setValue(prompt);
    setEditing(false);
  };

  return (
    <>
      <div className="mb-5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="flex cursor-pointer items-center gap-1.5 border-0 bg-transparent px-1 py-1.5 text-sm font-semibold text-(--muted) hover:text-(--red)"
        >
          <ArrowLeftIcon />
          New battle
        </button>
      </div>

      <div className="mb-6.5 flex items-start gap-3.5 rounded-[14px] border border-(--border) bg-(--surface) p-4">
        <div className="mt-0.5 shrink-0 rounded-md bg-(--red-dim) px-2.25 py-1.25 text-[11px] font-bold uppercase tracking-widest text-(--red)">
          Prompt
        </div>

        {editing ? (
          <div className="flex-1">
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="min-h-14 w-full resize-y rounded-[10px] border border-(--red) bg-(--surface-2) p-2.5 text-[15.5px] text-(--text) outline-none"
              autoFocus
            />
            <div className="mt-2.5 flex gap-2">
              <button type="button" className="btn btn-primary px-3.5! py-2! text-[13.5px]!" onClick={save}>
                Save & rerun
              </button>
              <button type="button" className="btn btn-ghost px-3.5! py-2! text-[13.5px]!" onClick={cancel}>
                Cancel
              </button>
            </div>
            <p className="mt-2 text-xs text-(--muted)">
              Saving reruns the battle for both models with your revised prompt.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 items-start justify-between gap-3">
            <div className="flex-1 text-[15.5px] leading-normal">{prompt}</div>
            <button
              type="button"
              title="Edit prompt"
              aria-label="Edit prompt"
              onClick={() => setEditing(true)}
              className="btn-icon"
            >
              <EditIcon />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

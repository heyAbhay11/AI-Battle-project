import { useState } from "react";

export default function Header({ theme, onToggleTheme, onBrandClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-(--border) bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-6 py-4.5 backdrop-blur-[10px] md:px-8">
      <button
        type="button"
        onClick={onBrandClick}
        className="flex items-center gap-2.5 border-0 bg-transparent text-left text-(--text)"
      >
        <span className="flex h-8.5 w-8.5 items-center justify-center rounded-lg bg-linear-to-br from-(--blue) to-(--red) font-['Oswald'] text-[15px] font-bold text-[#0a0c10] shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]">
          AI
        </span>
        <span className="font-['Oswald'] text-[19px] font-semibold uppercase tracking-[.03em]">
          Chat<span className="text-(--red)">Arena</span>
        </span>
      </button>

      <div className="flex items-center gap-6">
       
        <a
          href="#about"
          className="font-medium text-[15px] text-(--muted) hover:text-(--text) transition-colors"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('.steps')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          About
        </a>

         
      </div>

      <div className="flex items-center gap-3.5">
        <button
          type="button"
          aria-label="Toggle dark and light mode"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="theme-toggle relative h-6.5 w-11 shrink-0 cursor-pointer rounded-full border border-(--border) bg-(--surface-2)"
        />
        {isHovered && (
          <span className="hidden text-xs text-(--muted) sm:inline">
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </span>
        )}
      </div>
    </header>
  );
}

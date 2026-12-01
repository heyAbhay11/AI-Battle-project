export default function Header({ onBrandClick }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-(--border) bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-6 py-4.5 backdrop-blur-[10px] md:px-8">
      <button
        type="button"
        onClick={onBrandClick}
        className="flex cursor-pointer items-center gap-2.5 border-0 bg-transparent text-left text-(--text)"
      >
       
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
            document.querySelector(".steps")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          About
        </a>
      </div>
    </header>
  );
}

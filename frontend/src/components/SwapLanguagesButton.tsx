interface SwapLanguagesButtonProps {
  onSwap: () => void;
  disabled?: boolean;
}

export function SwapLanguagesButton({ onSwap, disabled = false }: SwapLanguagesButtonProps) {
  return (
    <button
      type="button"
      onClick={onSwap}
      disabled={disabled}
      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-panel hover:border-brand-500 hover:text-brand-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 transition-all"
      aria-label="Swap languages"
      title="Swap languages"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 transition-transform group-hover:rotate-180"
        aria-hidden="true"
      >
        <path d="M7 16V4M7 4L3 8M7 4l4 4" />
        <path d="M17 8v12M17 20l4-4M17 20l-4-4" />
      </svg>
    </button>
  );
}

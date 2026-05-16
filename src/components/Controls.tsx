interface ControlsProps {
  onReset: () => void;
  onUndo: () => void;
  canUndo: boolean;
  isGameOver: boolean;
}

export default function Controls({ onReset, onUndo, canUndo, isGameOver }: ControlsProps) {
  return (
    <div className="flex gap-3">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
          bg-white/5 border border-white/10 text-stone-300
          hover:bg-white/10 hover:text-white hover:border-white/20
          disabled:opacity-30 disabled:cursor-not-allowed
          transition-all duration-150"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
        </svg>
        1手戻る
      </button>

      <button
        onClick={onReset}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
          bg-white/5 border border-white/10 text-stone-300
          hover:bg-white/10 hover:text-white hover:border-white/20
          transition-all duration-150"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {isGameOver ? '新しいゲーム' : 'リセット'}
      </button>
    </div>
  );
}

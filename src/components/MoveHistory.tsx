'use client';
import { useEffect, useRef } from 'react';
import { MoveRecord } from '@/hooks/useGomoku';

interface MoveHistoryProps {
  history: MoveRecord[];
  currentStep: number;
  onGoToStep: (step: number) => void;
}

const COL_LABELS = 'ABCDEFGHJKLMNOP'; // I を除いた囲碁式座標

function coordLabel(row: number, col: number): string {
  return `${COL_LABELS[col]}${15 - row}`;
}

export default function MoveHistory({ history, currentStep, onGoToStep }: MoveHistoryProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [currentStep]);

  return (
    <div className="flex flex-col gap-2 w-48">
      <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider px-1">
        棋譜
      </h2>
      <div className="flex-1 overflow-y-auto max-h-[520px] rounded-xl bg-white/5 border border-white/10">
        <ol className="py-2">
          {history.map((record, step) => {
            const isCurrent = step === currentStep;
            const isFuture = step > currentStep;
            const label =
              step === 0 ? 'ゲーム開始' : coordLabel(record.row, record.col);
            const playerColor = step === 0 ? null : record.player;

            return (
              <li key={step}>
                <button
                  ref={isCurrent ? activeRef : null}
                  onClick={() => onGoToStep(step)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors
                    ${isCurrent
                      ? 'bg-white/15 text-white'
                      : isFuture
                      ? 'text-stone-600 hover:bg-white/5 hover:text-stone-400'
                      : 'text-stone-400 hover:bg-white/5 hover:text-white'
                    }`}
                >
                  <span className="w-5 text-right font-mono text-stone-500 shrink-0">
                    {step === 0 ? '' : step}
                  </span>
                  {playerColor && (
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={
                        playerColor === 'black'
                          ? { background: 'radial-gradient(circle at 35% 35%, #555, #000)', boxShadow: '1px 1px 2px rgba(0,0,0,0.8)' }
                          : { background: 'radial-gradient(circle at 35% 35%, #fff, #ccc)', boxShadow: '1px 1px 2px rgba(0,0,0,0.4)' }
                      }
                    />
                  )}
                  <span className={`font-medium ${step === 0 ? 'text-stone-500' : ''}`}>
                    {label}
                  </span>
                  {record.winResult && (
                    <span className="ml-auto text-yellow-400 text-[10px]">勝</span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

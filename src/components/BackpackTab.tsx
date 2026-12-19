import {
  AlertTriangle,
  Backpack,
  Check,
  CheckCircle2,
  Droplets,
  Feather,
  Footprints,
  RotateCcw,
} from 'lucide-react';
import {
  BACKPACK_CATEGORIES,
  BACKPACK_GOLDEN_RULE,
  BACKPACK_ITEMS,
  MANDATORY_REQUIREMENTS,
} from '../data/tripData';
import { calculateChecklistProgress } from '../utils/checklist';

interface BackpackTabProps {
  checkedIds: string[];
  onToggleItem: (id: string) => void;
  onResetAll: () => void;
}

export function BackpackTab({ checkedIds, onToggleItem, onResetAll }: BackpackTabProps) {
  const progress = calculateChecklistProgress(BACKPACK_ITEMS, checkedIds);
  const checkedSet = new Set(checkedIds);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C2420] tracking-tight">
          Zaino Interattivo
        </h1>
        <p className="text-sm sm:text-[15px] text-[#526058]">
          Spunta gli oggetti mentre prepari lo zaino: il progresso si salva automaticamente su questo dispositivo.
        </p>
      </div>

      {/* 1. Mandatory Requirements Banner */}
      <section
        aria-labelledby="requisiti-obbligatori-heading"
        className="rounded-3xl bg-[#FDF2ED] border border-[#C85A32]/40 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C85A32] text-white flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="requisiti-obbligatori-heading"
                className="font-display text-lg sm:text-xl font-bold text-[#8E3516] leading-snug"
              >
                Requisiti obbligatori (pena esclusione dalle attività)
              </h2>
              <p className="text-sm text-[#6E3B28] mt-0.5">
                Due controlli tassativi effettuati prima della partenza sul sentiero CAI 119.
              </p>
            </div>
          </div>

          {progress.areMandatoryReady && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#234E3B] bg-[#ECF2EE] px-3 py-1.5 rounded-full whitespace-nowrap">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Entrambi spuntati
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MANDATORY_REQUIREMENTS.map((req, idx) => (
            <div
              key={req.id}
              className="rounded-2xl bg-white border border-[#C85A32]/25 p-4 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FDF2ED] text-[#C85A32] flex items-center justify-center shrink-0 mt-0.5">
                {idx === 0 ? (
                  <Footprints className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Droplets className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-[#1C2420] leading-snug">
                  {req.title}
                </h3>
                <p className="text-sm text-[#526058] leading-relaxed">{req.rule}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Progress Bar & Reset */}
      <section
        aria-label="Stato preparazione zaino"
        className="rounded-3xl bg-white border border-[#E4E2DC] p-5 sm:p-6 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ECF2EE] text-[#234E3B] flex items-center justify-center shrink-0">
              <Backpack className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-[#1C2420] tabular-nums">
                Zaino pronto: {progress.checkedCount} / {progress.totalCount}
              </p>
              <p className="text-xs text-[#526058]">
                {progress.isComplete
                  ? 'Tutto pronto per la partenza!'
                  : progress.areMandatoryReady
                  ? 'Requisiti obbligatori pronti · Completa il resto della lista'
                  : `Obbligatori pronti: ${progress.mandatoryCheckedCount} / ${progress.mandatoryTotalCount}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            disabled={progress.checkedCount === 0}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border border-[#E4E2DC] text-[#526058] hover:text-[#1C2420] hover:bg-[#F6F7F4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Azzera spunte</span>
          </button>
        </div>

        <div
          role="progressbar"
          aria-valuenow={progress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Percentuale completamento zaino"
          className="h-2.5 w-full rounded-full bg-[#ECEEE8] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#234E3B] transition-all duration-200 ease-out"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
      </section>

      {/* 3. Categorized Interactive Checklist */}
      <section aria-label="Lista oggetti da portare" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {BACKPACK_CATEGORIES.map((category) => {
          const items = BACKPACK_ITEMS.filter((item) => item.categoryId === category.id);
          const doneInCategory = items.filter((item) => checkedSet.has(item.id)).length;

          return (
            <div
              key={category.id}
              className="rounded-3xl bg-white border border-[#E4E2DC] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#1C2420]">
                    {category.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#526058] mt-0.5">{category.subtitle}</p>
                </div>
                <span className="font-mono text-xs font-medium text-[#526058] tabular-nums whitespace-nowrap pt-1">
                  {doneInCategory}/{items.length}
                </span>
              </div>

              <ul className="space-y-2.5">
                {items.map((item) => {
                  const isChecked = checkedSet.has(item.id);
                  return (
                    <li key={item.id}>
                      <label
                        className={`flex items-start gap-3.5 min-h-[56px] p-3.5 rounded-2xl border transition-colors cursor-pointer select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#234E3B] ${
                          isChecked
                            ? 'bg-[#ECF2EE]/65 border-[#234E3B]/25'
                            : 'bg-[#F6F7F4]/60 border-[#E4E2DC] hover:border-[#234E3B]/35'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleItem(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#234E3B] border-[#234E3B] text-white'
                              : item.mandatory
                              ? 'bg-white border-[#C85A32]'
                              : 'bg-white border-[#C7CBC2]'
                          }`}
                        >
                          {isChecked && <Check className="w-4 h-4" strokeWidth={2.75} />}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span
                              className={`text-sm sm:text-[15px] font-semibold leading-snug ${
                                isChecked ? 'line-through text-[#526058]' : 'text-[#1C2420]'
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.mandatory && (
                              <span
                                className={`text-[11px] font-semibold tracking-wide shrink-0 pt-0.5 ${
                                  isChecked ? 'text-[#234E3B]' : 'text-[#C85A32]'
                                }`}
                              >
                                Obbligatorio
                              </span>
                            )}
                          </span>
                          {item.detail && (
                            <span className="block text-xs sm:text-sm text-[#526058] mt-1 leading-relaxed">
                              {item.detail}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      {/* 4. Golden Rule Box */}
      <section
        aria-labelledby="regola-oro-heading"
        className="rounded-3xl bg-[#ECF2EE] border border-[#234E3B]/20 p-5 sm:p-6 flex items-start gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-[#234E3B] text-white flex items-center justify-center shrink-0 mt-0.5">
          <Feather className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h2 id="regola-oro-heading" className="font-display text-lg font-semibold text-[#1C2420]">
            {BACKPACK_GOLDEN_RULE.title}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#1C2420] leading-relaxed">
            {BACKPACK_GOLDEN_RULE.primary}
          </p>
          <p className="text-sm text-[#526058]">{BACKPACK_GOLDEN_RULE.secondary}</p>
        </div>
      </section>
    </div>
  );
}

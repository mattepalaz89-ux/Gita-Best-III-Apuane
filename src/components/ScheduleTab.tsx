import { useState } from 'react';
import { Clock, Moon } from 'lucide-react';
import { SCHEDULE_DAYS, type DayId } from '../data/tripData';

const DAY_ORDER: DayId[] = ['giorno1', 'giorno2'];

export function ScheduleTab() {
  const [selectedDay, setSelectedDay] = useState<DayId>('giorno1');
  const currentDay = SCHEDULE_DAYS[selectedDay];

  return (
    <div className="space-y-6">
      {/* Page Header & Day Segmented Selector */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C2420] tracking-tight">
            Programma
          </h1>
          <p className="text-sm sm:text-[15px] text-[#526058]">
            Orari e tappe dei due giorni sulle Alpi Apuane.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Seleziona il giorno del programma"
          className="grid grid-cols-2 p-1.5 rounded-2xl bg-[#E9ECE5] border border-[#DFDDD6] w-full md:w-auto md:min-w-[380px]"
        >
          {DAY_ORDER.map((dayId) => {
            const day = SCHEDULE_DAYS[dayId];
            const isSelected = selectedDay === dayId;
            return (
              <button
                key={dayId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDay(dayId)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B] ${
                  isSelected
                    ? 'bg-[#234E3B] text-white shadow-xs'
                    : 'text-[#526058] hover:text-[#1C2420]'
                }`}
              >
                {day.shortLabel} – {day.dateLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Day Timeline Card */}
      <section
        aria-label={currentDay.fullTitle}
        className="rounded-3xl bg-white border border-[#E4E2DC] p-6 sm:p-8 space-y-6"
      >
        <div className="pb-5 border-b border-[#E4E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1C2420]">
              {currentDay.fullTitle}
            </h2>
            <p className="text-sm text-[#526058] mt-1">{currentDay.summary}</p>
          </div>
          <span className="text-xs font-mono font-medium text-[#234E3B] tabular-nums whitespace-nowrap self-start sm:self-center">
            {currentDay.events.length} tappe
          </span>
        </div>

        <ol className="relative space-y-5">
          {currentDay.events.map((event, idx) => {
            const isLast = idx === currentDay.events.length - 1;
            const isCurfew = event.emphasis === 'curfew';
            const isHighlight = event.emphasis === 'highlight';

            return (
              <li key={event.id} className="relative grid grid-cols-[24px_1fr] gap-4 sm:gap-5">
                {/* Vertical connector line + node */}
                <div className="relative flex flex-col items-center">
                  <span
                    className={`mt-1.5 w-3.5 h-3.5 rounded-full border-2 shrink-0 ${
                      isCurfew
                        ? 'bg-[#C85A32] border-[#C85A32]'
                        : isHighlight
                        ? 'bg-[#234E3B] border-[#234E3B]'
                        : 'bg-white border-[#234E3B]'
                    }`}
                    aria-hidden="true"
                  />
                  {!isLast && (
                    <span
                      className="w-px flex-1 bg-[#E4E2DC] mt-2"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Event Content */}
                <div
                  className={`rounded-2xl p-4 sm:p-5 border ${
                    isCurfew
                      ? 'bg-[#FDF2ED] border-[#C85A32]/30'
                      : isHighlight
                      ? 'bg-[#ECF2EE]/75 border-[#234E3B]/20'
                      : 'bg-[#F6F7F4]/70 border-[#E4E2DC]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1.5">
                    {isCurfew ? (
                      <Moon className="w-3.5 h-3.5 text-[#C85A32]" aria-hidden="true" />
                    ) : (
                      <Clock
                        className={`w-3.5 h-3.5 ${
                          isHighlight ? 'text-[#234E3B]' : 'text-[#526058]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`font-mono tabular-nums ${
                        isCurfew
                          ? 'text-[#A94723]'
                          : isHighlight
                          ? 'text-[#234E3B]'
                          : 'text-[#526058]'
                      }`}
                    >
                      {event.time}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#1C2420] leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#526058] leading-relaxed mt-1">
                    {event.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

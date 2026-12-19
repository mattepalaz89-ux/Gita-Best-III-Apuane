import { useState } from 'react';
import {
  BedDouble,
  Check,
  ChevronDown,
  ClipboardCheck,
  Droplets,
  Moon,
  Phone,
  PlugZap,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Users,
  Utensils,
} from 'lucide-react';
import {
  MEAL_PLAN,
  REFUGE_RULES,
  STAFF_CHECKLIST_ITEMS,
  STAFF_MEMBERS,
  USEFUL_CONTACTS,
  type RefugeRule,
} from '../data/tripData';
import { calculateChecklistProgress } from '../utils/checklist';

interface RefugeStaffTabProps {
  staffCheckedIds: string[];
  onToggleStaffItem: (id: string) => void;
  onResetStaffChecklist: () => void;
}

function RuleIcon({ kind, strict }: { kind: RefugeRule['icon']; strict?: boolean }) {
  const color = strict ? 'text-[#C85A32]' : 'text-[#234E3B]';
  switch (kind) {
    case 'droplets':
      return <Droplets className={`w-5 h-5 ${color}`} aria-hidden="true" />;
    case 'moon':
      return <Moon className={`w-5 h-5 ${color}`} aria-hidden="true" />;
    case 'signal':
      return <PlugZap className={`w-5 h-5 ${color}`} aria-hidden="true" />;
    case 'trash':
      return <Trash2 className={`w-5 h-5 ${color}`} aria-hidden="true" />;
    case 'bed':
      return <BedDouble className={`w-5 h-5 ${color}`} aria-hidden="true" />;
  }
}

export function RefugeStaffTab({
  staffCheckedIds,
  onToggleStaffItem,
  onResetStaffChecklist,
}: RefugeStaffTabProps) {
  const [staffChecklistOpen, setStaffChecklistOpen] = useState(false);
  const staffProgress = calculateChecklistProgress(STAFF_CHECKLIST_ITEMS, staffCheckedIds);
  const staffCheckedSet = new Set(staffCheckedIds);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C2420] tracking-tight">
          Rifugio, Pasti &amp; Staff
        </h1>
        <p className="text-sm sm:text-[15px] text-[#526058]">
          Gestione pasti, regole del Rifugio Del Freo e numeri utili per studentesse, famiglie e staff.
        </p>
      </div>

      {/* 1. Schema Pasti */}
      <section aria-labelledby="schema-pasti-heading" className="space-y-3.5">
        <div className="flex items-center gap-2.5">
          <Utensils className="w-5 h-5 text-[#234E3B]" aria-hidden="true" />
          <h2 id="schema-pasti-heading" className="font-display text-xl font-semibold text-[#1C2420]">
            Schema Pasti
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-[#E4E2DC] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E2DC] bg-[#F6F7F4]">
                  <th className="py-3.5 px-4 sm:px-6 text-xs font-semibold text-[#526058]">
                    Momento
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 text-xs font-semibold text-[#1C2420]">
                    <span className="block sm:inline">Giorno 1</span>{' '}
                    <span className="font-normal text-[#526058] whitespace-nowrap">(Gio 25)</span>
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 text-xs font-semibold text-[#1C2420]">
                    <span className="block sm:inline">Giorno 2</span>{' '}
                    <span className="font-normal text-[#526058] whitespace-nowrap">(Ven 26)</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEAE4] text-sm">
                {MEAL_PLAN.map((row) => (
                  <tr key={row.moment}>
                    <th
                      scope="row"
                      className="py-4 px-4 sm:px-6 font-display font-semibold text-[#1C2420] whitespace-nowrap"
                    >
                      {row.moment}
                    </th>
                    <td className="py-4 px-4 sm:px-6">
                      <span
                        className={`inline-block rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium ${
                          row.day1.providedByRefuge
                            ? 'bg-[#ECF2EE] text-[#234E3B]'
                            : 'bg-[#F6F7F4] text-[#526058]'
                        }`}
                      >
                        {row.day1.label}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6">
                      {row.day2.none ? (
                        <span className="text-[#8A948E] font-mono">—</span>
                      ) : (
                        <span
                          className={`inline-block rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium ${
                            row.day2.providedByRefuge
                              ? 'bg-[#ECF2EE] text-[#234E3B]'
                              : 'bg-[#F6F7F4] text-[#526058]'
                          }`}
                        >
                          {row.day2.label}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 sm:px-6 py-3 bg-[#F6F7F4]/70 border-t border-[#E4E2DC] flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#526058]">
            <span>
              <strong className="font-semibold text-[#234E3B]">In verde:</strong> forniti dal Rifugio Del Freo
            </span>
            <span>
              <strong className="font-semibold text-[#1C2420]">In grigio:</strong> da portare al sacco da casa
            </span>
          </div>
        </div>
      </section>

      {/* 2. Vita in Rifugio (5 Survival Guide Cards) */}
      <section aria-labelledby="vita-rifugio-heading" className="space-y-3.5">
        <div className="space-y-0.5">
          <h2 id="vita-rifugio-heading" className="font-display text-xl font-semibold text-[#1C2420]">
            Vita in Rifugio
          </h2>
          <p className="text-sm text-[#526058]">
            Le 5 regole pratiche per vivere bene in quota a 1.180 m.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REFUGE_RULES.map((rule) => (
            <article
              key={rule.id}
              className={`rounded-3xl border p-5 sm:p-6 flex flex-col gap-3.5 ${
                rule.strict
                  ? 'bg-[#FDF2ED] border-[#C85A32]/35 sm:col-span-2 lg:col-span-2'
                  : 'bg-white border-[#E4E2DC]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  rule.strict ? 'bg-white border border-[#C85A32]/25' : 'bg-[#ECF2EE]'
                }`}
              >
                <RuleIcon kind={rule.icon} strict={rule.strict} />
              </div>
              <div className="space-y-1.5">
                <h3
                  className={`font-display text-base sm:text-lg font-semibold leading-snug ${
                    rule.strict ? 'text-[#8E3516]' : 'text-[#1C2420]'
                  }`}
                >
                  {rule.title}
                </h3>
                <p className="text-sm text-[#526058] leading-relaxed">{rule.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Area Staff & Contatti Utili */}
      <section
        aria-labelledby="area-staff-heading"
        className="rounded-3xl bg-white border border-[#E4E2DC] p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ECF2EE] text-[#234E3B] flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="area-staff-heading"
              className="font-display text-xl sm:text-2xl font-semibold text-[#1C2420]"
            >
              Area Staff &amp; Contatti Utili
            </h2>
            <p className="text-sm text-[#526058]">
              Accompagnatori, recapiti diretti delle strutture e checklist operativa.
            </p>
          </div>
        </div>

        {/* Personale Accompagnatore */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold text-[#526058] tracking-wide">
            Personale accompagnatore
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STAFF_MEMBERS.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl bg-[#F6F7F4] border border-[#E4E2DC] px-4 py-3.5 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-[#526058] font-medium">{person.role}</p>
                  <p className="font-display text-base font-semibold text-[#1C2420]">
                    {person.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contatti Strutture & Emergenze */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold text-[#526058] tracking-wide">
            Contatti strutture &amp; emergenze
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {USEFUL_CONTACTS.map((contact) => (
              <a
                key={contact.id}
                href={contact.phoneHref}
                aria-label={`Chiama ${contact.label} (${contact.sublabel}) al ${contact.phoneDisplay}`}
                className={`min-h-[60px] rounded-2xl px-4 py-3.5 border flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B] ${
                  contact.emergency
                    ? 'bg-[#FDF2ED] border-[#C85A32]/40 hover:bg-[#FCE6DC]'
                    : 'bg-[#F6F7F4] border-[#E4E2DC] hover:border-[#234E3B]/40 hover:bg-[#ECF2EE]/60'
                }`}
              >
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${
                      contact.emergency ? 'text-[#8E3516]' : 'text-[#1C2420]'
                    }`}
                  >
                    {contact.label}
                  </p>
                  <p className="text-xs text-[#526058] truncate">{contact.sublabel}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono text-xs sm:text-sm font-semibold tabular-nums ${
                      contact.emergency ? 'text-[#A94723]' : 'text-[#234E3B]'
                    }`}
                  >
                    {contact.phoneDisplay}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      contact.emergency
                        ? 'bg-[#C85A32] text-white'
                        : 'bg-[#234E3B] text-white'
                    }`}
                  >
                    {contact.emergency ? (
                      <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Mini-Checklist Rapida Staff (expandable disclosure) */}
        <div className="pt-2 border-t border-[#E4E2DC]">
          <button
            type="button"
            aria-expanded={staffChecklistOpen}
            aria-controls="staff-checklist-panel"
            onClick={() => setStaffChecklistOpen((prev) => !prev)}
            className="w-full min-h-[52px] flex items-center justify-between gap-3 rounded-2xl px-4 py-3 bg-[#F6F7F4] hover:bg-[#ECF2EE]/65 border border-[#E4E2DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B]"
          >
            <span className="flex items-center gap-3 text-left">
              <ClipboardCheck className="w-5 h-5 text-[#234E3B] shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-display text-sm sm:text-base font-semibold text-[#1C2420]">
                  Mini-Checklist Rapida Staff
                </span>
                <span className="block text-xs text-[#526058]">
                  Verifiche operative accompagnatori ·{' '}
                  <span className="font-mono tabular-nums">
                    {staffProgress.checkedCount}/{staffProgress.totalCount}
                  </span>
                </span>
              </span>
            </span>
            <ChevronDown
              className={`w-5 h-5 text-[#526058] shrink-0 transition-transform duration-200 ${
                staffChecklistOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {staffChecklistOpen && (
            <div id="staff-checklist-panel" className="mt-3 space-y-2.5">
              <ul className="space-y-2">
                {STAFF_CHECKLIST_ITEMS.map((item) => {
                  const isChecked = staffCheckedSet.has(item.id);
                  return (
                    <li key={item.id}>
                      <label
                        className={`flex items-start gap-3 min-h-[52px] p-3.5 rounded-2xl border transition-colors cursor-pointer select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#234E3B] ${
                          isChecked
                            ? 'bg-[#ECF2EE]/65 border-[#234E3B]/25'
                            : 'bg-white border-[#E4E2DC] hover:border-[#234E3B]/35'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleStaffItem(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#234E3B] border-[#234E3B] text-white'
                              : 'bg-white border-[#C7CBC2]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.75} />}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span
                            className={`block text-sm font-medium leading-snug ${
                              isChecked ? 'line-through text-[#526058]' : 'text-[#1C2420]'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs font-mono text-[#526058] mt-0.5 tabular-nums">
                            {item.timing}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              {staffProgress.checkedCount > 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onResetStaffChecklist}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium text-[#526058] hover:text-[#1C2420] hover:bg-[#F6F7F4] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Azzera spunte staff</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

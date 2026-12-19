import { Backpack, CalendarDays, Compass, Home, MapPin } from 'lucide-react';
import { LOGISTICS_LINKS, type TabId } from '../data/tripData';

interface NavigationProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  backpackCheckedCount: number;
  backpackTotalCount: number;
}

const NAV_ITEMS: Array<{
  id: TabId;
  desktopLabel: string;
  mobileLabel: string;
  Icon: typeof Compass;
}> = [
  { id: 'panoramica', desktopLabel: 'Panoramica', mobileLabel: 'Panoramica', Icon: Compass },
  { id: 'programma', desktopLabel: 'Programma', mobileLabel: 'Programma', Icon: CalendarDays },
  { id: 'zaino', desktopLabel: 'Zaino', mobileLabel: 'Zaino', Icon: Backpack },
  { id: 'rifugio', desktopLabel: 'Rifugio & Staff', mobileLabel: 'Rifugio', Icon: Home },
];

export function Navigation({
  activeTab,
  onSelectTab,
  backpackCheckedCount,
  backpackTotalCount,
}: NavigationProps) {
  const leviglianiMapsHref = LOGISTICS_LINKS[0].href;

  return (
    <>
      {/* Desktop Top Bar (3-zone contract: Wordmark — 4 Tabs — 1 Primary Action) */}
      <header className="hidden md:block sticky top-0 z-40 bg-[#F6F7F4]/92 backdrop-blur-md border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('panoramica')}
            className="font-display text-lg font-bold tracking-tight text-[#1C2420] hover:text-[#234E3B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234E3B] rounded-md cursor-pointer"
          >
            Into the Wild
          </button>

          <nav
            aria-label="Navigazione principale"
            role="tablist"
            className="flex items-center gap-1 p-1 rounded-full bg-[#E9ECE5] border border-[#DFDDD6]"
          >
            {NAV_ITEMS.map(({ id, desktopLabel }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B] ${
                    isActive
                      ? 'bg-[#234E3B] text-white shadow-xs'
                      : 'text-[#526058] hover:text-[#1C2420]'
                  }`}
                >
                  {desktopLabel}
                  {id === 'zaino' && backpackCheckedCount > 0 && (
                    <span
                      className={`ml-1.5 font-mono text-xs tabular-nums ${
                        isActive ? 'text-white/85' : 'text-[#234E3B]'
                      }`}
                    >
                      {backpackCheckedCount}/{backpackTotalCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <a
            href={leviglianiMapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-[#1C2420] border border-[#E4E2DC] hover:border-[#234E3B]/40 hover:text-[#234E3B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E3B]"
          >
            <MapPin className="w-4 h-4 text-[#234E3B]" aria-hidden="true" />
            <span>Mappa Levigliani</span>
          </a>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (height ~64px, <= 8% of mobile viewport) */}
      <nav
        aria-label="Navigazione principale"
        role="tablist"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E4E2DC] pb-safe"
      >
        <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-1">
          {NAV_ITEMS.map(({ id, mobileLabel, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(id)}
                className={`relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#234E3B] ${
                  isActive ? 'text-[#234E3B]' : 'text-[#526058] hover:text-[#1C2420]'
                }`}
              >
                <span
                  className={`flex items-center justify-center w-10 h-7 rounded-full transition-colors ${
                    isActive ? 'bg-[#ECF2EE]' : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.85} aria-hidden="true" />
                </span>
                <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

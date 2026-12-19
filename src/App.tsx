import { useCallback, useEffect, useState } from 'react';
import { BackpackTab } from './components/BackpackTab';
import { Navigation } from './components/Navigation';
import { OverviewTab } from './components/OverviewTab';
import { RefugeStaffTab } from './components/RefugeStaffTab';
import { ScheduleTab } from './components/ScheduleTab';
import { BACKPACK_ITEMS, STAFF_CHECKLIST_ITEMS, type TabId } from './data/tripData';
import {
  loadCheckedIdsFromStorage,
  saveCheckedIdsToStorage,
  toggleChecklistId,
} from './utils/checklist';

const BACKPACK_STORAGE_KEY = 'into_the_wild_best3_backpack_v1';
const STAFF_STORAGE_KEY = 'into_the_wild_best3_staff_v1';

const VALID_BACKPACK_IDS = BACKPACK_ITEMS.map((item) => item.id);
const VALID_STAFF_IDS = STAFF_CHECKLIST_ITEMS.map((item) => item.id);

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('panoramica');

  const [backpackCheckedIds, setBackpackCheckedIds] = useState<string[]>(() =>
    loadCheckedIdsFromStorage(BACKPACK_STORAGE_KEY, VALID_BACKPACK_IDS)
  );

  const [staffCheckedIds, setStaffCheckedIds] = useState<string[]>(() =>
    loadCheckedIdsFromStorage(STAFF_STORAGE_KEY, VALID_STAFF_IDS)
  );

  useEffect(() => {
    saveCheckedIdsToStorage(BACKPACK_STORAGE_KEY, backpackCheckedIds);
  }, [backpackCheckedIds]);

  useEffect(() => {
    saveCheckedIdsToStorage(STAFF_STORAGE_KEY, staffCheckedIds);
  }, [staffCheckedIds]);

  const handleSelectTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleBackpackItem = useCallback((id: string) => {
    setBackpackCheckedIds((prev) => toggleChecklistId(prev, id, VALID_BACKPACK_IDS));
  }, []);

  const handleResetBackpack = useCallback(() => {
    setBackpackCheckedIds([]);
  }, []);

  const handleToggleStaffItem = useCallback((id: string) => {
    setStaffCheckedIds((prev) => toggleChecklistId(prev, id, VALID_STAFF_IDS));
  }, []);

  const handleResetStaff = useCallback(() => {
    setStaffCheckedIds([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1C2420] flex flex-col">
      <Navigation
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        backpackCheckedCount={backpackCheckedIds.length}
        backpackTotalCount={BACKPACK_ITEMS.length}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-24 md:pb-12">
        {activeTab === 'panoramica' && <OverviewTab />}
        {activeTab === 'programma' && <ScheduleTab />}
        {activeTab === 'zaino' && (
          <BackpackTab
            checkedIds={backpackCheckedIds}
            onToggleItem={handleToggleBackpackItem}
            onResetAll={handleResetBackpack}
          />
        )}
        {activeTab === 'rifugio' && (
          <RefugeStaffTab
            staffCheckedIds={staffCheckedIds}
            onToggleStaffItem={handleToggleStaffItem}
            onResetStaffChecklist={handleResetStaff}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#E4E2DC] bg-[#F6F7F4]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-[#526058]">
          <span>Into the Wild · Gita in montagna Classe B.Est III (IAL Toscana)</span>
          <span className="font-mono tabular-nums">25–26 Marzo 2027 · Rifugio Del Freo (1.180 m)</span>
        </div>
      </footer>
    </div>
  );
}

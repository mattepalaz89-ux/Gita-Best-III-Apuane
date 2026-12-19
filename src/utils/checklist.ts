export interface ChecklistItemLike {
  id: string;
  mandatory?: boolean;
}

export interface ChecklistProgress {
  checkedCount: number;
  totalCount: number;
  percentage: number;
  isComplete: boolean;
  mandatoryCheckedCount: number;
  mandatoryTotalCount: number;
  areMandatoryReady: boolean;
}

export function toggleChecklistId(
  checkedIds: readonly string[],
  id: string,
  validIds: readonly string[]
): string[] {
  if (!validIds.includes(id)) {
    return sanitizeCheckedIds(checkedIds, validIds);
  }
  const current = new Set(sanitizeCheckedIds(checkedIds, validIds));
  if (current.has(id)) {
    current.delete(id);
  } else {
    current.add(id);
  }
  return Array.from(current);
}

export function sanitizeCheckedIds(
  rawIds: unknown,
  validIds: readonly string[]
): string[] {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  const validSet = new Set(validIds);
  const unique = new Set<string>();
  for (const item of rawIds) {
    if (typeof item === 'string' && validSet.has(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique);
}

export function calculateChecklistProgress(
  items: readonly ChecklistItemLike[],
  checkedIds: readonly string[]
): ChecklistProgress {
  const validIds = items.map((item) => item.id);
  const sanitized = new Set(sanitizeCheckedIds(checkedIds, validIds));
  const totalCount = items.length;
  const checkedCount = sanitized.size;
  const percentage = totalCount === 0 ? 0 : Math.round((checkedCount / totalCount) * 100);

  const mandatoryItems = items.filter((item) => item.mandatory);
  const mandatoryTotalCount = mandatoryItems.length;
  const mandatoryCheckedCount = mandatoryItems.filter((item) => sanitized.has(item.id)).length;

  return {
    checkedCount,
    totalCount,
    percentage,
    isComplete: totalCount > 0 && checkedCount === totalCount,
    mandatoryCheckedCount,
    mandatoryTotalCount,
    areMandatoryReady: mandatoryCheckedCount === mandatoryTotalCount,
  };
}

export function loadCheckedIdsFromStorage(
  storageKey: string,
  validIds: readonly string[],
  storage: Pick<Storage, 'getItem'> | null = typeof window !== 'undefined' ? window.localStorage : null
): string[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeCheckedIds(parsed, validIds);
  } catch {
    return [];
  }
}

export function saveCheckedIdsToStorage(
  storageKey: string,
  checkedIds: readonly string[],
  storage: Pick<Storage, 'setItem'> | null = typeof window !== 'undefined' ? window.localStorage : null
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(storageKey, JSON.stringify(checkedIds));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }
}

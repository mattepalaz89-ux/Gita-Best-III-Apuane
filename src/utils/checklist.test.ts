import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateChecklistProgress,
  loadCheckedIdsFromStorage,
  sanitizeCheckedIds,
  saveCheckedIdsToStorage,
  toggleChecklistId,
} from './checklist';
import { BACKPACK_ITEMS, STAFF_CHECKLIST_ITEMS } from '../data/tripData';

const validBackpackIds = BACKPACK_ITEMS.map((item) => item.id);

test('calculateChecklistProgress reports zero when nothing is checked', () => {
  const progress = calculateChecklistProgress(BACKPACK_ITEMS, []);
  assert.equal(progress.checkedCount, 0);
  assert.equal(progress.totalCount, BACKPACK_ITEMS.length);
  assert.equal(progress.percentage, 0);
  assert.equal(progress.isComplete, false);
  assert.equal(progress.mandatoryTotalCount, 2);
  assert.equal(progress.mandatoryCheckedCount, 0);
  assert.equal(progress.areMandatoryReady, false);
});

test('toggleChecklistId adds and removes valid ids while ignoring unknown ids', () => {
  const step1 = toggleChecklistId([], 'scarpe-trekking', validBackpackIds);
  assert.deepEqual(step1, ['scarpe-trekking']);

  const step2 = toggleChecklistId(step1, 'acqua-1l', validBackpackIds);
  assert.deepEqual(step2, ['scarpe-trekking', 'acqua-1l']);

  const progress = calculateChecklistProgress(BACKPACK_ITEMS, step2);
  assert.equal(progress.checkedCount, 2);
  assert.equal(progress.areMandatoryReady, true);
  assert.equal(progress.mandatoryCheckedCount, 2);

  const step3 = toggleChecklistId(step2, 'scarpe-trekking', validBackpackIds);
  assert.deepEqual(step3, ['acqua-1l']);

  const ignored = toggleChecklistId(step3, 'non-existent-id', validBackpackIds);
  assert.deepEqual(ignored, ['acqua-1l']);
});

test('calculateChecklistProgress marks complete when all items are checked', () => {
  const progress = calculateChecklistProgress(BACKPACK_ITEMS, validBackpackIds);
  assert.equal(progress.checkedCount, BACKPACK_ITEMS.length);
  assert.equal(progress.percentage, 100);
  assert.equal(progress.isComplete, true);
  assert.equal(progress.areMandatoryReady, true);
});

test('sanitizeCheckedIds filters duplicates, non-strings, and invalid ids', () => {
  const result = sanitizeCheckedIds(
    ['scarpe-trekking', 'scarpe-trekking', 42, null, 'unknown', 'acqua-1l'],
    validBackpackIds
  );
  assert.deepEqual(result, ['scarpe-trekking', 'acqua-1l']);
  assert.deepEqual(sanitizeCheckedIds('corrupt', validBackpackIds), []);
});

test('storage helpers persist and recover safely from corrupt JSON', () => {
  const backing = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => backing.get(key) ?? null,
    setItem: (key: string, value: string) => {
      backing.set(key, value);
    },
  };

  saveCheckedIdsToStorage('into_the_wild_backpack', ['scarpe-trekking', 'sacco-a-pelo'], mockStorage);
  assert.deepEqual(
    loadCheckedIdsFromStorage('into_the_wild_backpack', validBackpackIds, mockStorage),
    ['scarpe-trekking', 'sacco-a-pelo']
  );

  backing.set('into_the_wild_backpack', '{not-valid-json');
  assert.deepEqual(
    loadCheckedIdsFromStorage('into_the_wild_backpack', validBackpackIds, mockStorage),
    []
  );
});

test('staff checklist progress tracks all 4 operational items', () => {
  const staffIds = STAFF_CHECKLIST_ITEMS.map((item) => item.id);
  const half = calculateChecklistProgress(STAFF_CHECKLIST_ITEMS, staffIds.slice(0, 2));
  assert.equal(half.totalCount, 4);
  assert.equal(half.checkedCount, 2);
  assert.equal(half.percentage, 50);
  assert.equal(half.isComplete, false);
});

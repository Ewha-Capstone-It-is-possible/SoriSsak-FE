import { useSyncExternalStore } from "react";

type ChildrenSelectedWordsState = {
  selectedWordKeys: string[];
};

const listeners = new Set<() => void>();

let childrenSelectedWordsState: ChildrenSelectedWordsState = {
  selectedWordKeys: [],
};

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return childrenSelectedWordsState;
}

function emitChange() {
  listeners.forEach((listener) => {
    listener();
  });
}

export function useChildrenSelectedWordsStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addChildrenSelectedWord(key: string) {
  if (!key || childrenSelectedWordsState.selectedWordKeys.includes(key)) {
    return childrenSelectedWordsState.selectedWordKeys;
  }

  childrenSelectedWordsState = {
    selectedWordKeys: [...childrenSelectedWordsState.selectedWordKeys, key],
  };
  emitChange();

  return childrenSelectedWordsState.selectedWordKeys;
}

export function removeChildrenSelectedWord(key: string) {
  const nextSelectedWordKeys = childrenSelectedWordsState.selectedWordKeys.filter(
    (selectedWordKey) => selectedWordKey !== key,
  );

  if (
    nextSelectedWordKeys.length ===
    childrenSelectedWordsState.selectedWordKeys.length
  ) {
    return childrenSelectedWordsState.selectedWordKeys;
  }

  childrenSelectedWordsState = {
    selectedWordKeys: nextSelectedWordKeys,
  };
  emitChange();

  return childrenSelectedWordsState.selectedWordKeys;
}

export function clearChildrenSelectedWords() {
  if (childrenSelectedWordsState.selectedWordKeys.length === 0) {
    return childrenSelectedWordsState.selectedWordKeys;
  }

  childrenSelectedWordsState = {
    selectedWordKeys: [],
  };
  emitChange();

  return childrenSelectedWordsState.selectedWordKeys;
}

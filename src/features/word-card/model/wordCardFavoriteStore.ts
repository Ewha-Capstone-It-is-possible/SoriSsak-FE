import { useSyncExternalStore } from "react";
import type { ReadableWordCard } from "./wordCardReadModel";

type WordCardFavoriteState = {
  favoriteByKey: Record<string, boolean>;
};

const listeners = new Set<() => void>();

let wordCardFavoriteState: WordCardFavoriteState = {
  favoriteByKey: {},
};

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return wordCardFavoriteState;
}

function emitChange() {
  listeners.forEach((listener) => {
    listener();
  });
}

function resolveWordCardFavoriteState(
  word: Pick<ReadableWordCard, "is_favorite" | "key">,
  favoriteByKey: Record<string, boolean>,
) {
  return favoriteByKey[word.key] ?? word.is_favorite;
}

export function useWordCardFavoriteStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function applyWordCardFavoriteState({
  words,
  favoriteByKey,
}: {
  words: ReadableWordCard[];
  favoriteByKey: Record<string, boolean>;
}) {
  return words.map((word) => ({
    ...word,
    is_favorite: resolveWordCardFavoriteState(word, favoriteByKey),
  }));
}

export function toggleWordCardFavorite(
  word: Pick<ReadableWordCard, "is_favorite" | "key">,
) {
  const currentFavorite = resolveWordCardFavoriteState(
    word,
    wordCardFavoriteState.favoriteByKey,
  );
  const nextFavorite = !currentFavorite;
  const nextFavoriteByKey = {
    ...wordCardFavoriteState.favoriteByKey,
  };

  if (nextFavorite === word.is_favorite) {
    delete nextFavoriteByKey[word.key];
  } else {
    nextFavoriteByKey[word.key] = nextFavorite;
  }

  wordCardFavoriteState = {
    favoriteByKey: nextFavoriteByKey,
  };
  emitChange();

  return nextFavorite;
}

import { useSyncExternalStore } from "react";

type OnboardingState = {
  childName: string;
  favoriteColor: string;
  profileImageUri: string;
  parentModeCode: string;
};

const listeners = new Set<() => void>();

let onboardingState: OnboardingState = {
  childName: "",
  favoriteColor: "",
  profileImageUri: "",
  parentModeCode: "",
};

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return onboardingState;
}

function emitChange() {
  listeners.forEach((listener) => {
    listener();
  });
}

export function useOnboardingStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function updateOnboardingState(nextState: Partial<OnboardingState>) {
  onboardingState = {
    ...onboardingState,
    ...nextState,
  };
  emitChange();

  return onboardingState;
}

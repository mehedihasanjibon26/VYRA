import { create } from "zustand";

export type Framing = "full" | "mid" | "portrait";

export type CharacterSnapshot = {
  look: number;
  grade: number;
  real: number;
  height: number;
  build: number;
  framing: Framing;
};

type StudioStore = CharacterSnapshot & {
  past: CharacterSnapshot[];
  future: CharacterSnapshot[];
  previewBase: CharacterSnapshot | null;
  preview: (patch: Partial<CharacterSnapshot>) => void;
  commit: (patch: Partial<CharacterSnapshot>) => void;
  undo: () => CharacterSnapshot | null;
  redo: () => CharacterSnapshot | null;
  reset: () => CharacterSnapshot;
};

export const DEFAULT_CHARACTER: CharacterSnapshot = {
  look: 0,
  grade: 0,
  real: 75,
  height: 168,
  build: 50,
  framing: "full",
};

function snapshot(state: StudioStore): CharacterSnapshot {
  return {
    look: state.look,
    grade: state.grade,
    real: state.real,
    height: state.height,
    build: state.build,
    framing: state.framing,
  };
}

function sameSnapshot(a: CharacterSnapshot, b: CharacterSnapshot) {
  return (
    a.look === b.look &&
    a.grade === b.grade &&
    a.real === b.real &&
    a.height === b.height &&
    a.build === b.build &&
    a.framing === b.framing
  );
}

export const useStudioStore = create<StudioStore>((set, get) => ({
  ...DEFAULT_CHARACTER,
  past: [],
  future: [],
  previewBase: null,
  preview: (patch) =>
    set((state) => ({
      ...patch,
      previewBase: state.previewBase ?? snapshot(state),
    })),
  commit: (patch) => {
    const state = get();
    const current = snapshot(state);
    const base = state.previewBase ?? current;
    const next = { ...current, ...patch };
    if (sameSnapshot(base, next)) {
      set({ previewBase: null });
      return;
    }
    set((state) => ({
      ...next,
      past: [...state.past, base],
      future: [],
      previewBase: null,
    }));
  },
  undo: () => {
    const state = get();
    if (state.past.length === 0) return null;
    const current = snapshot(state);
    const previous = state.past[state.past.length - 1];
    set({
      ...previous,
      past: state.past.slice(0, -1),
      future: [current, ...state.future],
      previewBase: null,
    });
    return previous;
  },
  redo: () => {
    const state = get();
    if (state.future.length === 0) return null;
    const current = snapshot(state);
    const next = state.future[0];
    set({
      ...next,
      past: [...state.past, current],
      future: state.future.slice(1),
      previewBase: null,
    });
    return next;
  },
  reset: () => {
    const current = snapshot(get());
    if (!sameSnapshot(current, DEFAULT_CHARACTER)) {
      set((state) => ({
        ...DEFAULT_CHARACTER,
        past: [...state.past, current],
        future: [],
        previewBase: null,
      }));
    } else {
      set({ previewBase: null });
    }
    return DEFAULT_CHARACTER;
  },
}));

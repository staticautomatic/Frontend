import type { RootState } from "./store";

const KEY = "inkwell-state";

export function loadState(): RootState | undefined {
    try {
        const raw = localStorage.getItem(KEY);
        if(raw === null) return undefined;
        return JSON.parse(raw);
    } catch {
        return undefined;
    }
}

export function saveState(state:RootState) {
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
        // ничего не делаем
    }
}
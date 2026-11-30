import { combineReducers, configureStore } from "@reduxjs/toolkit";
import filesReducer from "./filesSlices.ts";
import tabsReducer from "./tabsSlice.ts"
import { loadState, saveState } from "./persist.ts";

const rootReducer = combineReducers ({
    files: filesReducer,
    tabs: tabsReducer,
})

export const store = configureStore({
    reducer: rootReducer,
    preloadedState: loadState(),
})

store.subscribe(() => saveState(store.getState()));

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

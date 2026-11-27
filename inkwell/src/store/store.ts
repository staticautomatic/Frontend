import { configureStore } from "@reduxjs/toolkit";
import filesReducer from "./filesSlices.ts";
import tabsReducer from "./tabsSlice.ts"

export const store = configureStore({
    reducer: {
        files: filesReducer,
        tabs: tabsReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

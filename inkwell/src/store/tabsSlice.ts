import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { deleteFile } from "./filesSlices";

export type TabsState = {
    openIds: string[];
}

const initialState: TabsState = {
    openIds: ["1"]
}

const tabsSlice = createSlice({
    name: "tabs",
    initialState,
    reducers: {
        openTab(state, action:PayloadAction<string>) {
            if(!state.openIds.includes(action.payload)) {
                state.openIds.push(action.payload);
            }
        },
        closeTab(state, action:PayloadAction<string>) {
            state.openIds = state.openIds.filter((id) => id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(deleteFile, (state, action) => {
            state.openIds = state.openIds.filter((id) => id !== action.payload);
        })
    }
})

export default tabsSlice.reducer;
export const { openTab, closeTab } = tabsSlice.actions;

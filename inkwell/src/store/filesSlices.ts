import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FileItem } from "../types";

export type FileState = {
    items: FileItem[],
    activeId: string,
}

const initialFiles: FileItem[] = [
    { id: "1", name: "readme.md", content: "# Hello" },
    { id: "2", name: "notes.txt", content: "Some notes" },
    { id: "3", name: "app.js", content: "console.log('hi');" },
]

const initialState: FileState = {
    items: initialFiles,
    activeId: initialFiles[0].id,
}

const filesSlice = createSlice({
    name: "files",
    initialState,
    reducers: {
        setActiveId(state, action: PayloadAction<string>) {
            state.activeId = action.payload;
        },
        updateContent(state, action: PayloadAction<{id: string, content: string}>) {
            const file = state.items.find((f) => f.id === action.payload.id);
            if(file) {
                file.content = action.payload.content;
            }
        },
        addFile(state, action: PayloadAction<FileItem>) {
            state.items.push(action.payload);
        },
        deleteFile(state, action:PayloadAction<string>) {
            state.items = state.items.filter((f) => f.id !== action.payload)
        },
        renameFile(state, action: PayloadAction<{id:string, name:string}>) {
            const file = state.items.find((f) => f.id === action.payload.id);
            if(!file) return;
            file.name = action.payload.name;
        }
    }
})

export default filesSlice.reducer;
export const {setActiveId, updateContent, addFile, deleteFile, renameFile} = filesSlice.actions;
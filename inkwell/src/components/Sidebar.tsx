import { useState } from "react";
import { addFile, deleteFile, renameFile, setActiveId } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { openTab } from "../store/tabsSlice";
import type { FileItem } from "../types";

export function Sidebar() {
  const files = useAppSelector((state) => state.files.items);
  const activeId = useAppSelector((state) => state.files.activeId);
  const dispatch = useAppDispatch();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const handleAdd = function() {
    const name = prompt("File name: ");

    if(!name || !name.trim()) return;

    const newFile:FileItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      content: "",
    }

    dispatch(addFile(newFile));
    dispatch(setActiveId(newFile.id));
    dispatch(openTab(newFile.id));
  }

  const handleDelete = function(id:string) {
    if (!confirm("Delete this?")) return;

    if(id === activeId) {
      const index = files.findIndex((f) => f.id === id);
      const right = files[index + 1];
      const left = files[index - 1];
      const neighbor = right ?? left;

      if(neighbor) {
        dispatch(setActiveId(neighbor.id));
        dispatch(openTab(neighbor.id));
      } else {
        dispatch(setActiveId(""));
      }
    }

    dispatch(deleteFile(id));
  }

  const handleRename = function(id:string) {
    const newName = draft.trim();
    if(newName) {
      dispatch(renameFile({id:id, name:newName}));
    }
    setEditingId(null);
  }

  return (
    <aside className="sidebar">
      <h2>Files</h2>
      <button onClick={handleAdd}>+ New file</button>
      <ul>
        {files.map((f) => (
          <li
            key={f.id}
            className={f.id === activeId ? "active" : ""}
            onClick={() => {
              dispatch(setActiveId(f.id));
              dispatch(openTab(f.id));
            }}
            onDoubleClick={() => {
              setEditingId(f.id);
              setDraft(f.name);
            }}
          >
            {f.id === editingId ? <input value={draft} 
                                         onChange={(e) => setDraft(e.target.value)} 
                                         autoFocus onBlur={() => setEditingId(null)} 
                                         onKeyDown={(e) => {
                                          if(e.key === "Enter") handleRename(f.id);
                                          else if(e.key === "Escape") setEditingId(null);
                                         }}/> : f.name}
            <button onClick={(e) => {
              e.stopPropagation();
              handleDelete(f.id);
            }}>🗑</button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
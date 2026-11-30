import { addFile, deleteFile, setActiveId } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { openTab } from "../store/tabsSlice";
import type { FileItem } from "../types";

export function Sidebar() {
  const files = useAppSelector((state) => state.files.items);
  const activeId = useAppSelector((state) => state.files.activeId);
  const dispatch = useAppDispatch();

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
          >
            {f.name}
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
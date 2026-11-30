import { addFile, setActiveId } from "../store/filesSlices";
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
          </li>
        ))}
      </ul>
    </aside>
  );
}
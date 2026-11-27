import { setActiveId } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { openTab } from "../store/tabsSlice";

export function Sidebar() {
  const files = useAppSelector((state) => state.files.items);
  const activeId = useAppSelector((state) => state.files.activeId);
  const dispatch = useAppDispatch();

  return (
    <aside className="sidebar">
      <h2>Files</h2>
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
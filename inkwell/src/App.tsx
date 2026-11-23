import "./App.css";
import { Sidebar } from "./components/Sidebar.tsx";
import { Editor } from "./components/Editor.tsx";
import { useAppDispatch, useAppSelector } from "./store/hooks.ts";
import { setActiveId, updateContent } from "./store/fileSlices.ts";


export default function App() {
  const files = useAppSelector((state) => state.files.items);
  const activeId = useAppSelector((state) => state.files.activeId);
  const dispatch = useAppDispatch();

  const activeFile = files.find((f) => f.id === activeId)!;

  function updateContentFunc(text: string) {
    dispatch(updateContent({id: activeId, content: text}));
  }

  return (
    <div className="app">
      <Sidebar files={files} activeId={activeId} onSelect={(id) => dispatch(setActiveId(id))} />
      <main className="main">
        <div className="tabs">{activeFile.name}</div>
        <Editor file={activeFile} onChange={updateContentFunc} />
      </main>
    </div>
  );
}
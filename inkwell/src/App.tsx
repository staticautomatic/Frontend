import "./App.css";
import { Sidebar } from "./components/Sidebar.tsx";
import { Editor } from "./components/Editor.tsx";
import { useAppSelector } from "./store/hooks.ts";
import { Tabs } from "./components/Tabs.tsx";



export default function App() {
  const files = useAppSelector((state) => state.files.items);
  const activeId = useAppSelector((state) => state.files.activeId);
  const activeFile = files.find((f) => f.id === activeId)!;

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Tabs />
        <Editor />
      </main>
    </div>
  );
}
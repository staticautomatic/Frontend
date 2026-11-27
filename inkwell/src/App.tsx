import "./App.css";
import { Sidebar } from "./components/Sidebar.tsx";
import { Editor } from "./components/Editor.tsx";
import { Tabs } from "./components/Tabs.tsx";



export default function App() {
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
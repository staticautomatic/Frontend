import "./App.css";
import { useFocus } from "./context/FocusContext.tsx"
import { Sidebar } from "./components/Sidebar.tsx";
import { Editor } from "./components/Editor.tsx";
import { Tabs } from "./components/Tabs.tsx";



export default function App() {
  const {focus, toggle} = useFocus();

  return (
    <div className={focus ? "app focus" : "app"}>
      <Sidebar />
      <main className="main">
        <button className="focus-btn" onClick={toggle}>Focus</button>
        <Tabs />
        <Editor />
      </main>
    </div>
  );
}
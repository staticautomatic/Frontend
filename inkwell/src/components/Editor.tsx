import CodeMirror from "@uiw/react-codemirror";
import { markdown } from "@codemirror/lang-markdown";
import { updateContent } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { javascript } from "@codemirror/lang-javascript";
import { Preview } from "./Preview";

const getLanguage = function(name:string) {
  if(name.endsWith(".md")) {
    return [markdown()];
  } else if(name.endsWith(".js")) {
    return [javascript()];
  } else {
    return [];
  }
}

export function Editor() {
  const file = useAppSelector((state) => state.files.items.find((f) => f.id === state.files.activeId));
  const dispatch = useAppDispatch();
  if(!file) return null;

  const isMarkdown = file.name.endsWith(".md");

  return (
    <div className="editor-wrap">
      <CodeMirror
        value={file.content}
        onChange={(value) => dispatch(updateContent({id: file.id, content: value}))}
        extensions={getLanguage(file.name)}
        height="100%"
        theme={"dark"}
        key={file.id}
      />
      {isMarkdown && <Preview content={file.content} />}
    </div>
  );
}
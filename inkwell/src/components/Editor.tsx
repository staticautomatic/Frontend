import { updateContent } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function Editor() {
  const file = useAppSelector((state) => state.files.items.find((f) => f.id === state.files.activeId));
  const dispatch = useAppDispatch();
  if(!file) return null;

  return (
    <textarea
      className="editor"
      value={file.content}
      onChange={(e) => dispatch(updateContent({id: file.id, content: e.target.value}))}
    />
  );
}
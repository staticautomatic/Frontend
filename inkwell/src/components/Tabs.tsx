import { useAppSelector } from "../store/hooks"

export function Tabs() {
    const openIds = useAppSelector((state) => state.tabs.openIds);
    const files = useAppSelector((state) => state.files.items);
    const activeId = useAppSelector((state) => state.files.activeId);

    return (
        <div className="tabs">
            {openIds.map((id) => {
                const file = files.find((f) => f.id === id);
                if(!file) return null;
                return <div className={file.id === activeId ? "tab active" : "tab"} key={id}>{file.name}</div>;
            })}
        </div>
    )
}
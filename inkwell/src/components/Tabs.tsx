import { setActiveId } from "../store/filesSlices";
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { closeTab } from "../store/tabsSlice";

export function Tabs() {
    const openIds = useAppSelector((state) => state.tabs.openIds);
    const files = useAppSelector((state) => state.files.items);
    const activeId = useAppSelector((state) => state.files.activeId);
    const dispatch = useAppDispatch();

    const handleClose = function (id:string) {
        if(id === activeId) {
            const index = openIds.indexOf(id);
            const right = openIds[index + 1];
            const left = openIds[index - 1];
            const neighbor = right ?? left;
            if(neighbor) {
                dispatch(setActiveId(neighbor));
            }
        }
        dispatch(closeTab(id));
    }

    return (
        <div className="tabs">
            {openIds.map((id) => {
                const file = files.find((f) => f.id === id);
                if(!file) return null;
                return <div className={file.id === activeId ? "tab active" : "tab"} key={id} onClick={() => dispatch(setActiveId(id))}>
                            {file.name}
                            {openIds.length > 1 && <button onClick={(e) => {
                                e.stopPropagation();
                                handleClose(id); }}>x</button>}
                       </div>;
            })}
        </div>
    )
    
}
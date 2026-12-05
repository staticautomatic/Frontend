import { createContext, useState, useContext, type ReactNode, useEffect } from "react";

type FocusValue = {
    focus: boolean;
    toggle: () => void;
}

const FocusContext = createContext<FocusValue | null>(null);

export function FocusProvider({children}: {children: ReactNode}) {
    const [focus, setFocus] = useState(false);
    const toggle = () => setFocus((f) => !f);
    
    useEffect(() => {
        const onKey = (e:KeyboardEvent) => {
            if((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "f") {
                e.preventDefault();
                setFocus((f) => !f);
            }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <FocusContext.Provider value={{focus, toggle}}>
            {children}
        </FocusContext.Provider>
    );
}

export function useFocus() {
    const ctx = useContext(FocusContext);
    if(!ctx) throw new Error("useFocus must be used inside FocusProvider");
    return ctx;
}
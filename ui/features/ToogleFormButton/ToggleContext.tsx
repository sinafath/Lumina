"use client";

import type SetState from "@/ui/lib/type";
import { createContext, useContext, useState, type ReactNode } from "react";

type ToggleContextValue = {
    isOpen: boolean;
    setIsOpen: SetState<boolean>;
};

const ToggleContext = createContext<ToggleContextValue | undefined>(undefined);

function ToggleProvider({
    children,
    initialValue,
}: {
    children: ReactNode;
    initialValue?: boolean;
}) {
    const [isOpen, setIsOpen] = useState(initialValue ?? false);

    return (
        <ToggleContext.Provider value={{ isOpen, setIsOpen }}>
            {children}
        </ToggleContext.Provider>
    );
}

function useToggle() {
    const context = useContext(ToggleContext);
    if (!context) {
        throw new Error("useToggle must be used within a ToggleProvider");
    }

    return context;
}

function useOptionalToggle() {
    return useContext(ToggleContext);
}

export { useOptionalToggle, useToggle };
export default ToggleProvider;

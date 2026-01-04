import React, { createContext, useContext, useState } from "react";
const ModalContext = createContext(null);
export function ModalProvider({ children, }) {
    const [stack, setStack] = useState([]);
    function open(content) {
        const id = crypto.randomUUID();
        setStack((s) => [...s, { id, content }]);
        return id;
    }
    function close(id) {
        setStack((s) => s.filter((m) => m.id !== id));
    }
    function closeTop() {
        setStack((s) => s.slice(0, -1));
    }
    return (React.createElement(ModalContext.Provider, { value: { stack, open, close, closeTop } }, children));
}
export function useModal() {
    const ctx = useContext(ModalContext);
    if (!ctx) {
        throw new Error("useModal must be used inside ModalProvider");
    }
    return ctx;
}

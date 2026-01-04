import React from "react";
import { createPortal } from "react-dom";
import { useModal } from "../context/ModalContext";
export function ModalRoot() {
    const { stack } = useModal();
    const root = document.getElementById("modal-root");
    if (!root)
        return null;
    return createPortal(React.createElement(React.Fragment, null, stack.map((m) => (React.createElement(React.Fragment, { key: m.id }, m.content)))), root);
}

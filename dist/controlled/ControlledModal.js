import { createPortal } from "react-dom";
export function ControlledModal({ open, children, }) {
    const root = document.getElementById("modal-root");
    if (!open || !root)
        return null;
    return createPortal(children, root);
}

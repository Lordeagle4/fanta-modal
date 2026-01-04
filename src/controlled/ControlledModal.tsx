import React, { ReactNode } from "react";
import { createPortal } from "react-dom";

export function ControlledModal({
    open,
    children,
}: {
    readonly open: boolean;
    readonly children: ReactNode;
}): ReactNode {
    const root = document.getElementById("modal-root");
    if (!open || !root) return null;

    return createPortal(children, root);
}

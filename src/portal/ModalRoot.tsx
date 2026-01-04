import React from "react";
import { createPortal } from "react-dom";
import { useModal } from "../context/ModalContext";

export function ModalRoot(): React.ReactPortal | null {
    const { stack } = useModal();
    const root = document.getElementById("modal-root");

    if (!root) return null;

    return createPortal(
        <>
            {stack.map((m) => (
                <React.Fragment key={m.id}>
                    {m.content}
                </React.Fragment>
            ))}
        </>,
        root
    );
}
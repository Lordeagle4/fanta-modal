import React, { ReactNode } from "react";

export function ModalOverlay({
    children,
    onClick,
}: {
    readonly children: ReactNode;
    readonly onClick?: () => void;
}) {
    return (
        <div data-modal-overlay onClick={onClick}>
            {children}
        </div>
    );
}
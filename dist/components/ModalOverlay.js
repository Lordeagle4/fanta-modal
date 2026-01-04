import React from "react";
export function ModalOverlay({ children, onClick, }) {
    return (React.createElement("div", { "data-modal-overlay": true, onClick: onClick }, children));
}

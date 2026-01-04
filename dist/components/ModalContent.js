import React from "react";
export function ModalContent({ children, labelledBy, describedBy, label, ...rest }) {
    return (React.createElement("div", { role: "dialog", "aria-modal": "true", "aria-labelledby": labelledBy, "aria-describedby": describedBy, "aria-label": label, ...rest }, children));
}

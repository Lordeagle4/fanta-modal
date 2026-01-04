import { useEffect } from "react";
import { useModal } from "../context/ModalContext";

export function InertEffect(): null {
    const { stack } = useModal();

    useEffect(() => {
        const appRoot = document.getElementById("root");
        if (!appRoot) return;

        if (stack.length > 0) {
            appRoot.setAttribute("inert", "");
        } else {
            appRoot.removeAttribute("inert");
        }

        return () => {
            appRoot.removeAttribute("inert");
        };
    }, [stack.length]);

    return null;
}

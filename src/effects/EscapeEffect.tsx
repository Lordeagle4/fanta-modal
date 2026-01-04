import { useEffect } from "react";
import { useModal } from "../context/ModalContext";

export function EscapeEffect(): null {
    const { stack, closeTop } = useModal();

    useEffect(() => {
        if (stack.length === 0) return;

        function onKey(e: KeyboardEvent): void {
            if (e.key === "Escape") {
                closeTop();
            }
        }

        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [stack.length, closeTop]);

    return null;
}

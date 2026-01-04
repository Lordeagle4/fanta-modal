import { useEffect } from "react";
import { useModal } from "../context/ModalContext";
export function ScrollLockEffect() {
    const { stack } = useModal();
    useEffect(() => {
        if (stack.length === 0)
            return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = original;
        };
    }, [stack.length]);
    return null;
}

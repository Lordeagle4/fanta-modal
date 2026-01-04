import { useEffect, useRef, RefObject } from "react";

export function useFocusTrap(
    active: boolean
): RefObject<HTMLElement | null> {
    const ref = useRef<HTMLElement>(null);
    const previousFocus = useRef<Element | null>(null);

    useEffect(() => {
        if (!active || !ref.current) return;

        previousFocus.current = document.activeElement;

        const focusables = ref.current.querySelectorAll<HTMLElement>(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );

        focusables[0]?.focus();

        function onKey(e: KeyboardEvent): void {
            if (e.key !== "Tab") return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (!first || !last) return;

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }

        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            (previousFocus.current as HTMLElement | null)?.focus();
        };
    }, [active]);

    return ref;
}

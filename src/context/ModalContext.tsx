import React, {
    createContext,
    useContext,
    useState,
    ReactNode
} from "react";

export type ModalInstance = {
    readonly id: string;
    readonly content: ReactNode;
};

export type ModalContextValue = {
    readonly stack: ModalInstance[];
    open(content: ReactNode): string;
    close(id: string): void;
    closeTop(): void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({
    children,
}: {
    readonly children: ReactNode;
}) {
    const [stack, setStack] = useState<ModalInstance[]>([]);

    function open(content: ReactNode): string {
        const id = crypto.randomUUID();
        setStack((s) => [...s, { id, content }]);
        return id;
    }

    function close(id: string): void {
        setStack((s) => s.filter((m) => m.id !== id));
    }

    function closeTop(): void {
        setStack((s) => s.slice(0, -1));
    }

    return (
        <ModalContext.Provider
            value={{ stack, open, close, closeTop }}
        >
            {children}
        </ModalContext.Provider>
    );
}

export function useModal(): ModalContextValue {
    const ctx = useContext(ModalContext);
    if (!ctx) {
        throw new Error("useModal must be used inside ModalProvider");
    }
    return ctx;
}
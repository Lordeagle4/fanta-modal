import React, { ReactNode } from "react";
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
export declare function ModalProvider({ children, }: {
    readonly children: ReactNode;
}): React.JSX.Element;
export declare function useModal(): ModalContextValue;

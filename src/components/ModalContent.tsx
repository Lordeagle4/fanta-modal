import React, { ReactNode, HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
    readonly children: ReactNode;
    readonly labelledBy?: string;
    readonly describedBy?: string;
    readonly label?: string;
};

export function ModalContent({
    children,
    labelledBy,
    describedBy,
    label,
    ...rest
}: Props) {
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            aria-label={label}
            {...rest}
        >
            {children}
        </div>
    );
}
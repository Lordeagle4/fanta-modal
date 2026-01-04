import React, { ReactNode, HTMLAttributes } from "react";
type Props = HTMLAttributes<HTMLDivElement> & {
    readonly children: ReactNode;
    readonly labelledBy?: string;
    readonly describedBy?: string;
    readonly label?: string;
};
export declare function ModalContent({ children, labelledBy, describedBy, label, ...rest }: Props): React.JSX.Element;
export {};

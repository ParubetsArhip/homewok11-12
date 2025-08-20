import React, { type ReactNode } from "react";
import { cn } from "../../../helpers/cn";


type FlexLayoutProps = {
    children: ReactNode;
    className?: string;
};


export const FlexLayout: React.FC<FlexLayoutProps> = ({ children, className }) => (
    <div className={cn("min-h-screen w-full flex items-center justify-center bg-gray-50 p-4", className)}>
        <div className="w-full max-w-md">{children}</div>
    </div>
);

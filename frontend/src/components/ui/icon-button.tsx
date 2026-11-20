
import { cn } from "@/lib/utils";
import { MouseEventHandler } from "react";


interface IconButtonProps {
    icon: React.ReactNode;
    onClick: MouseEventHandler<HTMLButtonElement> | undefined;
    className?: string;
}

const IconButton = ({ icon, onClick, className }: IconButtonProps) => {
    return (
        <button type="button" className={cn("rounded-full flex items-center justify-center bg-white border shadow-md p-2 hover:scale-110 transition", className)} onClick={onClick}>
            {icon}
        </button>
    )
}

export default IconButton 
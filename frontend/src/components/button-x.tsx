import { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface buttonprops
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    disabled?: boolean;
}



const ButtonX = forwardRef<HTMLButtonElement, buttonprops>(({
    disabled,
    className,
    children,
    type = "button",
    ...props
}, ref) => {
    return (
        <button
            ref={ref}
            disabled={disabled}
            {...props}
            className={cn(
                "rounded-full w-auto bg-black text-white px-6 py-3 disabled:cursor-not-allowed disabled:opacity-50 font-semibold hover:opacity-75 transition",
                className
            )}
        >
            {children}
        </button>
    )
})

ButtonX.displayName = "ButtonX"

export default ButtonX
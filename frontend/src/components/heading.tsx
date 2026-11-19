"use client"
import { cn } from "@/lib/utils";

interface HeadingProps {
    Title: string;
    Text: string;
    className?: string;
}

const Heading = ({ Title, Text, className, ...props }: HeadingProps) => {
    return (
        <div
            className={cn(
                "",
                className
            )}
            {...props}
        >
            <h2 className="text-3xl font-bold tracking-tight">{Title}</h2>
            <p className="text-sm text-muted-foreground">{Text}</p>
        </div>
    )
}

export default Heading;
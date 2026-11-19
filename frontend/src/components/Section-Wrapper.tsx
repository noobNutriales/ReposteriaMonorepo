"use client"

import Heading from "./heading"

interface SectionWrapperProps {
    children: React.ReactNode;
    title: string;
    subtitle: string;
}

export const SectionWrapper = ({ children, title, subtitle, }: SectionWrapperProps) => {
    return (
        <div className="flex flex-col h-full  mx-auto px-4 sm:px-6 lg:px-8">
            <Heading Title={title} Text={subtitle} />
            <div>
                {children}
            </div>
        </div>
    )
}
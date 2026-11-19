"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Header } from "./header";
import { Social } from "./social";
import { BackButton } from "./back-button";

interface CardWrapperProps {
    children: React.ReactNode;
    headerLabel: string;
    backButtonLabel: string;
    backButtonHref: string;
    showSocial?: boolean;
}

export const CardWrapper = ({
    children,
    headerLabel,
    backButtonLabel,
    backButtonHref,
    showSocial,
}: CardWrapperProps) => {
    return (
        <Card className="w-full max-w-[92vw] sm:max-w-md mx-auto shadow-md">
            {/* Encabezado */}
            <CardHeader className="flex flex-col items-center justify-center text-center px-4 sm:px-6">
                <Header label={headerLabel} />
            </CardHeader>

            {/* Body formulario ("children") */}
            <CardContent className="w-full px-4 sm:px-6">
                {children}
            </CardContent>

            {/* Social login (GitHub / Google) */}
            {showSocial && (
                <CardFooter className="w-full flex justify-center px-4 sm:px-6">
                    <div className="w-full max-w-xs flex justify-center">
                        <Social />
                    </div>
                </CardFooter>
            )}

            {/* Footer backbutton */}
            <CardFooter className="w-full flex justify-center px-4 sm:px-6">
                <BackButton href={backButtonHref} label={backButtonLabel} />
            </CardFooter>
        </Card>
    );
};
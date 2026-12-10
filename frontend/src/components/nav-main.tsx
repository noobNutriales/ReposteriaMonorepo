"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavMainProps {
    className?: string;
}

export function NavMain({ className }: NavMainProps) {
    const pathname = usePathname();

    // RUTAS DEL NAV
    const routes = [
        {
            href: "/",
            label: "Inicio",
            active: pathname === "/",
        },
    ];

    return (
        <nav
            className={cn(
                " mr-5   hidden md:flex items-center space-x-4 lg:space-x-6",
                className
            )}
        >
            {routes.map((route) => (
                <Link
                    key={route.href}
                    href={route.href}
                    className={cn(
                        "text-sm font-medium transition-colors hover:text-black",
                        route.active
                            ? "text-black font-semibold"
                            : "text-neutral-500"
                    )}
                >
                    {route.label}
                </Link>
            ))}
        </nav>
    );
}
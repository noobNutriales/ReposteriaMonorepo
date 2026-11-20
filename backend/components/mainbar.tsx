"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function MainBar({ className, ...props }: React.HTMLAttributes<HTMLElement>) {

    const pathname = usePathname();

    // RUTAS DE NAVEGACION
    const routes = [
        {
            href: `/dashboard/sizes`,
            label: "Tamaños",
            active: pathname === `/dashboard/sizes`,
        },

        {
            href: `/dashboard/products`,
            label: "Productos",
            active: pathname === `/dashboard/products`,
        },

        {
            href: `/dashboard/categories`,
            label: "Categorias",
            active: pathname === `/dashboard/categories`,
        },

        {
            href: `/dashboard/billboards`,
            label: "Billboards",
            active: pathname === `/dashboard/billboards`,
        },

        {
            href: `/dashboard/sections`,
            label: "Secciones",
            active: pathname === `/dashboard/sections`,
        },

        {
            href: `/dashboard/orders`,
            label: "Pedidos",
            active: pathname === `/dashboard/orders`,
        },


    ]


    return (
        <nav
            className={cn("flex flex-col items-start ml-6 space-y-4 lg:space-y-6", className)} {...props}
        >
            {routes.map((route) => (
                <Link
                    key={route.href}
                    href={route.href}
                    className={cn(
                        "text-sm font-medium transition-colors hover:text-primary",
                        route.active ? "text-foreground font-semibold" : "text-muted-foreground"
                    )}
                >
                    {route.label}
                </Link>
            ))}
        </nav>
    )
}
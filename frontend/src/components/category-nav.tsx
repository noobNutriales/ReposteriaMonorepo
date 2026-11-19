"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Category } from "@/types";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CategoryNavProps {
    data: Category[];
}

export function CategoryNav({ data }: CategoryNavProps) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const categoryRoutes = data.map((route) => ({
        href: `/categories/${route.id}`,
        label: route.name,
        active: pathname === `/categories/${route.id}`,
    }));

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
                render={
                    <Button variant="outline" size="sm" className="gap-2 px-2.5 sm:px-3">
                        <LayoutGrid className="size-4" />
                        <span className="hidden sm:inline">Categorías</span>
                    </Button>
                }
            />

            <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b px-6 py-4 text-left">
                    <SheetTitle>Explorar Tienda</SheetTitle>
                </SheetHeader>

                <ScrollArea className="h-[calc(100vh-5rem)] px-4 py-4">
                    {/* Links principales (visibles dentro del Sheet solo en móvil) */}
                    <div className="md:hidden pb-4 mb-4 border-b space-y-1">
                        <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Menú
                        </p>
                        {[
                            { href: "/", label: "Inicio" },
                            { href: "/products", label: "Productos" },
                            { href: "/nosotros", label: "Nosotros" },
                            { href: "/history", label: "Historial" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    pathname === item.href
                                        ? "bg-neutral-100 text-black font-semibold"
                                        : "text-neutral-600 hover:bg-neutral-50 hover:text-black"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Categorías dinámicas de la BD */}
                    <nav className="flex flex-col space-y-1">
                        <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Categorías
                        </p>
                        {categoryRoutes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    "flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                                    route.active
                                        ? "bg-neutral-100 text-black font-semibold"
                                        : "text-neutral-600 hover:bg-neutral-50 hover:text-black"
                                )}
                            >
                                <span>{route.label}</span>
                                <ChevronRight className="size-4 text-muted-foreground" />
                            </Link>
                        ))}
                    </nav>
                </ScrollArea>
            </SheetContent>
        </Sheet>
    );
}
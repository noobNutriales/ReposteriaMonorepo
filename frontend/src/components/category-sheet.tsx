"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Category } from "@/types";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CategorySheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data: Category[];
}

export default function CategorySheet({
    open,
    onOpenChange,
    data,
}: CategorySheetProps) {
    const pathname = usePathname();

    const categoryRoutes = data.map((route) => ({
        href: `/categories/${route.id}`,
        label: route.name,
        active: pathname === `/categories/${route.id}`,
    }));

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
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
                                onClick={() => onOpenChange(false)}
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
                                onClick={() => onOpenChange(false)}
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
// src/components/nav-bar.tsx

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { NavMain } from "./nav-main";
import { CategoryNav } from "./category-nav";
import NavbarActions from "./nav-actions";
import getCategories from "@/actions/get-categories";

export default async function Navbar() {
    const categories = await getCategories();

    return (
        <header className="border-b bg-white sticky top-0 z-40">
            <Container>
                <div className="px-3 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-2">
                    {/* Izquierda: Logo + Categorías + Links */}
                    <div className="flex items-center gap-2 lg:gap-4 min-w-0">
                        <Link href="/" className="flex items-center shrink-0">
                            <p className="font-bold text-lg sm:text-xl tracking-tight">
                                REPOSTERÍA
                            </p>
                        </Link>

                        <CategoryNav data={categories} />

                        <NavMain />
                    </div>

                    {/* Derecha: Carrito y sesión */}
                    <NavbarActions />
                </div>
            </Container>
        </header>
    );
}
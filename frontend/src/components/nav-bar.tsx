// src/components/nav-bar.tsx

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { NavMain } from "./nav-main";
import { CategoryNav } from "./category-nav";
import NavbarActions from "./nav-actions";
import getCategories from "@/actions/get-categories";
import { Croissant } from "lucide-react";

export default async function Navbar() {
    const categories = await getCategories();

    return (
        <header className="border-b bg-[#F6F2EA] sticky top-0 z-40">
            <Container>
                <div className="px-3 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-2">
                    {/* Izquierda: Logo + Categorías + Links */}
                    <div className="flex items-center gap-2 lg:gap-4 min-w-0 ">
                        <Link href="/" className="flex items-center shrink-0 transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-100">
                           <div className="w-10 h-10 rounded-full bg-amber-950 text-lime-50 flex items-center justify-center ">
                            <Croissant className="w-5 h-5 text-orange-400"/>
                           </div>
                        </Link>
                        <div>
                        <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-amber-900 block leading-none">Éclair &amp; Migas</span>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-orange-600 font-semibold block mt-0.5">Atelier Sucré</span>
                        </div>
                        <NavMain />
                    </div>

                    <div className="flex items-center gap-2">
                         {/* Derecha: Carrito y sesión */}
                    <NavbarActions />
                    <CategoryNav data={categories} />
                    </div>
                </div>
                 
            </Container>
        </header>
    );
}
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { NavMain } from "./nav-main";
import { CategoryNav } from "./category-nav";
import NavbarActions from "./nav-actions";
import getCategories from "@/actions/get-categories";
import { getMyaddresses } from "@/actions/get-my-addresses"; "@/actions/get-my-addresses";
import { Croissant } from "lucide-react";
import { CategoryCarusel } from "./category-carusel";

export default async function Navbar() {
  const [categories, addresses] = await Promise.all([
  getCategories(),
  getMyaddresses(),
]);

  return (
    <header className="border-b bg-[#F6F2EA] sticky top-0 z-40">
      <Container>
        <div className="px-3 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-2">
          {/* Izquierda: Logo + Links */}
          <div className="flex items-center gap-2 lg:gap-4 min-w-0">
            <Link
              href="/"
              className="flex items-center shrink-0 transition duration-300 ease-in-out hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-full bg-amber-950 text-lime-50 flex items-center justify-center">
                <Croissant className="w-5 h-5 text-orange-400" />
              </div>
            </Link>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-amber-900 block leading-none">
                Éclair &amp; Migas
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-orange-600 font-semibold block mt-0.5">
                Atelier Sucré
              </span>
            </div>
            <NavMain />
          </div>

          {/* Derecha: Carrito y sesión */}
          <div className="flex items-center gap-2">
            <NavbarActions />
            <CategoryNav address={addresses} />
          </div>
        </div>
      </Container>

      {/* Carrusel de categorías */}
      <div className="border-t border-amber-900/10 bg-[#FAF7F2]">
        <Container>
          <div className="px-9 sm:px-10 py-1.5">
            <CategoryCarusel data={categories} />
          </div>
        </Container>
      </div>
    </header>
  );
}
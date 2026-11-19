import { getMyaddresses } from "@/actions/get-my-addresses";
import { UserAddress } from "@/types";
import CartClient from "./components/cart-client";
import { Suspense } from "react";
export default async function CartPage() {
    const addresses: UserAddress[] = await getMyaddresses();

    return (
        <Suspense
            fallback={
                <div className="px-4 py-16 text-sm text-neutral-500">
                    Cargando carrito...
                </div>
            }
        >
            <CartClient addresses={addresses} />
        </Suspense>
    )
}
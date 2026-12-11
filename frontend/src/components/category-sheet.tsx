"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ShoppingBag } from "lucide-react";
import useCart from "@/hooks/use-card";
import { UserAddress } from "@/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import Currency from "@/components/ui/currency";
import Summary from "@/app/(routes)/cart/components/sumary";

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addresses: UserAddress[];
}

export default function CartSheet({
  open,
  onOpenChange,
  addresses,
}: CartSheetProps) {
  const [mounted, setMounted] = useState(false);
  const cart = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-[#FAF7F2] p-0 flex flex-col h-full"
      >
        <SheetHeader className="border-b border-amber-900/10 px-5 py-4 text-left bg-[#F6F2EA]">
          <SheetTitle className="font-serif text-xl text-amber-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C66E4E]" />
            Tu Pedido ({cart.items.length})
          </SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-serif text-lg text-amber-900">
              Tu carrito está vacío
            </p>
            <p className="text-xs text-amber-800/70 mt-1">
              Agrega tus piezas favoritas de la vitrina para comenzar tu pedido.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
            {/* Lista compacta de productos */}
            <ul className="space-y-3">
              {cart.items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="relative flex gap-3 p-3 rounded-2xl bg-[#FCFAF7] border border-[#E8E0D5]"
                >
                  <div className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-[#F3ECE0]">
                    <Image
                      fill
                      src={item.images[0]?.url || "/placeholder.png"}
                      alt={item.name}
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 pr-6 space-y-1.5">
                    <p className="font-serif text-sm font-semibold text-amber-900 truncate">
                      {item.name}
                    </p>
                    {item.size?.name && (
                      <p className="text-xs text-amber-700">{item.size.name}</p>
                    )}
                    <Currency value={item.price} />

                    <textarea
                      rows={2}
                      placeholder="Notas o exclusiones (ej. sin nueces)..."
                      value={item.exclusions || ""}
                      onChange={(e) =>
                        cart.updateExclusions(item.cartItemId, e.target.value)
                      }
                      className="w-full text-xs rounded-lg border border-[#E8E0D5] bg-[#FAF7F2] px-2.5 py-1.5 text-[#2C2723] placeholder:text-[#9A8A7C] resize-none focus:outline-none focus:border-[#C66E4E]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => cart.removeItem(item.cartItemId)}
                    aria-label="Eliminar producto"
                    className="absolute top-2.5 right-2.5 p-1 rounded-full text-amber-900/60 hover:text-amber-900 hover:bg-amber-900/10 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Tu componente Summary reutilizado */}
            <Summary addresses={addresses} />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
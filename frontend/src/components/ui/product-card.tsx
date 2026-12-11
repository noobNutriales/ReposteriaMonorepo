"use client";

import { Product } from "@/types";
import Image from "next/image";
import IconButtons from "@/components/ui/icon-button";
import { Expand, Plus } from "lucide-react";
import Currency from "./currency";
import { useRouter } from "next/navigation";
import usePreviewModal from "@/hooks/use-prewiew-modal";
import useCart from "@/hooks/use-card";

interface ProductCardProps {
  data: Product;
}

const ProductCard = ({ data }: ProductCardProps) => {
  const router = useRouter();
  const previewModal = usePreviewModal();
  const cart = useCart();

  const handleClick = () => {
    router.push(`/product/${data?.id}`);
  };

  const onPreview = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    previewModal.onOpen(data);
  };

  const addToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    cart.addItem(data);
  };

  return (
    <article
      onClick={handleClick}
      className="group cursor-pointer bg-[#FCFAF7] hover:bg-[#F6F2EA] border border-[#E8E0D5] hover:border-[#C66E4E]/50 rounded-3xl overflow-hidden transition-all duration-300 shadow-[0_2px_10px_rgba(44,39,35,0.04)] hover:shadow-[0_8px_22px_rgba(44,39,35,0.08)] flex flex-col justify-between min-w-0"
    >
      <div>
        {/* Imagen */}
        <div className="aspect-square bg-[#F3ECE0] relative overflow-hidden w-full">
          <Image
            src={data.images?.[0]?.url || "/placeholder.png"}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            alt={data.name || "Imagen del producto"}
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Vista rápida en escritorio */}
          <div className="hidden sm:block opacity-0 group-hover:opacity-100 absolute transition-opacity duration-200 top-3 right-3 z-10">
            <IconButtons
              className="border-[#E8E0D5] bg-[#FCFAF7]/95 text-[#2C2723] hover:bg-[#FAF7F2]"
              onClick={onPreview}
              icon={<Expand size={16} />}
            />
          </div>
        </div>

        {/* Metadatos y título */}
        <div className="p-3.5 sm:p-5 pb-2 min-w-0">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9A8A7C] truncate">
              {data.category?.name || "REPOSTERÍA"}
            </span>
            <div className="font-serif font-semibold text-sm sm:text-base text-[#241914] shrink-0">
              <Currency value={data.price} />
            </div>
          </div>

          <h3 className="font-serif text-base sm:text-xl leading-snug text-[#241914] truncate group-hover:text-[#C66E4E] transition-colors">
            {data.name}
          </h3>
        </div>
      </div>

      {/* Acción principal */}
      <div className="px-3.5 sm:px-5 pb-3.5 sm:pb-5 pt-2">
        <button
          type="button"
          onClick={addToCart}
          className="w-full py-2.5 px-3 rounded-full bg-[#EFE7DA] hover:bg-[#E5DAC8] text-[#241914] text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-[#C66E4E]" />
          <span>Agregar al pedido</span>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
"use client";

import { Category } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CategoryCardProps {
  data: Category;
}

const CategoryCard = ({ data }: CategoryCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/categories/${data?.id}`);
  };

  const imageUrl = data.billboard?.imageUrl || "/placeholder.png";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Ver categoría ${data.name}`}
      className="group w-full min-w-0 flex items-center gap-2 text-left cursor-pointer bg-[#FCFAF7] hover:bg-[#F6F2EA] border border-[#E8E0D5] hover:border-[#C66E4E]/60 rounded-full p-1 pr-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66E4E]"
    >
      {/* Miniatura compacta */}
      <div className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full bg-[#F3ECE0] relative overflow-hidden">
        <Image
          src={imageUrl}
          fill
          sizes="40px"
          alt={data.name || "Imagen de la categoría"}
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Nombre corto */}
      <span className="font-serif text-xs sm:text-[13px] font-medium truncate text-[#2C2723] group-hover:text-[#C66E4E] transition-colors">
        {data.name}
      </span>
    </button>
  );
};

export default CategoryCard;
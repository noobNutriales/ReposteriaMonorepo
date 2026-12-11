"use client";

import { Product } from "@/types";
import NoResult from "@/components/no-result";
import ProductCard from "@/components/ui/product-card";

interface ProductListProps {
    title: string;
    items: Product[];
}

const ProducList = ({ title, items }: ProductListProps) => {
    return (
        <section className="space-y-6">
            <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
                    Vitrina de Autor
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#241914] mt-1">
                    {title}
                </h2>
            </div>

            {items.length === 0 ? (
                <div className="bg-[#FCFAF7] border border-[#E8E0D5] rounded-3xl p-8 text-center">
                    <NoResult />
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                    {items.map((item) => (
                        <ProductCard key={item.id} data={item} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default ProducList;
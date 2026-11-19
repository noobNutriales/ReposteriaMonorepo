"use client"

import { Product } from "@/types";
import NoResult from "@/components/no-result";
import ProductCard from "@/components/ui/product-card";


interface ProductListProps {
    title: string;
    items: Product[];
}

const ProducList = ({ title, items }: ProductListProps) => {
    return (
        <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            {items.length === 0 && <NoResult />}

            <div className="mt-6 lg:col-span-4 lg:mt-0">
                {items.length === 0 && <NoResult />}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
                    {items.map((item) => (
                        <ProductCard key={item.id} data={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProducList;
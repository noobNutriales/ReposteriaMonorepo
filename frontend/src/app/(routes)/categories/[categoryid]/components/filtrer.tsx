"use client"

import { Size } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/buttonF";
import { cn } from "@/lib/utils";
import qs from "query-string";

interface FilterProps {
    valuekey: string;
    name: string;
    data: (Size)[];
}

const Filter = ({
    valuekey,
    name,
    data
}: FilterProps) => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const selectedValue = searchParams.get(valuekey);

    const onClick = (id: string) => {
        const current = qs.parse(searchParams.toString());

        const query = {
            ...current,
            [valuekey]: id
        };

        // Si el filtro ya está seleccionado, lo eliminamos
        if (current[valuekey] === id) {
            delete query[valuekey];
        }

        // Construimos la URL usando solo el pathname (sin query params previos)
        const url = qs.stringifyUrl({
            url: window.location.pathname,
            query,
        }, { skipNull: true, skipEmptyString: true });

        router.push(url);
    };

    return (
        <div className="mb-8 ml-4 mr-4">
            <h3 className="text-lg font-semibold">
                {name}
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
                {data.map((filter) => (
                    <div key={filter.id} className="flex items-center">
                        <Button
                            onClick={() => onClick(filter.id)}
                            className={cn(
                                'rounded-md border border-gray-300 text-gray-800 bg-white p-2 text-sm',
                                selectedValue === filter.id && 'bg-black text-white'
                            )}
                        >
                            {filter.name}
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Filter;
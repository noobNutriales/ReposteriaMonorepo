"use client";

import { Size } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/buttonF";
import { cn } from "@/lib/utils";
import qs from "query-string";

interface FilterProps {
    valuekey: string;
    name: string;
    data: Size[];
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

        if (current[valuekey] === id) {
            delete query[valuekey];
        }

        const url = qs.stringifyUrl({
            url: window.location.pathname,
            query,
        }, { skipNull: true, skipEmptyString: true });

        router.push(url);
    };

    return (
        <div className="mb-6 px-4 lg:px-0">
            <h3 className="font-serif text-lg font-semibold text-[#241914] pb-2.5 border-b border-[#E8E0D5]">
                {name}
            </h3>
            <div className="flex flex-wrap gap-2 mt-3.5">
                {data.map((filter) => {
                    const isSelected = selectedValue === filter.id;
                    return (
                        <Button
                            key={filter.id}
                            onClick={() => onClick(filter.id)}
                            className={cn(
                                "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                                isSelected
                                    ? "bg-[#241914] text-[#FAF7F2] border-[#241914]"
                                    : "bg-[#EFE7DA] text-[#2C2723] border-[#E8E0D5] hover:bg-[#E5DAC8] hover:border-[#C66E4E]/50"
                            )}
                        >
                            {filter.name}
                        </Button>
                    );
                })}
            </div>
        </div>
    );
};

export default Filter;
"use client";

import { Size } from "@/types";
import Button from "@/components/ui/buttonF";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import dynamic from "next/dynamic";

const MobileFilterDialog = dynamic(() => import("./mobile-filter-dialog"), {
    ssr: false,
    loading: () => null,
});

interface MobilFilterProps {
    sizes: Size[];
}

const MobilFilter = ({
    sizes,
}: MobilFilterProps) => {
    const [open, setOpen] = useState(false);

    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);

    return (
        <>
            <Button
                onClick={onOpen}
                className="flex items-center gap-x-2 lg:hidden rounded-full bg-[#EFE7DA] hover:bg-[#E5DAC8] text-[#241914] border border-[#E8E0D5] px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
                <SlidersHorizontal size={15} className="text-[#C66E4E]" />
                <span>Filtros</span>
            </Button>

            {open && (
                <MobileFilterDialog
                    open={open}
                    onClose={onClose}
                    sizes={sizes}
                />
            )}
        </>
    );
};

export default MobilFilter;
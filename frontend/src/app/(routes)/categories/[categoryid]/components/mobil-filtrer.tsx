"use client";

import { Size } from "@/types";
import Button from "@/components/ui/buttonF";
import { Plus } from "lucide-react";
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
            <Button onClick={onOpen} className="flex items-center gap-x-2 lg:hidden">
                <Plus size={20} />
                <span className="text-sm font-medium">Filters</span>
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
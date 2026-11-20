"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LayoutGrid } from "lucide-react";

import { Category } from "@/types";
import { Button } from "@/components/ui/button";

const CategorySheet = dynamic(() => import("./category-sheet"), {
    ssr: false,
    loading: () => null,
});

interface CategoryNavProps {
    data: Category[];
}

export function CategoryNav({ data }: CategoryNavProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpen(true)}
                className="gap-2 px-2.5 sm:px-3"
            >
                <LayoutGrid className="size-4" />
                <span className="hidden sm:inline">Categorías</span>
            </Button>

            {open && (
                <CategorySheet
                    open={open}
                    onOpenChange={setOpen}
                    data={data}
                />
            )}
        </>
    );
}
"use client"

import { Size } from "@/types";
import Button from "@/components/ui/buttonF";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import Filter from "./filtrer";
import IconButton from "@/components/ui/icon-button";
import { X } from "lucide-react";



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
            <Button onClick={onOpen} className="flex flex-items-center gap-x-2 lg:hidden">
                <Plus size={20} />
                <span className="text-sm font-medium">Filters</span>
            </Button>

            <Dialog as="div" className="relative z-40 lg:hidden" open={open} onClose={onClose} >

                {/*Pantalla negra detras del dialo */}
                <div className="fixed inset-0 bg-black/30" />

                {/*Contenedor del dialo */}
                <div className="fixed inset-0 z-40 flex">
                    {/*Panel que se desliza */}
                    <DialogPanel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl rounded-l-2xl border-l border-neutral-200">
                        {/*Botón de cerrar */}
                        <div className="flex items-center justify-end px-4 mt-5">
                            <IconButton icon={<X size={17} />} onClick={onClose} className="border-gray-200" />
                        </div>
                        {/*Filtros */}
                        <Filter
                            valuekey="sizeid"
                            name="Sizes"
                            data={sizes}
                        />
                    </DialogPanel>
                </div>
            </Dialog>

        </>
    );
};

export default MobilFilter;
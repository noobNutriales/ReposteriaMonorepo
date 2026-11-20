"use client";

import { Size } from "@/types";
import { Dialog, DialogPanel } from "@headlessui/react";
import { X } from "lucide-react";
import Filter from "./filtrer";
import IconButton from "@/components/ui/icon-button";

interface MobileFilterDialogProps {
    open: boolean;
    onClose: () => void;
    sizes: Size[];
}

const MobileFilterDialog = ({
    open,
    onClose,
    sizes,
}: MobileFilterDialogProps) => {
    return (
        <Dialog as="div" className="relative z-40 lg:hidden" open={open} onClose={onClose}>
            {/* Pantalla negra detrás del diálogo */}
            <div className="fixed inset-0 bg-black/30" />

            {/* Contenedor del diálogo */}
            <div className="fixed inset-0 z-40 flex">
                {/* Panel que se desliza */}
                <DialogPanel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl rounded-l-2xl border-l border-neutral-200">
                    {/* Botón de cerrar */}
                    <div className="flex items-center justify-end px-4 mt-5">
                        <IconButton
                            icon={<X size={17} />}
                            onClick={onClose}
                            className="border-gray-200"
                        />
                    </div>
                    {/* Filtros */}
                    <Filter
                        valuekey="sizeid"
                        name="Sizes"
                        data={sizes}
                    />
                </DialogPanel>
            </div>
        </Dialog>
    );
};

export default MobileFilterDialog;
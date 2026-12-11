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
        <Dialog as="div" className="relative z-50 lg:hidden" open={open} onClose={onClose}>
            {/* Fondo translúcido cálido */}
            <div className="fixed inset-0 bg-[#241914]/35 backdrop-blur-[1px]" />

            {/* Contenedor del diálogo */}
            <div className="fixed inset-0 z-50 flex">
                {/* Panel deslizante */}
                <DialogPanel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-[#FAF7F2] pb-12 shadow-xl rounded-l-3xl border-l border-[#E8E0D5]">
                    {/* Encabezado del panel */}
                    <div className="flex items-center justify-between px-4 py-4 border-b border-[#E8E0D5] bg-[#FCFAF7] mb-4">
                        <span className="font-serif text-base font-semibold text-[#241914]">
                            Filtrar productos
                        </span>
                        <IconButton
                            icon={<X size={16} className="text-[#2C2723]" />}
                            onClick={onClose}
                            className="border-[#E8E0D5] bg-[#FAF7F2] hover:bg-[#EFE7DA]"
                        />
                    </div>

                    {/* Filtros */}
                    <Filter
                        valuekey="sizeid"
                        name="Tamaños"
                        data={sizes}
                    />
                </DialogPanel>
            </div>
        </Dialog>
    );
};

export default MobileFilterDialog;
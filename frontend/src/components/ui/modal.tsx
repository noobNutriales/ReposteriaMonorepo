"use client";

import React from "react";
import { Dialog, Transition, TransitionChild, DialogPanel } from "@headlessui/react";
import IconButton from "./icon-button";
import { X } from "lucide-react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const Modal = ({ open, onClose, children }: ModalProps) => {
    return (
        <Transition show={open} appear as={React.Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                {/* Fondo oscuro (Backdrop) animado */}
                <TransitionChild
                    as={React.Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/50" />
                </TransitionChild>

                {/* Contenedor del Modal */}
                <div className="fixed inset-0 overflow-y-auto ">
                    <div className="flex min-h-full items-center justify-center p-4 text-center rounded-lg">
                        <TransitionChild
                            as={React.Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"

                        >
                            <DialogPanel className="w-full max-w-3xl rounded-lg text-left align-middle shadow-xl transition-all">
                                <div className="relative flex items-center overflow-hidden bg-[#F6F2EA] px-4 pb-8 pt-14 shadow-2xl sm:px-6 sm:pt-8 md:p-6 lg:p-8 rounded-md">
                                    <div className="absolute right-4 top-4">
                                        <IconButton
                                            className="border-amber-300"
                                            onClick={onClose}
                                            icon={<X size={15} className="text-amber-400" />}
                                        />
                                    </div>
                                    {children}
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default Modal;
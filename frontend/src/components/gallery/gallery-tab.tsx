'use client';

import { Image as ImageType } from "@/types";
import { Tab } from "@headlessui/react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface GalleryTabProps {
    image: ImageType;
}

const GalleryTab = ({ image }: GalleryTabProps) => {
    return (
        <Tab className="relative flex aspect-square cursor-pointer items-center justify-center rounded-md bg-white">
            {({ selected }) => (
                <div>
                    <span className="absolute h-full w-full inset-0 rounded-md overflow-hidden">
                        <Image
                            src={image?.url || "/placeholder.png"}
                            fill
                            sizes="(max-width: 640px) 25vw, (max-width: 1024px) 15vw, 10vw"
                            alt="Miniatura de producto"
                            className="object-cover object-center"
                        />
                    </span>
                    <span
                        className={cn(
                            'absolute inset-0 rounded-md ring-2 ring-offset-2 transition pointer-events-none',
                            selected ? 'ring-black' : 'ring-transparent'
                        )}
                    />
                </div>
            )}
        </Tab>
    );
};

export default GalleryTab;
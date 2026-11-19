'use client'

import { Image as ImageType } from "@/types";
import { TabGroup, TabList, TabPanels, TabPanel } from "@headlessui/react";
import GalleryTab from "./gallery-tab";
import Image from "next/image";

interface GalleryProps {
    images: ImageType[];
}

const Gallery = ({ images }: GalleryProps) => {
    return (
        <TabGroup as="div" className="flex flex-col-reverse">
            <div className="mx-auto mt-6 hidden max-w-2xl sm:block lg:max-w-xl w-full">
                <TabList className="grid grid-cols-4 gap-6">
                    {images.map((image) => (
                        <GalleryTab key={image.id} image={image} />
                    ))}
                </TabList>
            </div>

            <TabPanels className="aspect-square w-full">
                {images.map((image, index) => (
                    <TabPanel key={image.id}>
                        <div className="relative aspect-square h-full w-full overflow-hidden rounded-md sm:rounded-lg">
                            <Image
                                src={image.url || "/placeholder.png"}
                                alt={`Vista de producto ${index + 1}`}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </TabPanel>
                ))}
            </TabPanels>
        </TabGroup>
    );
};

export default Gallery;
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Category } from "@/types";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import NoResult from "./no-result";
import CategoryCard from "./ui/card-categories";

interface CategoryCaruselProps {
  data: Category[];
}

export function CategoryCarusel({ data }: CategoryCaruselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 2500, stopOnInteraction: true })
  );

  if (!data || data.length === 0) {
    return <NoResult />;
  }

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent className="-ml-2">
        {data.map((item) => (
          <CarouselItem
            key={item.id}
            className="pl-2 basis-1/2 sm:basis-1/3 md:basis-1/5 lg:basis-1/6"
          >
            <CategoryCard data={item} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-7 h-5 w-5 border-[#E8E0D5] bg-amber-900 text-white hover:bg-[#F6F2EA]" />
      <CarouselNext className="-right-7 h-5 w-5 border-[#E8E0D5] bg-amber-900 text-white hover:bg-[#F6F2EA]" />
    </Carousel>
  );
}
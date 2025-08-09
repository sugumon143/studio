"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ImageIcon } from "lucide-react";

interface ImageCarouselProps {
  imageQueries: string[];
}

export function ImageCarousel({ imageQueries }: ImageCarouselProps) {
  if (!imageQueries || imageQueries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-muted/50 rounded-lg border-2 border-dashed">
        <ImageIcon className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No images found for this game.</p>
      </div>
    );
  }

  return (
    <Carousel
      className="w-full"
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <CarouselContent>
        {imageQueries.map((query, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card className="overflow-hidden group">
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image
                    src={`https://placehold.co/800x450.png`}
                    width={800}
                    height={450}
                    alt={query}
                    data-ai-hint={query}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <p className="absolute bottom-4 left-4 text-white font-bold text-lg p-2 rounded-md">{query}</p>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}

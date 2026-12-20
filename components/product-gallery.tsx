"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ProductGallery({
  images,
  productName,
}: {
  images: string[];
  productName?: string;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const safeImages =
    Array.isArray(images) && images.length > 0
      ? images
      : ["/placeholder.svg?height=800&width=600"];

  return (
    <div className="sm:flex sm:gap-3">
      {/* Vertical thumbnail rail - desktop only */}
      {safeImages.length > 1 && (
        <div className="hidden sm:flex flex-col gap-2 w-20 shrink-0">
          {safeImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              aria-label={`View image ${index + 1}`}
              className={`relative aspect-[3/4] overflow-hidden transition-opacity ${
                activeImage === index
                  ? "ring-1 ring-foreground"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${productName ?? "Product"} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          className="group relative aspect-[3/4] w-full overflow-hidden bg-secondary"
          aria-label="Open full-size image"
        >
          <Image
            src={safeImages[activeImage] || "/placeholder.svg"}
            alt={productName ?? "Product image"}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-background/90 px-2.5 py-1.5 text-[11px] uppercase tracking-label opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" />
            Zoom
          </span>
        </button>

        {/* Horizontal thumbnails - mobile only */}
        {safeImages.length > 1 && (
          <div className="grid grid-cols-3 w-full mt-[1px] sm:hidden">
            {safeImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1}`}
                className={`relative aspect-square ${
                  activeImage === index ? "ring-1 ring-inset ring-foreground" : ""
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${productName ?? "Product"} thumbnail ${index + 1}`}
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogContent className="max-w-3xl w-full border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">
            {productName ?? "Product image"}
          </DialogTitle>
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={safeImages[activeImage] || "/placeholder.svg"}
              alt={productName ?? "Product image"}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

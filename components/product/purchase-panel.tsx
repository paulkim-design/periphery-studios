"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Heart, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const WISHLIST_KEY = "periphery:wishlist";

export default function PurchasePanel({
  product,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    sizes?: string[];
  };
}) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  const hasSizes = Boolean(product.sizes && product.sizes.length > 0);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]"
      ) as string[];
      setIsWishlisted(saved.includes(product.id));
    } catch {
      // ignore malformed storage
    }
  }, [product.id]);

  useEffect(() => {
    const node = anchorRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const toggleWishlist = () => {
    const saved = JSON.parse(
      localStorage.getItem(WISHLIST_KEY) || "[]"
    ) as string[];
    const next = isWishlisted
      ? saved.filter((id) => id !== product.id)
      : [...saved, product.id];
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = async () => {
    if (hasSizes && !selectedSize) {
      setSizeError(true);
      return;
    }

    setIsAdding(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity,
      size: selectedSize ?? undefined,
    });

    toast.success("Added to cart", {
      description: `${quantity} × ${product.name}${
        selectedSize ? ` — Size ${selectedSize}` : ""
      }`,
    });

    setIsAdding(false);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div ref={anchorRef}>
      {hasSizes && (
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs uppercase tracking-label text-muted-foreground">
              Size
            </h3>
            {sizeError && (
              <span className="text-xs text-destructive">
                Please select a size
              </span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.sizes!.map((size) => (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  setSizeError(false);
                }}
                className={cn(
                  "h-11 text-sm border transition-colors",
                  selectedSize === size
                    ? "border-foreground bg-foreground text-background"
                    : "border-input hover:border-foreground"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6 sm:mb-8 flex items-center gap-4">
        <h3 className="text-xs uppercase tracking-label text-muted-foreground">
          Quantity
        </h3>
        <div className="flex items-center border border-input w-fit">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="px-3 py-2 hover:text-oxide"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="px-4 py-2 border-x border-input text-sm min-w-[2.5rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => Math.min(9, q + 1))}
            aria-label="Increase quantity"
            className="px-3 py-2 hover:text-oxide"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          size="lg"
          className="flex-1"
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" /> Added to Cart
            </>
          ) : isAdding ? (
            "Adding..."
          ) : (
            "Add to Cart"
          )}
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-14 w-14 shrink-0"
          onClick={toggleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
        >
          <Heart
            className={cn("h-5 w-5", isWishlisted && "fill-oxide text-oxide")}
          />
        </Button>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        In stock — ships in 2–4 business days.
      </p>

      {/* Sticky mobile bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur px-4 py-3 sm:hidden transition-transform duration-300",
          showStickyBar ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{product.name}</p>
            <p className="text-sm text-muted-foreground">€{product.price}</p>
          </div>
          <Button onClick={handleAddToCart} disabled={isAdding} className="shrink-0">
            {justAdded ? "Added" : isAdding ? "Adding..." : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}

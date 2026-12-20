import Link from "next/link";
import Image from "next/image";

type ProductCardProduct = {
  id: string;
  name: string;
  price: number;
  collection?: string;
  images: string[];
};

export default function ProductCard({
  product,
  index,
  priority = false,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: {
  product: ProductCardProduct;
  index?: number;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Image
          src={product.images?.[0] || "/placeholder.svg"}
          alt={product.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {typeof index === "number" && (
          <span className="absolute top-3 left-3 text-[11px] tracking-label text-white/90 mix-blend-difference">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="pt-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium leading-snug line-clamp-2">
          {product.name}
        </h3>
        <p className="shrink-0 text-sm text-muted-foreground">
          €{product.price}
        </p>
      </div>
    </Link>
  );
}

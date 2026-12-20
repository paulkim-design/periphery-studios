import Link from "next/link";
import Image from "next/image";
import { getAllCollections } from "@/data/collections";

export const metadata = {
  title: "Collections — Periphery Studios",
  description:
    "SANS PAPIERS and in_visible(riot) — the two collections that make up Periphery Studios.",
};

export default function CollectionsPage() {
  const collections = getAllCollections();

  return (
    <div>
      <div className="container mx-auto px-4 pt-10 sm:pt-14 pb-8 sm:pb-10 text-center">
        <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
          Two Studies
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl mb-4">Collections</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">
          Each collection is a standalone study — a distinct silhouette,
          material and idea. Together they form the full Periphery Studios
          wardrobe.
        </p>
      </div>

      <div className="flex flex-col">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className="group relative block h-[70vh] min-h-[460px] overflow-hidden"
          >
            <Image
              src={collection.heroImage || "/placeholder.svg"}
              alt={collection.name}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition-colors duration-300 flex flex-col items-center justify-center text-center px-4">
              <p className="text-xs uppercase tracking-label text-white/70 mb-4">
                {collection.products.length} Pieces
              </p>
              <h2 className="font-serif text-white text-3xl sm:text-4xl mb-4">
                {collection.name}
              </h2>
              <p className="text-white/80 text-sm max-w-md text-balance mb-6">
                {collection.description}
              </p>
              <span className="text-[11px] uppercase tracking-label text-white border-b border-white/60 pb-0.5 group-hover:border-white transition-colors">
                View Collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

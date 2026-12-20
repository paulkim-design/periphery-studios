import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/product-card";
import { getAllCollections, getCollectionBySlug } from "@/data/collections";

export function generateStaticParams() {
  return getAllCollections().map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};

  return {
    title: `${collection.name} — Periphery Studios`,
    description: collection.description,
    openGraph: {
      title: collection.name,
      description: collection.description,
      images: collection.heroImage ? [collection.heroImage] : undefined,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const otherCollection = getAllCollections().find((c) => c.slug !== slug);

  return (
    <div>
      {/* Collection hero */}
      <section className="relative h-[56vh] min-h-[380px] bg-primary text-primary-foreground">
        <Image
          src={collection.heroImage || "/placeholder.svg"}
          alt={collection.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
        <div className="relative h-full flex flex-col items-center justify-end text-center px-4 pb-12">
          <p className="text-xs uppercase tracking-label text-white/70 mb-4">
            Collection — {collection.products.length} Pieces
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl mb-4">
            {collection.name}
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-md text-balance">
            {collection.description}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/collections" className="hover:text-foreground">
            Collections
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{collection.name}</span>
        </nav>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 w-full">
          {collection.products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              priority={index < 4}
            />
          ))}
        </div>

        {otherCollection && (
          <div className="mt-16 sm:mt-20 pt-10 border-t border-border text-center">
            <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
              Also Explore
            </p>
            <Link
              href={`/collections/${otherCollection.slug}`}
              className="font-serif text-2xl hover:text-oxide transition-colors"
            >
              {otherCollection.name} →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

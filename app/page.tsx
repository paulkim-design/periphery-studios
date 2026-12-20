import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getAllCollections, getAllProducts } from "@/data/collections";
import Newsletter from "@/components/newsletter";
import ProductCard from "@/components/product-card";

export default function Home() {
  const allCollections = getAllCollections();

  const featuredProducts = getAllProducts()
    .slice(0, 4)
    .map((product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      images: product.images,
    }));

  const collections = [
    {
      name: "All Collections",
      description: "Explore our complete portfolio of artistic works",
      image: "/images/collection/all-collections-cover.jpg",
      href: "/collections",
    },
    {
      name: "SANS PAPIERS",
      description: "Exploring identity through conceptual fashion",
      image: "/images/collection/sans-papiers/cover.jpg",
      href: "/collections?tab=sans-papiers",
    },
    {
      name: "in_visible(riot)",
      description: "Reimagining resistance through wearable art",
      image: "/images/collection/in-visible-riot/cover.jpg",
      href: "/collections?tab=in-visible-riot",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[92vh] min-h-[560px] bg-primary text-primary-foreground">
        <Image
          src="/images/hero/hero-main.jpg"
          alt="Periphery Studios Hero"
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />
        <div className="relative h-full flex flex-col items-center justify-end text-center px-4 pb-20 sm:pb-24">
          <p className="text-xs uppercase tracking-label text-white/70 mb-5">
            Autumn / Winter — New Collection
          </p>
          <h1 className="font-serif italic text-4xl sm:text-5xl md:text-6xl mb-6 max-w-3xl text-balance">
            Clothing as a quiet rebellion
          </h1>
          <p className="text-sm sm:text-base text-white/80 mb-9 max-w-md text-balance">
            Crafted for those who see beyond. Conceptual fashion from the
            periphery, built for the long season.
          </p>
          <Link href="/store">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-oxide hover:text-white"
            >
              Shop the Collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10 sm:mb-14">
            <div>
              <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
                Selected Pieces
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl">
                Featured Products
              </h2>
            </div>
            <Link
              href="/store"
              className="hidden sm:block text-xs uppercase tracking-label text-foreground/70 hover:text-oxide transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand statement */}
      <section className="py-20 sm:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl leading-snug max-w-3xl mx-auto text-center text-balance">
            "Every garment begins as a question about who gets to belong, and
            who is made to disappear."
          </p>
          <p className="mt-6 text-center text-xs uppercase tracking-label text-primary-foreground/60">
            — Periphery Studios, Founding Note
          </p>
        </div>
      </section>

      {/* Collections */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 mb-10 sm:mb-14">
          <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
            Explore
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl">Collections</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 w-full">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              href={collection.href}
              className="group block relative"
            >
              <div className="relative h-[460px] sm:h-[560px] overflow-hidden">
                <Image
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-colors duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="font-serif text-white text-xl md:text-2xl mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-white/80 text-sm hidden md:block max-w-[22ch]">
                    {collection.description}
                  </p>
                  <span className="mt-5 text-[11px] uppercase tracking-label text-white/90 border-b border-white/50 pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Discover
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

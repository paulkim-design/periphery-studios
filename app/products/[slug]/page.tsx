import Link from "next/link";
import { ChevronRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductGallery from "@/components/product-gallery";
import ProductCard from "@/components/product-card";
import PurchasePanel from "@/components/product/purchase-panel";
import {
  getAllProducts,
  getEnhancedProduct,
  getProductById,
} from "@/data/collections";
import { ProductSizeChart } from "@/components/product/size-chart";
import type { Metadata } from "next";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getEnhancedProduct(slug);
  if (!product) return {};

  const description =
    product.description ||
    `Part of our ${product.collection.replace("-", " ")} collection.`;

  return {
    title: `${product.name} — Periphery Studios`,
    description,
    openGraph: {
      title: product.name,
      description,
      images: product.images?.[0] ? [product.images[0]] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getEnhancedProduct(slug);

  if (!product) {
    notFound();
  }

  const backHref = product.collection === "store" ? "/store" : "/collections";
  const backLabel = product.collection === "store" ? "Store" : "Collections";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description:
      product.description ||
      `Part of our ${product.collection.replace("-", " ")} collection.`,
    image: product.images,
    brand: {
      "@type": "Brand",
      name: "Periphery Studios",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      }/products/${product.id}`,
    },
  };

  return (
    <div className="container mx-auto px-4 py-4 sm:py-8 pb-24 sm:pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 sm:mb-6 flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={backHref} className="hover:text-foreground">
          {backLabel}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground truncate max-w-[12rem]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 mb-12 lg:mb-16">
        <ProductGallery images={product.images} productName={product.name} />

        {/* Product Info */}
        <div className="mt-4 lg:mt-0 lg:max-w-md">
          <p className="text-xs uppercase tracking-label text-muted-foreground mb-2">
            {product.collection.replace("-", " ")}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl mb-2">
            {product.name}
          </h1>
          <p className="text-lg sm:text-xl mb-5 sm:mb-6">€{product.price}</p>

          <p className="text-sm sm:text-base text-foreground/80 mb-6 sm:mb-8">
            {product.description ||
              `Part of our ${product.collection.replace("-", " ")} collection.`}
          </p>

          {/* Features List */}
          {product.features && product.features.length > 0 && (
            <ul className="mb-6 sm:mb-8 space-y-1.5">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="text-xs sm:text-sm text-foreground/70 flex gap-2"
                >
                  <span className="text-oxide">—</span>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <PurchasePanel
            product={{
              id: product.id,
              name: product.name,
              price: product.price,
              images: product.images,
              sizes: product.sizes,
            }}
          />

          {/* Trust row */}
          <div className="mt-8 grid grid-cols-3 gap-2 border-y border-border py-5 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground leading-tight">
                Worldwide shipping
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <RotateCcw className="h-4 w-4 text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground leading-tight">
                30-day returns
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground leading-tight">
                Secure checkout
              </span>
            </div>
          </div>

          {/* Sizing Information */}
          {(product.sizingChart || product.materials || product.care) && (
            <div className="mt-8 sm:mt-10">
              <Tabs defaultValue="sizing">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="sizing">Sizing</TabsTrigger>
                  <TabsTrigger value="materials">Materials & Care</TabsTrigger>
                </TabsList>

                <TabsContent value="sizing" className="pt-4">
                  {product.sizingChart && product.sizingChart.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-2">Size</th>
                            <th className="text-left py-2">
                              Front Length (cm)
                            </th>
                            <th className="text-left py-2">Chest Width (cm)</th>
                            <th className="text-left py-2">
                              Sleeve Length (cm)
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {product.sizingChart.map((row) => (
                            <tr key={row.size} className="border-b border-border">
                              <td className="py-2">{row.size}</td>
                              <td className="py-2">{row.frontLength}</td>
                              <td className="py-2">{row.chestWidth}</td>
                              <td className="py-2">{row.sleeveLength}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <ProductSizeChart product={product} />
                  )}
                </TabsContent>

                <TabsContent value="materials" className="pt-4">
                  <div className="space-y-4">
                    {product.materials && (
                      <div>
                        <h4 className="font-medium">Materials & Care</h4>
                        <p className="text-xs sm:text-sm mt-1">
                          {product.materials.shell && (
                            <>
                              SHELL: {product.materials.shell}
                              <br />
                            </>
                          )}
                          {product.materials.lining && (
                            <>
                              LINING: {product.materials.lining}
                              <br />
                            </>
                          )}
                          {product.materials.lining2 && (
                            <>LINING 2: {product.materials.lining2}</>
                          )}
                        </p>
                      </div>
                    )}

                    {product.madeIn && (
                      <div>
                        <h4 className="font-medium">
                          Made in {product.madeIn}
                        </h4>
                      </div>
                    )}

                    {product.care && product.care.length > 0 && (
                      <div>
                        <ul className="text-xs sm:text-sm space-y-1">
                          {product.care.map((instruction, index) => (
                            <li key={index}>{instruction}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {product.modelInfo && (
                      <div>
                        <p className="text-xs sm:text-sm">
                          {product.modelInfo}
                        </p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>

      {/* Pairings Section */}
      {product.pairings && product.pairings.length > 0 && (
        <div className="mb-8 sm:mb-16">
          <p className="text-xs uppercase tracking-label text-muted-foreground mb-2">
            Complete the Look
          </p>
          <h2 className="font-serif text-lg sm:text-xl mb-6">Pairings</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 w-full">
            {product.pairings.map((pairingId) => {
              const pairingProduct = getProductById(pairingId);
              if (!pairingProduct) return null;
              return <ProductCard key={pairingId} product={pairingProduct} />;
            })}
          </div>
        </div>
      )}

      {/* Related Products */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <div className="mb-8 sm:mb-16">
          <p className="text-xs uppercase tracking-label text-muted-foreground mb-2">
            You May Also Like
          </p>
          <h2 className="font-serif text-lg sm:text-xl mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 w-full">
            {product.relatedProducts.map((relatedId) => {
              const relatedProduct = getProductById(relatedId);
              if (!relatedProduct) return null;
              return <ProductCard key={relatedId} product={relatedProduct} />;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

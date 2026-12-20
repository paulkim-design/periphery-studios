import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAllProducts, type Product } from "@/data/collections";
import ProductCard from "@/components/product-card";

function determineCategory(product: Product): "jackets" | "tops" | "pants" {
  const nameAndDesc = (
    product.name +
    " " +
    (product.description || "")
  ).toLowerCase();

  if (
    nameAndDesc.includes("jacket") ||
    nameAndDesc.includes("coat") ||
    nameAndDesc.includes("parka") ||
    nameAndDesc.includes("blazer") ||
    nameAndDesc.includes("blouson")
  ) {
    return "jackets";
  }
  if (nameAndDesc.includes("trouser") || nameAndDesc.includes("pant")) {
    return "pants";
  }
  return "tops";
}

export default function Store() {
  const storeProducts = getAllProducts().map((product) => ({
    ...product,
    category: determineCategory(product),
  }));

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
        {storeProducts.length} Pieces
      </p>
      <h1 className="font-serif text-2xl sm:text-3xl mb-6 sm:mb-8">
        Shop All
      </h1>

      <Tabs defaultValue="all" className="mb-8 sm:mb-12">
        <div className="sticky top-16 z-10 bg-background/95 backdrop-blur pb-3 -mx-4 px-4 pt-2">
          <div className="overflow-x-auto">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="jackets">Jackets & Coats</TabsTrigger>
              <TabsTrigger value="tops">Tops</TabsTrigger>
              <TabsTrigger value="pants">Pants</TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="all" className="mt-6 sm:mt-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 w-full">
            {storeProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="jackets" className="mt-6 sm:mt-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 w-full">
            {storeProducts
              .filter((product) => product.category === "jackets")
              .map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="tops" className="mt-6 sm:mt-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 w-full">
            {storeProducts
              .filter((product) => product.category === "tops")
              .map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="pants" className="mt-6 sm:mt-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 w-full">
            {storeProducts
              .filter((product) => product.category === "pants")
              .map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

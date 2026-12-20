import Image from "next/image";

export const metadata = {
  title: "About — Periphery Studios",
  description:
    "Periphery Studios designs from the edges, not the center: two collections built around identity, material, and the question of who gets to belong.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
          The Studio
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl mb-4">
          About Periphery Studios
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
          A studio built around one idea: that clothing can ask the questions
          words can&apos;t.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Banner image */}
        <div className="relative aspect-[16/9] mb-12">
          <Image
            src="/images/about/studio-banner.jpg"
            alt="Our studio"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl mb-4">Premise</h2>
          <p className="mb-10 text-muted-foreground">
            Periphery Studios works from the edges, not the center. Our two
            collections, SANS PAPIERS and in_visible(riot), treat identity as
            the subject rather than the backdrop: garments that conceal as
            much as they declare, built for people who sit somewhere between
            visible and invisible.
          </p>

          <h2 className="font-serif text-2xl mb-4">Form</h2>
          <p className="mb-10 text-muted-foreground">
            We design against trend cycles, not with them. Every piece starts
            from a single structural idea rather than a mood board. SANS
            PAPIERS speaks in soft armor: muted tones, oversized cuts, pockets
            built to hide more than they hold. in_visible(riot) speaks in
            protest: raw edges, patchwork, graphics pulled from the street
            rather than the runway.
          </p>

          <h2 className="font-serif text-2xl mb-4">Material</h2>
          <p className="mb-10 text-muted-foreground">
            Every shell is organic cotton or recycled polyester. We
            manufacture in small runs with ateliers in Portugal instead of
            large factories overseas, which means slower production and less
            waste, not a wider margin. A garment that lasts a decade is worth
            more to us than one that sells twice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          <div className="relative aspect-square">
            <Image
              src="/images/about/design-process.jpg"
              alt="Design process"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative aspect-square">
            <Image
              src="/images/about/craftsmanship.jpg"
              alt="Craftsmanship"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl mb-4">Craft</h2>
          <p className="text-muted-foreground">
            Cutting, stitching, and finishing happen by hand, in small
            batches, by people who have done this work for years. We would
            rather hold a collection back than release something that was
            not made properly. The details nobody sees, reinforced seams,
            hidden pockets, finished linings, are the ones we care about
            most.
          </p>
        </div>
      </div>
    </div>
  );
}

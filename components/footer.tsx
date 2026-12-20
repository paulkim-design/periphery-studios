import Link from "next/link";

export default function Footer() {
  const footerColumns = [
    {
      title: "Shop",
      links: [
        { name: "All Products", href: "/store" },
        { name: "Collections", href: "/collections" },
        { name: "SANS PAPIERS", href: "/collections?tab=sans-papiers" },
        { name: "in_visible(riot)", href: "/collections?tab=in-visible-riot" },
      ],
    },
    {
      title: "Studio",
      links: [
        { name: "About", href: "/about" },
        { name: "Stockists", href: "/stockists" },
        { name: "Careers", href: "/careers" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Shipping & Returns", href: "/shipping-returns" },
        { name: "Contact", href: "/contact" },
        { name: "Privacy", href: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="font-serif text-xl mb-3">Periphery Studios</p>
            <p className="text-sm text-muted-foreground italic">
              Narrative through nuance
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs uppercase tracking-label text-muted-foreground mb-4">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 hover:text-oxide transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            ©2026 Created in the periphery
          </p>
          <p className="text-xs text-muted-foreground">
            Conceptual fashion, made to last.
          </p>
        </div>
      </div>
    </footer>
  );
}

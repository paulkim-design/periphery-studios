import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { CartClearer } from "./cart-clearer";

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <CartClearer />

      <div className="max-w-md mx-auto">
        <CheckCircle className="h-16 w-16 text-oxide mx-auto mb-6" />
        <h1 className="font-serif text-3xl mb-4">Order Confirmed</h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase! We've sent a confirmation email with your
          order details.
        </p>
        <div className="space-y-4">
          <Link href="/store">
            <Button className="w-full">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

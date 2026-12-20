"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
      setMessage("Thank you for subscribing to our newsletter!");
      setEmail("");
    }, 800);
  };

  return (
    <section className="py-20 sm:py-24 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs uppercase tracking-label text-muted-foreground mb-3">
            Stay Close
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4">
            Join the Studio List
          </h2>
          <p className="text-muted-foreground mb-9 text-sm sm:text-base">
            Be the first to know about new collections, exclusive offers and
            studio insights.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className={`flex-grow px-4 py-3 bg-transparent border text-sm ${
                status === "error" ? "border-destructive" : "border-input"
              } focus:outline-none focus:ring-1 focus:ring-ring`}
              disabled={status === "loading" || status === "success"}
            />
            <Button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="sm:px-8"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>

          {message && (
            <p
              className={`mt-4 text-sm ${
                status === "error" ? "text-destructive" : "text-oxide"
              }`}
            >
              {message}
            </p>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            By subscribing, you agree to our Privacy Policy and consent to
            receive updates from Periphery Studios.
          </p>
        </div>
      </div>
    </section>
  );
}

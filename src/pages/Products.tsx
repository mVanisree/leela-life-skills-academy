import { useState, useEffect } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";
import { supabase } from "@/integrations/supabase/client";

interface Product {
  id: string;
  name: string;
  price: number;
  striked_price: number;
  image_url: string;
  description: string;
  reviews: { name: string; text: string; rating: number }[];
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    supabase.from("products").select("*").order("created_at").then(({ data }) => {
      setProducts((data || []).map((p: any) => ({ ...p, reviews: Array.isArray(p.reviews) ? p.reviews : [] })) as Product[]);
    });
  }, []);

  return (
    <div>
      <section className="bg-soft-gradient section-padding-sm">
        <div className="mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Shop</p>
            <h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">Products</h1>
            <p className="mt-4 text-muted-foreground">Books and resources to support your transformation journey.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 100}>
                <div className="group overflow-hidden rounded-2xl bg-card shadow-[var(--card-shadow)] transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)] border border-border/50">
                  {p.image_url && (
                    <div className="aspect-[3/4] overflow-hidden bg-secondary">
                      <img src={p.image_url} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">{p.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.description}</p>

                    {p.reviews && p.reviews.length > 0 && (
                      <div className="mt-4 space-y-2 border-t border-border pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reviews</p>
                        {p.reviews.map((r, idx) => (
                          <div key={idx} className="rounded-xl bg-secondary/50 p-3">
                            <div className="flex gap-0.5">
                              {Array.from({ length: r.rating }).map((_, j) => (
                                <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground italic">"{r.text}"</p>
                            <p className="mt-1 text-xs font-semibold text-foreground">{r.name}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">₹{p.price}</span>
                        {p.striked_price > 0 && p.striked_price > p.price && (
                          <span className="text-base text-muted-foreground line-through">₹{p.striked_price}</span>
                        )}
                      </div>
                      <a
                        href={whatsappLink(`Hii Leela mam, I want to buy ${p.name}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:brightness-110 active:scale-[0.97]"
                      >
                        <ShoppingCart className="h-4 w-4" /> Buy Now
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
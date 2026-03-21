import { ShoppingCart } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";
import bookCover from "@/assets/book-cover.jpeg";

const products = [
  {
    id: "1",
    name: "Amma Chetilo Adbutha Silpam",
    price: 499,
    image: bookCover,
    description: "A comprehensive guide for expectant mothers on pregnancy mind programming, emotional connection, and positive development for your child.",
    whatsappMessage: "Hii Leela mam, I want to buy Amma Chetilo Adbutha Silpam book",
  },
];

const ProductsPage = () => (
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
                <div className="aspect-[3/4] overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">₹{p.price}</span>
                    <a
                      href={whatsappLink(p.whatsappMessage)}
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

export default ProductsPage;

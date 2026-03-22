import { useState, useEffect } from "react";
import { Star, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";
import { supabase } from "@/integrations/supabase/client";

interface Program {
  id: string;
  title: string;
  price: number;
  striked_price: number;
  image_url: string;
  description: string;
  duration: string;
  reviews: { name: string; text: string; rating: number }[];
}

const ProgramsPage = () => {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    supabase.from("programs").select("*").order("created_at").then(({ data }) => {
      setPrograms((data || []).map((p: any) => ({ ...p, reviews: Array.isArray(p.reviews) ? p.reviews : [] })) as Program[]);
    });
  }, []);

  return (
    <div>
      <section className="bg-soft-gradient section-padding-sm">
        <div className="mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Programs</p>
            <h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">Our Programs</h1>
            <p className="mt-4 text-muted-foreground">Psychology-based programs designed to transform your life.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
            {programs.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 100}>
                <div className="flex h-full flex-col rounded-2xl bg-card shadow-[var(--card-shadow)] border border-border/50 transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)] overflow-hidden">
                  {p.image_url ? (
                    <div className="aspect-video w-full overflow-hidden bg-secondary">
                      <img src={p.image_url} alt={p.title} className="h-full w-full object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-video w-full bg-secondary flex items-center justify-center text-muted-foreground">
                      <span className="text-sm">No image</span>
                    </div>
                  )}
                  <div className="flex flex-col p-5 sm:p-8 flex-1">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground">{p.title}</h3>
                      {p.duration && (
                        <span className="mt-1 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                          {p.duration}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary whitespace-nowrap">₹{p.price}</span>
                      {p.striked_price > 0 && p.striked_price > p.price && (
                        <span className="text-base text-muted-foreground line-through whitespace-nowrap">₹{p.striked_price}</span>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                  {p.reviews && p.reviews.length > 0 && (
                    <div className="mt-5 space-y-3 border-t border-border pt-5">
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

                  <a
                    href={whatsappLink(`Hii Leela mam, I want to join ${p.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:brightness-110 active:scale-[0.97] w-full sm:w-auto"
                  >
                    Enroll Now <ArrowRight className="h-4 w-4" />
                  </a>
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

export default ProgramsPage;

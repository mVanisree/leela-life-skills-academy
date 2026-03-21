import { Star, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";

const programs = [
  {
    id: "1",
    title: "Personal Transformation Coaching",
    description: "A comprehensive 1-month program combining psychology-based techniques, affirmations, visualization, and subconscious mind reprogramming to transform your mindset and life.",
    price: 2999,
    duration: "1 Month",
    reviews: [
      { name: "Lakshmi R.", text: "Life-changing experience! I learned to manage my emotions and set clear goals.", rating: 5 },
      { name: "Kavitha P.", text: "Leela mam's techniques are simple yet so effective. Highly recommended!", rating: 5 },
    ],
  },
  {
    id: "2",
    title: "Parenting Excellence (0–8 Years)",
    description: "Understand your child's subconscious mind and build their confidence, self-respect, and personality development through scientifically proven parenting techniques.",
    price: 1999,
    duration: "2 Weeks",
    reviews: [
      { name: "Swathi D.", text: "My relationship with my child improved so much after this program.", rating: 5 },
    ],
  },
  {
    id: "3",
    title: "Pregnancy Mind Programming",
    description: "Starting from the 4th month of pregnancy — special classes on child mind development, emotional connection, and positive programming for expectant mothers.",
    price: 2499,
    duration: "3 Weeks",
    reviews: [
      { name: "Madhavi N.", text: "Such a beautiful and calming program. I felt deeply connected with my baby.", rating: 5 },
    ],
  },
  {
    id: "4",
    title: "Emotional Healing & Stress Management",
    description: "Learn powerful techniques including EFT, Ho'oponopono, and Law of Attraction to release stress, heal emotional wounds, and create a positive mindset.",
    price: 1499,
    duration: "2 Weeks",
    reviews: [
      { name: "Anusha K.", text: "I finally found peace after years of carrying emotional baggage. Thank you Leela mam!", rating: 5 },
    ],
  },
];

const ProgramsPage = () => (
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
        <div className="grid gap-8 lg:grid-cols-2">
          {programs.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] border border-border/50 transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">{p.title}</h3>
                    <span className="mt-1 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {p.duration}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-primary whitespace-nowrap">₹{p.price}</span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                {/* Reviews */}
                {p.reviews.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reviews</p>
                    {p.reviews.map((r) => (
                      <div key={r.name} className="rounded-xl bg-secondary/50 p-3">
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
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:brightness-110 active:scale-[0.97]"
                >
                  Enroll Now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default ProgramsPage;

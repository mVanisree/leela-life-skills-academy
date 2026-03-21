import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart, Users, Baby, Sparkles, ArrowRight, Star, MessageCircle,
  ShieldCheck, Brain, Target, Lightbulb, Award, Clock
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WaveDivider } from "@/components/WaveDivider";
import { supabase } from "@/integrations/supabase/client";
import profileImg from "@/assets/leela-profile.jpeg";

const services = [
  { icon: Heart, title: "Women Emotional Healing", desc: "Overcome emotional pain and rediscover inner peace through guided healing techniques." },
  { icon: Users, title: "Relationship Coaching", desc: "Build healthier, more fulfilling relationships with evidence-based psychology." },
  { icon: Baby, title: "Parenting & Child EQ", desc: "Nurture your child's emotional intelligence from the earliest years." },
  { icon: Sparkles, title: "Break Free from Past", desc: "Release hurt, guilt, and limiting beliefs holding you back from your true potential." },
];

const whyChoose = [
  { icon: ShieldCheck, title: "Certified Psychologist", desc: "M.A. in Psychology with specialized training in Counseling & Guidance." },
  { icon: Brain, title: "Science-Backed Methods", desc: "EFT, Ho'oponopono, Law of Attraction & subconscious mind techniques." },
  { icon: Target, title: "Goal-Oriented Approach", desc: "Clear roadmaps for money, health, relationships & career transformation." },
  { icon: Lightbulb, title: "Personalized Sessions", desc: "One-to-one counseling tailored to your unique life situations." },
  { icon: Award, title: "Proven Track Record", desc: "A decade of transforming lives across all age groups." },
  { icon: Clock, title: "Flexible Scheduling", desc: "Online & offline sessions that fit your busy lifestyle." },
];

interface Program {
  id: string;
  title: string;
  price: number;
  description: string;
  duration: string;
  image_url: string;
}

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

const HomePage = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);

  useEffect(() => {
    supabase
      .from("programs")
      .select("id, title, price, description, duration, image_url")
      .order("created_at", { ascending: false })
      .limit(4)
      .then(({ data }) => {
        setPrograms((data || []) as Program[]);
        setLoadingPrograms(false);
      });

    supabase
      .from("testimonials")
      .select("id, name, text, rating")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setTestimonials((data || []) as Testimonial[]);
        setLoadingTestimonials(false);
      });
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[hsl(221,83%,53%)] via-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] text-primary-foreground">
        <div className="absolute top-20 -left-32 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[hsl(199,89%,48%)]/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-28 lg:py-32">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal>
                <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm">
                  Psychologist & Life Coach
                </span>
              </ScrollReveal>
              <ScrollReveal delay={80}>
                <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-7xl" style={{ textWrap: "balance" }}>
                  M. Leela Koteswari
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={140}>
                <p className="mt-3 text-lg font-medium text-white/90 sm:text-2xl lg:text-3xl" style={{ textWrap: "balance" }}>
                  Transform Your Mind – Transform Your Life
                </p>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <ul className="mt-5 space-y-2 text-white/80">
                  {["Women Emotional Healing", "Relationship Coaching", "Parenting & Child EQ", "Break free from Hurt, Guilt & Past"].map((s) => (
                    <li key={s} className="flex items-center gap-2.5 justify-center lg:justify-start">
                      <span className="h-2 w-2 rounded-full bg-white/60 shrink-0" />
                      <span className="text-sm sm:text-base">{s}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
              <ScrollReveal delay={280}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3 sm:justify-center lg:justify-start">
                  <a
                    href="https://wa.me/918309365468?text=I%20want%20to%20book%20a%20session"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[hsl(221,83%,53%)] shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" /> Book Session
                  </a>
                  <Link
                    to="/programs"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 hover:border-white/70 active:scale-[0.97] w-full sm:w-auto"
                  >
                    View Programs <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={160} className="shrink-0">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[hsl(199,89%,48%)]/30 blur-2xl scale-110" />
                <div className="relative h-60 w-60 overflow-hidden rounded-full border-4 border-white/30 shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                  <img src={profileImg} alt="M. Leela Koteswari" className="h-full w-full object-cover object-top" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
        <WaveDivider color="hsl(var(--background))" />
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">About</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl" style={{ textWrap: "balance" }}>
                Healing Minds, Transforming Lives
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                With a Master's in Psychology and specialization in Counseling & Guidance, I help individuals transform their lives through Emotional Healing, Stress Management, and Subconscious Mind Techniques like EFT, Ho'oponopono, and Law of Attraction.
              </p>
              <Link to="/about" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Learn more about me <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="relative bg-secondary/40">
        <WaveDivider flip color="hsl(var(--secondary) / 0.4)" className="absolute -top-[1px] left-0" />
        <div className="section-padding">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">Services</p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">How I Can Help You</h2>
              </div>
            </ScrollReveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 80}>
                  <div className="group h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
        <WaveDivider color="hsl(var(--background))" />
      </section>

      {/* Why Choose Me */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Why Choose Me</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">What Sets Me Apart</h2>
            </div>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w, i) => (
              <ScrollReveal key={w.title} delay={i * 70}>
                <div className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:shadow-[var(--card-shadow)] hover:-translate-y-0.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <w.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview — Dynamic from Database */}
      <section className="relative bg-gradient-to-br from-[hsl(221,83%,53%)] to-[hsl(199,89%,48%)] text-primary-foreground">
        <WaveDivider flip color="hsl(221, 83%, 53%)" className="absolute -top-[1px] left-0" />
        <div className="section-padding relative">
          <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-white/60">Programs</p>
                <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">Transform Your Life</h2>
                <p className="mx-auto mt-4 max-w-2xl text-white/75">
                  From personal transformation coaching to specialized parenting and pregnancy mind programming.
                </p>
              </div>
            </ScrollReveal>

            {loadingPrograms ? (
              <div className="mt-12 flex justify-center">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-white/40 border-t-white" />
              </div>
            ) : programs.length === 0 ? (
              <ScrollReveal>
                <p className="mt-12 text-center text-white/60 text-lg">No programs available yet.</p>
              </ScrollReveal>
            ) : (
              <>
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {programs.map((p, i) => (
                    <ScrollReveal key={p.id} delay={i * 80}>
                      <div className="h-full rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 transition-all duration-300 hover:bg-white/15 hover:-translate-y-1">
                        {p.duration && (
                          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">{p.duration}</span>
                        )}
                        <h3 className="mt-3 font-heading text-lg font-semibold leading-snug">{p.title}</h3>
                        <p className="mt-2 text-sm text-white/70 leading-relaxed line-clamp-3">{p.description}</p>
                        <p className="mt-4 text-2xl font-bold">₹{p.price}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
                <ScrollReveal delay={350}>
                  <div className="mt-10 text-center">
                    <Link
                      to="/programs"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[hsl(221,83%,53%)] shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.03] active:scale-[0.97]"
                    >
                      View All Programs <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </ScrollReveal>
              </>
            )}
          </div>
        </div>
        <WaveDivider color="hsl(var(--secondary) / 0.4)" />
      </section>

      {/* Testimonials — Dynamic from Database */}
      <section className="bg-secondary/40 section-padding">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Testimonials</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">What Clients Say</h2>
            </div>
          </ScrollReveal>

          {loadingTestimonials ? (
            <div className="mt-12 flex justify-center">
              <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary/40 border-t-primary" />
            </div>
          ) : testimonials.length === 0 ? (
            <ScrollReveal>
              <p className="mt-12 text-center text-muted-foreground text-lg">No testimonials yet.</p>
            </ScrollReveal>
          ) : (
            <>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.slice(0, 3).map((t, i) => (
                  <ScrollReveal key={t.id} delay={i * 100}>
                    <div className="h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1">
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
                      <p className="mt-4 text-sm font-semibold text-foreground">{t.name}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
              {testimonials.length > 3 && (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
                  {testimonials.slice(3).map((t, i) => (
                    <ScrollReveal key={t.id} delay={(i + 3) * 100}>
                      <div className="h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1">
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, j) => (
                            <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
                        <p className="mt-4 text-sm font-semibold text-foreground">{t.name}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-[hsl(221,83%,53%)] to-[hsl(199,89%,48%)] text-primary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl px-5 py-16 sm:py-24 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl" style={{ textWrap: "balance", lineHeight: "1.15" }}>
              Ready to Transform Your Life?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
              Take the first step towards healing, growth, and unlocking your true potential. Book a session today.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 sm:justify-center">
              <a
                href="https://wa.me/918309365468?text=I%20want%20to%20book%20a%20session"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-[hsl(221,83%,53%)] shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" /> Book a Session
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:bg-white/10 hover:border-white/70 active:scale-[0.97] w-full sm:w-auto"
              >
                Contact Me <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

import { Link } from "react-router-dom";
import { Heart, Users, Baby, Sparkles, ArrowRight, Star, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";
import profileImg from "@/assets/leela-profile.jpeg";

const services = [
  { icon: Heart, title: "Women Emotional Healing", desc: "Overcome emotional pain and rediscover inner peace through guided healing techniques." },
  { icon: Users, title: "Relationship Coaching", desc: "Build healthier, more fulfilling relationships with evidence-based psychology." },
  { icon: Baby, title: "Parenting & Child EQ", desc: "Nurture your child's emotional intelligence from the earliest years." },
  { icon: Sparkles, title: "Break Free from Past", desc: "Release hurt, guilt, and limiting beliefs holding you back from your true potential." },
];

const testimonials = [
  { name: "Priya S.", text: "Leela mam helped me overcome years of emotional pain. Her approach is so gentle yet powerful. I feel like a new person.", rating: 5 },
  { name: "Ramya K.", text: "The parenting program changed how I connect with my children. My family is happier and more peaceful now.", rating: 5 },
  { name: "Sunitha M.", text: "I was stuck in guilt and self-doubt for years. After just a few sessions, I started believing in myself again.", rating: 5 },
];

const HomePage = () => (
  <div>
    {/* Hero */}
    <section className="relative overflow-hidden bg-soft-gradient">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      <div className="relative mx-auto max-w-7xl section-padding">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Psychologist & Coach</p>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl" style={{ textWrap: "balance" }}>
                M. Leela Koteswari
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="mt-4 text-xl font-medium text-gradient sm:text-2xl">Unlock Your Potential</p>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <ul className="mt-6 space-y-2 text-muted-foreground">
                {["Women Emotional Healing", "Relationship Coaching", "Parenting & Child Emotional Intelligence", "Break free from Hurt, Guilt & Past"].map((s) => (
                  <li key={s} className="flex items-center gap-2 justify-center lg:justify-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
                <a
                  href={whatsappLink("Hi Leela mam, I would like to book a session.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-200 hover:shadow-xl hover:brightness-110 active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4" /> Book Session
                </a>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary hover:text-primary-foreground active:scale-[0.97]"
                >
                  View Programs <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Profile Image */}
          <ScrollReveal delay={200} className="shrink-0">
            <div className="relative">
              <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-primary/20 shadow-xl sm:h-80 sm:w-80">
                <img src={profileImg} alt="M. Leela Koteswari" className="h-full w-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-3 -right-3 rounded-full bg-card px-4 py-2 shadow-lg border border-border">
                <span className="text-xs font-semibold text-primary">10+ Years Experience</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">About</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">Healing Minds, Transforming Lives</h2>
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
    <section className="bg-secondary/40 section-padding">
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
              <div className="group h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)]">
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
    </section>

    {/* Programs Preview */}
    <section className="section-padding">
      <div className="mx-auto max-w-7xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Programs</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">Transform Your Life</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From personal transformation coaching to specialized parenting and pregnancy mind programming — discover programs designed to unlock your full potential.
          </p>
          <Link
            to="/programs"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-hero-gradient px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-200 hover:shadow-xl hover:brightness-110 active:scale-[0.97]"
          >
            Explore Programs <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* Testimonials */}
    <section className="bg-secondary/40 section-padding">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Testimonials</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">What Clients Say</h2>
          </div>
        </ScrollReveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 100}>
              <div className="h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)]">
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
      </div>
    </section>
  </div>
);

export default HomePage;

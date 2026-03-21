import { Heart, Target, Brain, Lightbulb, UserCheck, Baby, Stethoscope } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import profileImg from "@/assets/leela-profile.jpeg";

const offerings = [
  { icon: Lightbulb, title: "Personal Transformation Coaching", desc: "సాధారణ జీవితాన్ని అసాధారణ స్థాయికి తీసుకెళ్లేందుకు సైకాలజీ ఆధారిత మార్గదర్శనం" },
  { icon: Target, title: "Goal Setting & Achievement", desc: "మనీ, హెల్త్, రిలేషన్‌షిప్, కెరీర్ వంటి ముఖ్యమైన జీవన రంగాల్లో స్పష్టమైన లక్ష్యాలు మరియు వాటి సాధన" },
  { icon: Heart, title: "Emotional & Stress Management", desc: "రోజువారీ జీవితంలో వచ్చే స్ట్రెస్ మరియు భావోద్వేగాలను సమర్థంగా నిర్వహించే టెక్నిక్స్" },
  { icon: Brain, title: "Subconscious Mind Reprogramming", desc: "చిన్ననాటి నుండి వచ్చిన లిమిటెడ్ బిలీఫ్స్‌ను తొలగించి, పాజిటివ్ మైండ్‌సెట్‌ను అభివృద్ధి చేయడం" },
  { icon: UserCheck, title: "One-to-One Counseling", desc: "వ్యక్తిగత సమస్యలకు వ్యక్తిగత పరిష్కారాలు" },
];

const specialPrograms = [
  { icon: Baby, title: "Parenting (0–8 Years)", emoji: "👨‍👩‍👧", desc: "పిల్లల సబ్కాన్షియస్ మైండ్‌ను అర్థం చేసుకుని, వారి కాన్ఫిడెన్స్, సెల్ఫ్ రిస్పెక్ట్, మరియు వ్యక్తిత్వ వికాసాన్ని బలోపేతం చేసే ట్రైనింగ్" },
  { icon: Stethoscope, title: "Pregnancy Mind Programming", emoji: "🤰", desc: "గర్భధారణ సమయంలో పిల్లల మైండ్ డెవలప్‌మెంట్, ఎమోషనల్ కనెక్షన్, మరియు పాజిటివ్ ప్రోగ్రామింగ్ పై ప్రత్యేక క్లాసులు (4th Month Onwards)" },
];

const AboutPage = () => (
  <div>
    {/* Hero */}
    <section className="bg-soft-gradient section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <ScrollReveal className="shrink-0">
            <div className="h-64 w-64 overflow-hidden rounded-3xl border-4 border-primary/15 shadow-xl sm:h-72 sm:w-72">
              <img src={profileImg} alt="M. Leela Koteswari" className="h-full w-full object-cover object-top" />
            </div>
          </ScrollReveal>
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal delay={80}>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">About Me</p>
              <h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl" style={{ lineHeight: 1.15 }}>
                M. Leela Koteswari
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                నేను సైకాలజీలో M.A పూర్తి చేసిన సైకాలజిస్ట్‌ని, ప్రస్తుతం Counseling & Guidance లో డిప్లమా చేస్తున్నాను. Emotional Healing, Stress Management, మరియు Mind Power ఆధారంగా వ్యక్తుల జీవితంలో మార్పులు తీసుకురావడంలో సహాయం చేస్తాను.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                అఫర్మేషన్స్, విజువలైజేషన్, మరియు సబ్కాన్షియస్ మైండ్ టెక్నిక్స్ (EFT, Ho'oponopono, Law of Attraction) ద్వారా వ్యక్తులు తమ గోల్స్ వైపు సైంటిఫిక్ విధానంలో ముందుకు సాగేందుకు మార్గదర్శనం అందిస్తాను.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>

    {/* What I Offer */}
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What I Offer</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">Services & Expertise</h2>
          </div>
        </ScrollReveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o, i) => (
            <ScrollReveal key={o.title} delay={i * 80}>
              <div className="group h-full rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)] border border-border/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <o.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Special Programs */}
    <section className="bg-secondary/40 section-padding">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Special Programs</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">Specialized Training</h2>
          </div>
        </ScrollReveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {specialPrograms.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 100}>
              <div className="rounded-2xl bg-card p-8 shadow-[var(--card-shadow)] border border-border/50">
                <span className="text-4xl">{p.emoji}</span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Our Approach */}
    <section className="section-padding">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Approach</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">Psychology-Based Transformation</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            సైకాలజీ ఆధారంగా రూపొందించిన ఈ ప్రోగ్రామ్స్ ద్వారా, మీరు మీ ఆలోచనలను మార్చుకుని మీ జీవితాన్ని మార్చుకోవచ్చు. ఒక నెల ట్రైనింగ్‌తోనే జీవితానికి అవసరమైన కీలకమైన మానసిక నైపుణ్యాలను నేర్చుకోవచ్చు.
          </p>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default AboutPage;

import { Mail, Phone, Globe, MessageCircle, Youtube, Instagram, Facebook } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { whatsappLink } from "@/components/WhatsAppFloat";

const socials = [
  { href: "https://youtube.com/@leelalifeskillsacademy9l?si=mUxDJy__plTE4ou8", icon: Youtube, label: "YouTube", color: "hover:bg-red-50 hover:text-red-600" },
  { href: "https://www.instagram.com/leela_koteswari", icon: Instagram, label: "Instagram", color: "hover:bg-pink-50 hover:text-pink-600" },
  { href: "https://www.facebook.com/share/1Au5DY4s3z/", icon: Facebook, label: "Facebook", color: "hover:bg-blue-50 hover:text-blue-600" },
];

const ContactPage = () => (
  <div>
    <section className="bg-soft-gradient section-padding-sm">
      <div className="mx-auto max-w-7xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Get In Touch</p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">Contact Us</h1>
          <p className="mt-4 text-muted-foreground">Ready to begin your transformation? Reach out today.</p>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding">
      <div className="mx-auto max-w-3xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <ScrollReveal delay={0}>
            <div className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] border border-border/50">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-foreground">Email</h3>
                <a href="mailto:mleelakoteswari@gmail.com" className="mt-1 text-sm text-primary hover:underline">
                  mleelakoteswari@gmail.com
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] border border-border/50">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-foreground">Phone</h3>
                <a href="tel:8309365468" className="mt-1 text-sm text-primary hover:underline">8309365468</a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <div className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] border border-border/50">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-foreground">Sessions</h3>
                <p className="mt-1 text-sm text-muted-foreground">Online / Offline Sessions Available</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={240}>
            <a
              href={whatsappLink("Hi Leela mam, I would like to know more about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-[var(--card-shadow)] border border-border/50 transition-shadow hover:shadow-[var(--card-shadow-hover)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[hsl(142,70%,45%)]/10 text-[hsl(142,70%,40%)]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-foreground">WhatsApp</h3>
                <p className="mt-1 text-sm text-primary">Chat with us →</p>
              </div>
            </a>
          </ScrollReveal>
        </div>

        {/* Social Links */}
        <ScrollReveal delay={320}>
          <div className="mt-12 text-center">
            <h3 className="font-heading text-lg font-semibold text-foreground">Follow Us</h3>
            <div className="mt-4 flex justify-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-muted-foreground transition-colors ${s.color} active:scale-[0.97]`}
                >
                  <s.icon className="h-5 w-5" /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default ContactPage;

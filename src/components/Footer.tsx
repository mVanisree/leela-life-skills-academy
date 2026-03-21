import { Link } from "react-router-dom";
import { Mail, Phone, Youtube, Instagram, Facebook } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border bg-[hsl(222,47%,11%)] text-white">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-xl font-semibold">Leela Life Skills Academy</h3>
          <p className="mt-3 text-sm leading-relaxed opacity-75">
            Unlock your potential through psychology-based coaching, emotional healing, and personal transformation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider opacity-60">Quick Links</h4>
          <ul className="mt-4 space-y-2">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/products", label: "Products" },
              { to: "/programs", label: "Programs" },
              { to: "/contact", label: "Contact" },
              { to: "/admin", label: "Admin Panel" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm opacity-75 transition-all duration-200 hover:opacity-100 hover:text-[hsl(199,89%,68%)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider opacity-60">Contact</h4>
          <ul className="mt-4 space-y-3">
            <li>
              <a href="mailto:mleelakoteswari@gmail.com" className="flex items-center gap-2 text-sm opacity-75 transition-all duration-200 hover:opacity-100 hover:text-[hsl(199,89%,68%)]">
                <Mail className="h-4 w-4 shrink-0" /> mleelakoteswari@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+918309365468" className="flex items-center gap-2 text-sm opacity-75 transition-all duration-200 hover:opacity-100 hover:text-[hsl(199,89%,68%)]">
                <Phone className="h-4 w-4 shrink-0" /> 8309365468
              </a>
            </li>
            <li className="text-sm opacity-75">Online / Offline Sessions</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider opacity-60">Follow Us</h4>
          <div className="mt-4 flex gap-3">
            {[
              { href: "https://youtube.com/@leelalifeskillsacademy9l", icon: Youtube, label: "YouTube" },
              { href: "https://www.instagram.com/leela_koteswari", icon: Instagram, label: "Instagram" },
              { href: "https://www.facebook.com/share/1Au5DY4s3z/", icon: Facebook, label: "Facebook" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-[hsl(217,91%,60%)]"
                aria-label={s.label}
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Leela Life Skills Academy. All rights reserved.
      </div>
    </div>
  </footer>
);

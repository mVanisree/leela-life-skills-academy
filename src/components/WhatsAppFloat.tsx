import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "918309365468";

export const WhatsAppFloat = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Leela%20mam%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[hsl(142,70%,45%)] shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="h-7 w-7 text-primary-foreground" fill="currentColor" />
  </a>
);

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

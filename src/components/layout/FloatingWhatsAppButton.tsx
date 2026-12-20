import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingWhatsAppButton() {
  const rawNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  if (rawNumber.length < 8) return null;

  const href = `https://wa.me/${rawNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappDefaultMessage,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direkt per WhatsApp kontaktieren"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-[#25D366] px-4 py-3 text-sm font-bold text-[#052e16] shadow-[0_12px_32px_-6px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/50 opacity-60 motion-reduce:hidden"
          aria-hidden="true"
        />
        <MessageCircle className="relative h-5 w-5 fill-current" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

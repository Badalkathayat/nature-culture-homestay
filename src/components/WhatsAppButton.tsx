import { buildDefaultWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const href = buildDefaultWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Nature and Culture Homestay"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.55)] ring-2 ring-white/80 hover:bg-[#1EB956] hover:scale-105 active:scale-95 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {/* Subtle pulse aura (automatically disabled under prefers-reduced-motion) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 motion-safe:animate-ping"
      />

      {/* Official-style WhatsApp glyph */}
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="relative w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-state-change group-hover:scale-105"
      >
        <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.998l6.764-1.774a12.75 12.75 0 0 0 6.14 1.576h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.418-1.33-6.632-3.748-9.05A12.716 12.716 0 0 0 16.004 3.2Zm7.466 18.212c-.314.884-1.834 1.69-2.55 1.798-.65.098-1.474.14-2.378-.148-.548-.174-1.25-.406-2.152-.794-3.788-1.636-6.262-5.45-6.45-5.702-.188-.252-1.54-2.05-1.54-3.912 0-1.862.976-2.776 1.322-3.154.346-.378.756-.472 1.008-.472.252 0 .504.002.724.014.232.012.544-.088.852.65.314.756 1.072 2.616 1.166 2.804.094.188.158.41.032.662-.126.252-.188.41-.378.63-.188.22-.396.492-.566.66-.188.188-.384.394-.164.772.22.378.976 1.61 2.096 2.608 1.44 1.284 2.654 1.682 3.032 1.87.378.188.598.158.82-.094.22-.252.944-1.102 1.196-1.48.252-.378.504-.314.85-.188.346.126 2.204 1.04 2.582 1.228.378.188.63.284.724.44.094.158.094.914-.22 1.798Z" />
      </svg>
    </a>
  );
}

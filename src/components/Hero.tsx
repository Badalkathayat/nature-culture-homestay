"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { HERO_SLIDES } from "@/lib/site-data";

const SLIDE_INTERVAL_MS = 2500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const goToSlide = useCallback((index: number) => {
    const total = HERO_SLIDES.length;
    setActiveIndex(((index % total) + total) % total);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, activeIndex]);

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;
    event.preventDefault();
    targetEl.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Nature and Culture Homestay Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative bg-primary text-on-primary overflow-hidden"
    >
      {/* Full-width 16:9 Slide Stage (zero layout shift across transitions) */}
      <div className="relative w-full aspect-[16/9] max-h-[780px] overflow-hidden bg-charcoal">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${HERO_SLIDES.length}: ${slide.title}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading="eager"
                sizes="100vw"
                className={`object-cover object-center ${
                  prefersReducedMotion
                    ? ""
                    : `transition-transform duration-[2500ms] ease-out ${
                        isActive ? "scale-[1.04]" : "scale-100"
                      }`
                }`}
              />
            </div>
          );
        })}

        {/* Subtle top gradient scrim for transparent header legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 lg:h-28 bg-gradient-to-b from-charcoal/55 via-charcoal/20 to-transparent z-10"
        />

        {/* Subtle Previous / Next Controls on Tablet & Desktop */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          aria-label="Previous slide"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-charcoal/55 text-on-primary border border-on-primary/25 hover:bg-primary hover:border-accent transition-colors duration-state-change absolute left-4 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          aria-label="Next slide"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-charcoal/55 text-on-primary border border-on-primary/25 hover:bg-primary hover:border-accent transition-colors duration-state-change absolute right-4 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Synchronized Slide Content, Pagination & Functional Book Your Stay CTA Bar */}
      <div className="bg-primary border-t border-accent/30">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-4 lg:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md lg:pr-44">
          {/* Active Slide Text (crossfades smoothly with active slide) */}
          <div
            key={activeSlide.id}
            aria-live="polite"
            className="flex flex-col gap-1 max-w-2xl transition-opacity duration-surface-enter ease-surface-enter"
          >
            <div className="inline-flex items-center gap-1.5 text-accent font-label text-label-md">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              {activeSlide.title}
            </h1>

            <p className="lg:hidden font-body text-body-sm sm:text-body-md text-on-primary/85 text-pretty">
              {activeSlide.subtitle}
            </p>
          </div>

          {/* Pagination Indicators & Functional CTAs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-gutter-md shrink-0">
            {/* Slide Indicators */}
            <div
              role="tablist"
              aria-label="Choose a hero slide"
              className="flex items-center gap-0.5"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}: ${slide.title}`}
                    onClick={() => goToSlide(index)}
                    className="min-w-[28px] min-h-[28px] px-1 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all duration-state-change ${
                        isActive
                          ? "w-8 bg-accent"
                          : "w-2.5 bg-on-primary/40 hover:bg-on-primary/70"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Action Buttons (Functional on Every Slide) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
              <a
                href="#rooms"
                onClick={(e) => scrollToSection(e, "rooms")}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded border border-on-primary/45 text-on-primary font-label text-label-lg transition-all duration-state-change hover:bg-on-primary hover:text-primary whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Explore Rooms
              </a>

              <a
                href="#booking"
                onClick={(e) => scrollToSection(e, "booking")}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded bg-accent border border-accent text-on-accent font-label text-label-lg shadow-sm transition-all duration-state-change hover:bg-surface-low hover:border-surface-low hover:text-primary hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

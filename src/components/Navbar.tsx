"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setScrolled(true);
        return;
      }
      const heroEl = document.getElementById("home");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const headerHeight = window.innerWidth >= 1024 ? 80 : 64;
        setScrolled(rect.bottom <= headerHeight + 8);
      } else {
        setScrolled(window.scrollY > 40);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solidBg = !isHome || scrolled || mobileOpen;

  return (
    <header
      id="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-surface-enter ease-surface-enter text-on-primary ${
        solidBg
          ? "bg-primary shadow-sm"
          : "bg-transparent bg-gradient-to-b from-charcoal/50 via-charcoal/20 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        {/* Brand Logo */}
        <Link
          href={isHome ? "#home" : "/"}
          className="flex items-center gap-2 lg:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          <Image
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            width={52}
            height={52}
            priority
            className="h-11 w-11 lg:h-12 lg:w-12 rounded-full object-cover shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md lg:text-headline-sm leading-none text-on-primary">
              {SITE_CONFIG.shortName}
            </span>
            <span className="font-label text-label-sm text-accent tracking-wider uppercase mt-0.5">
              <span className="lg:hidden">Pithoragarh</span>
              <span className="hidden lg:inline">Homestay · Pithoragarh</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_LINKS.map((item) => {
            const href = isHome ? item.homeHref : item.routeHref;
            const isActive = !isHome && pathname === item.routeHref;
            return (
              <Link
                key={item.label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  isActive
                    ? "text-accent"
                    : "text-on-primary hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Actions */}
        <div className="flex items-center gap-gutter-sm">
          <Link
            href={isHome ? "#booking" : "/contact#booking"}
            className="lg:hidden inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 rounded bg-accent text-on-accent font-label text-label-md whitespace-nowrap shadow-sm hover:bg-surface-low hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
          >
            Book Stay
          </Link>

          <Link
            href={isHome ? "#booking" : "/contact#booking"}
            className="hidden lg:inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-6 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:bg-surface-low hover:text-primary hover:-translate-y-0.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
          >
            <span>Book Your Stay</span>
          </Link>

          <button
            id="menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-on-primary/30 text-on-primary hover:border-accent hover:text-accent transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-primary text-on-primary px-gutter-md pb-gutter-lg pt-gutter-sm border-t border-on-primary/15 flex flex-col gap-gutter-xs"
        >
          {NAV_LINKS.map((item, idx) => {
            const href = isHome ? item.homeHref : item.routeHref;
            const isLast = idx === NAV_LINKS.length - 1;
            return (
              <Link
                key={item.label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center py-2.5 font-label text-label-lg hover:text-accent transition-colors ${
                  isLast ? "" : "border-b border-on-primary/10"
                }`}
              >
                {item.label === "Explore"
                  ? "Explore Pithoragarh"
                  : item.label === "Contact"
                    ? "Contact & Booking"
                    : item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

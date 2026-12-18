"use client";

import Image from "next/image";
import {
  ArrowRight,
  Bath,
  Bean,
  Car,
  Clock,
  Coffee,
  Flame,
  Leaf,
  Package,
  Tv,
  Wifi,
} from "lucide-react";
import type { MouseEvent } from "react";
import { CONFIRMED_FACILITIES, ROOMS, SITE_CONFIG } from "@/lib/site-data";
import type { RoomPreference } from "@/lib/whatsapp";

const FACILITY_ICONS: Record<string, typeof Wifi> = {
  wifi: Wifi,
  tv: Tv,
  geyser: Flame,
  "tea-coffee-maker": Coffee,
  "tea-sachets": Leaf,
  "coffee-sachets": Bean,
  "sugar-sachets": Package,
  parking: Car,
  bathroom: Bath,
};

interface RoomsProps {
  onSelectRoom?: (roomName: RoomPreference) => void;
  bookingHrefBase?: string;
}

export function Rooms({
  onSelectRoom,
  bookingHrefBase = "#booking",
}: RoomsProps) {
  const handleSelect = (roomName: RoomPreference) => {
    if (onSelectRoom) {
      onSelectRoom(roomName);
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("homestay:select-room", { detail: roomName }),
      );
    }
  };

  const handleRoomEnquireClick = (
    event: MouseEvent<HTMLAnchorElement>,
    roomName: RoomPreference,
    targetHref: string,
  ) => {
    handleSelect(roomName);
    const bookingEl = document.getElementById("booking");
    if (!bookingEl) return;
    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.history.replaceState(null, "", targetHref);
    bookingEl.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="rooms"
      className="py-section-sm lg:py-section-lg bg-surface-container border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              Accommodation in Pithoragarh
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Peaceful Mountain Rooms
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Simple, restful spaces equipped with essential comforts and
              attached bathrooms in every room.
            </p>
          </div>

          <div className="inline-flex items-center gap-gutter-sm px-3.5 lg:px-4 py-2 rounded-full bg-surface-low border border-outline-variant self-start lg:self-auto">
            <Clock
              className="w-[18px] h-[18px] text-primary shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-md text-on-surface tabular-nums text-xs sm:text-sm">
              Check-in: {SITE_CONFIG.timings.checkIn} · Check-out:{" "}
              {SITE_CONFIG.timings.checkOut}
            </span>
          </div>
        </div>

        {/* Confirmed Facilities Strip (desktop strip + mobile pills) */}
        <div className="flex flex-wrap gap-2 lg:hidden">
          {CONFIRMED_FACILITIES.map((facility) => {
            const Icon = FACILITY_ICONS[facility.id] ?? Wifi;
            return (
              <span
                key={facility.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low border border-outline-variant font-label text-label-md text-on-surface"
              >
                <Icon className="w-4 h-4 text-secondary" aria-hidden="true" />
                {facility.shortLabel}
              </span>
            );
          })}
        </div>

        <div className="hidden lg:flex bg-surface-low border border-outline-variant rounded-md p-gutter-lg items-start justify-between gap-gutter-lg">
          <span className="font-label text-label-lg text-primary shrink-0 pt-0.5">
            Included Facilities:
          </span>
          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-2.5">
            {CONFIRMED_FACILITIES.map((facility) => {
              const Icon = FACILITY_ICONS[facility.id] ?? Wifi;
              return (
                <span
                  key={facility.id}
                  className="inline-flex items-center gap-2 font-body text-body-md text-on-surface"
                >
                  <Icon
                    className="w-5 h-5 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  {facility.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Two Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="bg-surface-low border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-surface-high relative">
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    width={1000}
                    height={750}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`w-full h-full object-cover ${
                      room.id === "premium" ? "object-[38%_center]" : "object-center"
                    } transition-transform duration-image-reveal ease-image-reveal hover:scale-[1.02]`}
                  />
                </div>

                <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-md">
                  <header className="flex items-baseline justify-between gap-gutter-md">
                    <h3 className="font-headline text-headline-sm lg:text-headline-md text-on-surface">
                      {room.name}
                    </h3>
                    <p className="font-mono text-mono-md text-primary bg-primary-container px-2.5 lg:px-3 py-0.5 lg:py-1 rounded-full tabular-nums shrink-0">
                      {room.formattedPrice}
                    </p>
                  </header>

                  <p className="font-body text-body-sm lg:text-body-md text-on-surface-muted text-pretty">
                    {room.description}
                  </p>

                  <ul
                    aria-label={`${room.name} confirmed amenities`}
                    className="flex flex-wrap gap-1.5 pt-1"
                  >
                    {room.facilities.map((fac) => (
                      <li
                        key={fac}
                        className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant/60 font-label text-label-sm text-on-surface"
                      >
                        {fac}
                      </li>
                    ))}
                  </ul>

                  <p className="font-body text-body-sm text-on-surface-muted italic border-l-2 border-muted-sage pl-3">
                    {room.note}
                  </p>
                </div>
              </div>

              <footer className="px-gutter-md lg:px-gutter-lg pb-gutter-md lg:pb-gutter-lg pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm lg:gap-gutter-md">
                <span className="font-label text-label-md text-secondary">
                  Enquiry-based booking
                </span>
                {(() => {
                  const targetHref =
                    bookingHrefBase === "#booking"
                      ? `/#booking?room=${encodeURIComponent(room.optionValue)}`
                      : `${bookingHrefBase}#booking?room=${encodeURIComponent(room.optionValue)}`;
                  return (
                    <a
                      href={targetHref}
                      onClick={(e) =>
                        handleRoomEnquireClick(
                          e,
                          room.optionValue as RoomPreference,
                          targetHref,
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded bg-primary border border-primary text-on-primary font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:bg-secondary hover:border-secondary hover:-translate-y-0.5 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Enquire / Book Now</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  );
                })()}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

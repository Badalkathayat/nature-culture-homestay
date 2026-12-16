"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/site-data";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="py-section-sm lg:py-section-lg bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              Visual Journal
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
              Photo Gallery
            </h2>
          </div>

          {/* Category Filters */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 lg:px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container text-on-surface hover:bg-surface-high"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div
            id="gallery-grid"
            className={`grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg ${
              activeCategory === "all"
                ? "lg:grid-cols-4"
                : "lg:grid-cols-3"
            }`}
          >
            {filteredItems.map((item, idx) => {
              const isShowcaseSpan =
                activeCategory === "all" && idx < 2;
              const isContainFit = item.objectFit === "contain";
              return (
                <figure
                  key={item.id}
                  className={`group rounded-md overflow-hidden border border-outline-variant bg-surface-low shadow-sm ${
                    isShowcaseSpan ? "lg:col-span-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`View larger image: ${item.caption}`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div
                      className={`relative w-full aspect-[4/3] overflow-hidden ${
                        isContainFit ? "bg-surface" : "bg-surface-high"
                      }`}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={
                          isShowcaseSpan
                            ? "(max-width: 640px) 100vw, 50vw"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        }
                        className={`${
                          isContainFit
                            ? "object-contain object-center"
                            : `object-cover ${item.objectPosition ?? "object-center"}`
                        } transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]`}
                      />
                    </div>
                    <figcaption className="px-4 py-3 font-body text-body-sm lg:text-body-md text-on-surface truncate">
                      {item.caption}
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        ) : (
          <div
            id="gallery-grid"
            className="rounded-md border border-outline-variant bg-surface-low p-gutter-lg lg:p-gutter-xl text-center"
          >
            <p className="font-body text-body-md text-on-surface-muted">
              Authentic photographs for this category will be added soon.
            </p>
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          className="fixed inset-0 z-50 bg-charcoal/85 flex items-center justify-center p-gutter-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-surface-low rounded-md overflow-hidden border border-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-gutter-md py-3 border-b border-outline-variant bg-surface">
              <p className="font-headline text-headline-sm text-on-surface">
                {selectedItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface hover:bg-surface-high"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative w-full aspect-[4/3] bg-charcoal">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

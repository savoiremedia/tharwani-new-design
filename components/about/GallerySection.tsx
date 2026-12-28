"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Play, Search, X } from "lucide-react";
import Reveal from "@/components/Reveal";
import { gallerySections, type GalleryGroup, type GalleryItem } from "./data";

const videoEmbedUrl = (item: GalleryItem) =>
  `https://www.youtube.com/embed/${item.isShort ? "shorts/" : ""}${item.videoId}?autoplay=1`;

function GalleryCard({
  item,
  onOpen,
  sizes,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
  sizes: string;
}) {
  const isVideo = item.type === "video";

  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={item.alt}
        className={`relative block w-full overflow-hidden rounded-2xl bg-black/5 ${
          isVideo ? "aspect-video" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isVideo ? (
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-300 group-hover:bg-black/35">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand shadow-lg shadow-brand/40">
              <Play size={24} fill="currentColor" className="ml-0.5 text-white" />
            </span>
          </span>
        ) : (
          <span className="absolute right-3 bottom-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Search size={16} />
          </span>
        )}
      </button>
      {item.caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-black/55 sm:text-[13px]">
          {item.caption}
        </figcaption>
      )}
    </figure>
  );
}

function GroupBlock({
  group,
  onOpen,
}: {
  group: GalleryGroup;
  onOpen: (item: GalleryItem) => void;
}) {
  const sizes = "(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw";

  return (
    <div>
      {(group.title || group.intro) && (
        <div className="mx-auto mb-8 max-w-3xl text-center">
          {group.title && (
            <h3 className="text-base leading-snug font-semibold tracking-tight text-black sm:text-lg">
              {group.title}
            </h3>
          )}
          {group.intro && (
            <p className="mt-3 text-sm leading-relaxed text-black/55">
              {group.intro}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-6">
        {group.items.map((item, index) => (
          <GalleryCard
            key={`${item.src}-${index}`}
            item={item}
            onOpen={onOpen}
            sizes={sizes}
          />
        ))}
      </div>
    </div>
  );
}

export default function GallerySection() {
  const [activeId, setActiveId] = useState(gallerySections[0].id);
  const [media, setMedia] = useState<"images" | "videos">("images");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const active = useMemo(
    () => gallerySections.find((section) => section.id === activeId)!,
    [activeId],
  );
  const isAwards = active.id === "awards";
  const groups = isAwards && media === "videos" ? active.videos ?? [] : active.images;

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="site-container">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl leading-tight font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
              {active.heading}
            </h2>

            {/* Section pills */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {gallerySections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveId(section.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    section.id === activeId
                      ? "bg-black text-white"
                      : "border border-black/10 bg-white text-black/60 hover:text-black"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>

            {/* Media pills (Awards only) */}
            {isAwards && (
              <div className="mt-4 inline-flex rounded-full border border-black/10 bg-white p-1">
                {(["images", "videos"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMedia(mode)}
                    className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors duration-200 ${
                      media === mode
                        ? "bg-brand text-white"
                        : "text-black/55 hover:text-black"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
          {groups.map((group, index) => (
            <Reveal key={`${activeId}-${media}-${index}`}>
              <GroupBlock group={group} onOpen={setLightbox} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-brand hover:text-white sm:top-6 sm:right-6"
          >
            <X size={22} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-6xl"
          >
            {lightbox.type === "video" ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={videoEmbedUrl(lightbox)}
                  title={lightbox.alt}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ) : (
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="mx-auto max-h-[85vh] w-auto max-w-full rounded-xl object-contain"
              />
            )}
            {lightbox.caption && (
              <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-white/75">
                {lightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

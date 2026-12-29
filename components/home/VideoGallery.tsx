"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import Reveal from "@/components/Reveal";

const VIDEOS = [
  { id: "TydxO8GRvxk", title: "Rise of Empire - Revealers" },
  { id: "aLhfh_KFJ0I", title: "Witness Kalyan's Roman Grace, Glory & Grandeur" },
  { id: "xeKqSPVBdVk", title: "Rise of Empire - Teasers" },
];

const poster = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function VideoGallery() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();
  const video = VIDEOS[active];

  const select = (index: number) => {
    setActive(index);
    setPlaying(false);
  };

  return (
    <section
      aria-labelledby="video-heading"
      className="bg-espresso py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
             
              <h2
                id="video-heading"
                className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
              >
                Rise of Empire
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Revealers, teasers and the story behind Kalyan&apos;s Roman grace,
              glory and grandeur.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Featured player */}
          <Reveal className="min-w-0 lg:col-span-2" delay={80}>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              {playing ? (
                <iframe
                  key={video.id}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play video: ${video.title}`}
                  className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none focus-visible:ring-inset"
                >
                  <Image
                    src={poster(video.id)}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/40" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      {/* Pulsing halo drawing the eye to the play action */}
                      {!reduceMotion && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border-2 border-white/70"
                          animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                          transition={{
                            duration: 1.9,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      )}
                      <Play
                        className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className="absolute bottom-4 left-5 max-w-[85%] truncate text-left text-sm font-semibold tracking-wide text-white sm:text-base">
                    {video.title}
                  </span>
                </button>
              )}
            </div>
          </Reveal>

          {/* Playlist */}
          <Reveal className="min-w-0" delay={160}>
            <ul className="flex gap-4 overflow-x-auto pb-1 lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0">
              {VIDEOS.map((item, index) => {
                const isActive = index === active;
                return (
                  <li key={item.id} className="shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => select(index)}
                      aria-current={isActive}
                      className={`flex flex-col lg:flex-row w-64 lg:items-center gap-4 rounded-xl border p-2 pr-4 text-left transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none lg:w-full ${
                        isActive
                          ? "border-white/40 bg-white/10"
                          : "border-white/10 hover:border-white/30 hover:bg-white/5"
                      }`}
                    >
                      <span className="relative block h-16 w-full lg:w-28 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={poster(item.id)}
                          alt=""
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play
                            className="h-5 w-5 text-white"
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold tracking-[0.2em] text-white/75 uppercase">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block text-sm leading-snug font-medium text-white/90">
                          {item.title}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

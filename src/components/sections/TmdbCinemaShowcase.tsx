"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Film,
  Sparkles,
  Star,
  Tv,
} from "lucide-react";
import type { TmdbCatalogItem } from "@/app/api/catalog/route";
import { Badge } from "@/components/ui/Badge";

export function TmdbCinemaShowcase() {
  const [movies, setMovies] = useState<TmdbCatalogItem[]>([]);
  const [series, setSeries] = useState<TmdbCatalogItem[]>([]);
  const [activeTab, setActiveTab] = useState<"movie" | "tv">("movie");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/catalog")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { movies?: TmdbCatalogItem[]; series?: TmdbCatalogItem[] } | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.movies) && data.movies.length > 0) {
          setMovies(data.movies);
        }
        if (Array.isArray(data.series) && data.series.length > 0) {
          setSeries(data.series);
        }
      })
      .catch(() => {
        // Silent graceful fallback to static cinema visual
      });
    return () => {
      active = false;
    };
  }, []);

  const currentList = activeTab === "movie" ? movies : series;
  const featured =
    currentList.length > 0
      ? currentList[selectedIndex % currentList.length]
      : null;

  useEffect(() => {
    if (paused || currentList.length < 2) return;
    const timer = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % currentList.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, currentList.length]);

  const handleSelectItem = (item: TmdbCatalogItem, tab: "movie" | "tv") => {
    const list = tab === "movie" ? movies : series;
    const idx = list.findIndex((x) => x.id === item.id);
    setActiveTab(tab);
    setSelectedIndex(idx >= 0 ? idx : 0);
    setPaused(true);
  };

  const stepSpotlight = (delta: number) => {
    if (currentList.length === 0) return;
    setSelectedIndex(
      (prev) => (prev + delta + currentList.length) % currentList.length,
    );
    setPaused(true);
  };

  return (
    <div
      className="mt-10 space-y-6 text-left"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Luxury Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <Badge variant="accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>TMDB Live-Kino &amp; Serien · DE</span>
          </Badge>
          <span className="hidden sm:inline text-xs text-[var(--fg-muted)]">
            Klicken Sie auf einen Titel für die Großansicht
          </span>
        </div>

        <div
          className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
          role="tablist"
          aria-label="Katalog-Kategorie"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "movie"}
            onClick={() => {
              setActiveTab("movie");
              setSelectedIndex(0);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "movie"
                ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-sm"
                : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            }`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top Filme</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tv"}
            onClick={() => {
              setActiveTab("tv");
              setSelectedIndex(0);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "tv"
                ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-sm"
                : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            }`}
          >
            <Tv className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top Serien</span>
          </button>
        </div>
      </div>

      {/* Main Luxury Cinema Spotlight Stage */}
      <div
        className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#09090d] shadow-2xl"
        style={{ boxShadow: "0 28px 70px -24px rgba(249, 115, 22, 0.25), 0 24px 50px -20px rgba(0,0,0,0.9)" }}
      >
        <div className="relative aspect-[16/9] sm:aspect-[16/7.4] w-full overflow-hidden">
          {featured ? (
            <Image
              key={`${featured.mediaType}-${featured.id}`}
              src={featured.backdropUrl}
              alt={`${featured.title} (${featured.year}) — Film- und Serien-Vorschau Deutschland`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 scale-[1.02]"
            />
          ) : (
            <Image
              src="/images/hero/hero-main.webp"
              alt="Modernes Internet-TV und Wohnzimmer-Streaming in Deutschland"
              fill
              priority
              fetchPriority="high"
              quality={80}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          )}

          {/* Luxury Obsidian + Warm Cinema Vignette */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608]/92 via-[#060608]/45 to-transparent"
            aria-hidden="true"
          />

          {/* Stage Overlay Content */}
          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-orange-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-200 backdrop-blur-md">
                  <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured
                    ? featured.mediaType === "movie"
                      ? "Kino-Trend DE"
                      : "Serien-Trend DE"
                    : "4K / UHD Streaming DE"}
                </span>
                {featured && (
                  <>
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-black/60 px-2.5 py-1 text-xs font-bold text-amber-300 backdrop-blur-md">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {featured.rating.toFixed(1)}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-xs font-semibold text-zinc-200 backdrop-blur-md">
                      {featured.year}
                    </span>
                  </>
                )}
              </div>

              {currentList.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepSpotlight(-1)}
                    aria-label="Vorheriger Titel"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:border-orange-400 hover:bg-orange-500 hover:text-black cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSpotlight(1)}
                    aria-label="Nächster Titel"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:border-orange-400 hover:bg-orange-500 hover:text-black cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
                {featured
                  ? featured.title
                  : "4K-Streaming, Live-TV & Mediatheken im deutschen Heimnetz"}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-200/90 leading-relaxed line-clamp-2 sm:line-clamp-3">
                {featured
                  ? featured.overview
                  : "Prüfen Sie mit unseren interaktiven Werkzeugen sofort Bandbreite, Smart-TV-Kompatibilität und optimale 50-Hz-Einstellungen für unterbrechungsfreien Film- und Seriengenuss."}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
                <Link
                  href="/geraete#bandbreiten-rechner"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 font-bold text-zinc-950 transition-all hover:bg-orange-400"
                >
                  UHD-Bandbreite prüfen
                </Link>
                <Link
                  href="/geraete#geraete-check"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/55 px-4 py-2 font-semibold text-white backdrop-blur-md transition-colors hover:border-orange-400"
                >
                  Smart-TV &amp; Box prüfen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Cinematic Animated Poster Reels */}
      {movies.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--fg-primary)] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              <span>Aktuelle Film-Highlights (DE)</span>
            </h3>
            <span className="text-[11px] text-[var(--fg-muted)]">
              Hover pausiert · Klick für Vorschau
            </span>
          </div>

          <div className="cinema-marquee-wrap relative overflow-hidden py-1">
            <div className="cinema-marquee gap-3.5">
              {[...movies, ...movies].map((item, idx) => {
                const isSelected =
                  activeTab === "movie" && featured?.id === item.id;
                return (
                  <button
                    key={`m-${item.id}-${idx}`}
                    type="button"
                    onClick={() => handleSelectItem(item, "movie")}
                    className={`group relative w-32 sm:w-40 shrink-0 overflow-hidden rounded-2xl border text-left transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                      isSelected
                        ? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="relative aspect-[2/3] w-full bg-[var(--bg-elevated)]">
                      <Image
                        src={item.posterUrl}
                        alt={item.title}
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent p-2.5 pt-8">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                          {item.rating.toFixed(1)}
                        </span>
                        <p className="mt-1 truncate text-xs font-bold text-white">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-zinc-300">{item.year}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {series.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--fg-primary)] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              <span>Beliebte Serien-Trends (DE)</span>
            </h3>
            <span className="text-[11px] text-[var(--fg-muted)]">
              Live via TMDB-API (de-DE)
            </span>
          </div>

          <div className="cinema-marquee-wrap relative overflow-hidden py-1">
            <div className="cinema-marquee-reverse gap-3.5">
              {[...series, ...series].map((item, idx) => {
                const isSelected =
                  activeTab === "tv" && featured?.id === item.id;
                return (
                  <button
                    key={`s-${item.id}-${idx}`}
                    type="button"
                    onClick={() => handleSelectItem(item, "tv")}
                    className={`group relative w-32 sm:w-40 shrink-0 overflow-hidden rounded-2xl border text-left transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                      isSelected
                        ? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="relative aspect-[2/3] w-full bg-[var(--bg-elevated)]">
                      <Image
                        src={item.posterUrl}
                        alt={item.title}
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent p-2.5 pt-8">
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                          {item.rating.toFixed(1)}
                        </span>
                        <p className="mt-1 truncate text-xs font-bold text-white">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-zinc-300">{item.year}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <p className="text-[11px] text-[var(--fg-muted)] text-center">
        Programmvorschau über die offizielle TMDB-API (Region Deutschland). Hinweis:
        Dieses Portal betreibt keine eigenen Streams — alle Inhalte werden ausschließlich
        über lizenzierte Anbieter und offizielle Mediatheken genutzt.
      </p>
    </div>
  );
}

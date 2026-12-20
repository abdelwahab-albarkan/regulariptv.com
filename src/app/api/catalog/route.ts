import { NextResponse } from "next/server";

export interface TmdbCatalogItem {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  year: string;
  rating: number;
  overview: string;
  posterUrl: string;
  backdropUrl: string;
}

interface RawTmdbEntry {
  id: number;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
}

async function fetchTmdbList(
  endpoint: string,
  mediaType: "movie" | "tv",
): Promise<TmdbCatalogItem[]> {
  const token = process.env.TMDB_ACCESS_TOKEN;
  const apiKey = process.env.TMDB_API_KEY;
  if (!token && !apiKey) return [];

  const url = new URL(`https://api.themoviedb.org/3/${endpoint}`);
  url.searchParams.set("language", "de-DE");
  if (!token && apiKey) {
    url.searchParams.set("api_key", apiKey);
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url.toString(), {
    headers,
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) return [];
  const data = (await res.json()) as { results?: RawTmdbEntry[] };

  return (data.results || [])
    .filter((item) => Boolean(item.poster_path))
    .slice(0, 12)
    .map((item) => ({
      id: item.id,
      mediaType,
      title: item.title || item.name || "Unbekannter Titel",
      year: (item.release_date || item.first_air_date || "").slice(0, 4) || "2026",
      rating: Number((item.vote_average || 0).toFixed(1)),
      overview:
        (item.overview || "").trim() ||
        "Aktueller Streaming- und Kino-Trend in Deutschland — verfügbar über lizenzierte Mediatheken und Streaming-Dienste.",
      posterUrl: `https://image.tmdb.org/t/p/w342${item.poster_path}`,
      backdropUrl: item.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`
        : `https://image.tmdb.org/t/p/w500${item.poster_path}`,
    }));
}

export async function GET() {
  try {
    const [movies, series] = await Promise.all([
      fetchTmdbList("trending/movie/week", "movie"),
      fetchTmdbList("trending/tv/week", "tv"),
    ]);

    return NextResponse.json(
      {
        ok: true,
        source: "TMDB",
        movies,
        series,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { ok: false, source: "TMDB", movies: [], series: [] },
      { status: 200 },
    );
  }
}

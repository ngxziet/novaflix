import Link from "next/link";
import { Radio, ChevronLeft, ChevronRight } from "lucide-react";
import { getMoviesByType, getVietnameseProgramsAndShows } from "@/lib/movie-service";
import MovieCard from "@/components/home/MovieCard";

export const metadata = {
  title: "Kho TV Shows & Gameshow Thực Tế - NovaFlix",
  description:
    "Tuyển tập chương trình truyền hình thực tế, gameshow, show âm nhạc và giải trí đặc sắc chuẩn 1080p.",
};

export const revalidate = 300;

interface PageProps {
  searchParams: Promise<{ country?: string; page?: string }>;
}

const COUNTRY_FILTERS = [
  { slug: "", label: "Tất cả TV Shows" },
  { slug: "han-quoc", label: "Hàn Quốc" },
  { slug: "trung-quoc", label: "Trung Quốc" },
  { slug: "nhat-ban", label: "Nhật Bản" },
  { slug: "au-my", label: "Âu Mỹ" },
  { slug: "viet-nam", label: "Việt Nam" },
];

export default async function TvShowsPage({ searchParams }: PageProps) {
  const { country = "", page: rawPage } = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(rawPage || "1", 10) || 1);
  const movies =
    country === "viet-nam"
      ? await getVietnameseProgramsAndShows(currentPage)
      : await getMoviesByType("tv-shows", currentPage, country || undefined, 24);

  const buildHref = (nextCountry: string, page: number) => {
    const params = new URLSearchParams();
    if (nextCountry) params.set("country", nextCountry);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `/tv-shows?${qs}` : "/tv-shows";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-6 sm:mb-8 border-b border-white/10 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Radio className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
                  TV Shows &amp; Gameshow
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  1080p Vietsub
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Chương trình thực tế, gameshow giải trí, show âm nhạc và truyền hình mới nhất
              </p>
            </div>
          </div>

          <Link
            href="/viet-nam"
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 transition-colors"
          >
            Kho Phim &amp; Show Việt Nam →
          </Link>
        </div>

        {/* Country Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {COUNTRY_FILTERS.map((item) => {
            const isActive = item.slug === country;
            return (
              <Link
                key={item.slug || "all"}
                href={buildHref(item.slug, 1)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-amber-500 text-black shadow-md shadow-amber-500/25"
                    : "bg-zinc-900 text-zinc-300 hover:text-white border border-white/10 hover:bg-zinc-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {movies.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-white/5 space-y-3">
          <p className="text-sm font-bold text-white">Không có chương trình nào ở trang này</p>
          <Link
            href="/viet-nam?tab=show"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors"
          >
            Khám phá Show &amp; Phim Việt Nam
          </Link>
        </div>
      ) : (
        <div
          className={
            country === "viet-nam"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4"
          }
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              variant={country === "viet-nam" ? "landscape" : "portrait"}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-10 flex items-center justify-center gap-3">
        {currentPage > 1 && (
          <Link
            href={buildHref(country, currentPage - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 text-xs font-bold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Trang trước
          </Link>
        )}
        <span className="px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-white/5 text-xs font-mono text-zinc-400">
          Trang {currentPage}
        </span>
        {movies.length >= 24 && (
          <Link
            href={buildHref(country, currentPage + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 text-xs font-bold transition-colors"
          >
            Trang sau
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

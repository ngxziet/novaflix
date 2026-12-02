import Link from "next/link";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import {
  getMoviesByCountry,
  getMoviesByGenre,
  getMoviesByType,
  getVietnameseProgramsAndShows,
  getVietnameseSpotlight,
} from "@/lib/movie-service";
import MovieCard from "@/components/home/MovieCard";
import type { MovieItem } from "@/types/movie";

export const metadata = {
  title: "Kho Phim & Chương Trình Việt Nam - NovaFlix",
  description:
    "Tuyển tập phim chiếu rạp Việt Nam, phim bộ truyền hình, concert, show âm nhạc và chương trình giải trí Việt Nam chuẩn 1080p.",
};

export const revalidate = 300;

interface PageProps {
  searchParams: Promise<{ tab?: string; page?: string }>;
}

const TABS = [
  { id: "tat-ca", label: "Tất cả Phim & Show VN" },
  { id: "show", label: "Show & Chương Trình" },
  { id: "chieu-rap", label: "Chiếu Rạp VN" },
  { id: "phim-bo", label: "Phim Bộ VN" },
  { id: "hai-huoc", label: "Hài & Giải Trí" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default async function VietnamVaultPage({ searchParams }: PageProps) {
  const { tab: rawTab, page: rawPage } = await searchParams;
  const activeTab: TabId = TABS.some((t) => t.id === rawTab) ? (rawTab as TabId) : "tat-ca";
  const currentPage = Math.max(1, Number.parseInt(rawPage || "1", 10) || 1);

  let movies: MovieItem[] = [];
  switch (activeTab) {
    case "show":
      movies = await getVietnameseProgramsAndShows(currentPage);
      break;
    case "chieu-rap":
      movies = await getMoviesByType("phim-chieu-rap", currentPage, "viet-nam", 24);
      break;
    case "phim-bo":
      movies = await getMoviesByType("phim-bo", currentPage, "viet-nam", 24);
      break;
    case "hai-huoc":
      movies = await getMoviesByGenre("hai-huoc", currentPage, "viet-nam", 24);
      break;
    default:
      movies =
        currentPage === 1
          ? await getVietnameseSpotlight()
          : await getMoviesByCountry("viet-nam", currentPage, 24);
      break;
  }

  const buildHref = (tab: TabId, page: number) => {
    const params = new URLSearchParams();
    if (tab !== "tat-ca") params.set("tab", tab);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `/viet-nam?${qs}` : "/viet-nam";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-6 sm:mb-8 border-b border-white/10 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-600/20 text-red-500 border border-red-500/30">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
                  Kho Phim &amp; Show Việt Nam
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                  1080p Full HD
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Phim chiếu rạp, phim bộ truyền hình, concert, show âm nhạc và giải trí Việt Nam
              </p>
            </div>
          </div>

          <Link
            href="/tv-shows"
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 transition-colors"
          >
            Xem thêm TV Shows &amp; Gameshow →
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <Link
                key={tab.id}
                href={buildHref(tab.id, 1)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                    : "bg-zinc-900 text-zinc-300 hover:text-white border border-white/10 hover:bg-zinc-800"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Movies Grid */}
      {movies.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-white/5 space-y-3">
          <p className="text-sm font-bold text-white">Chưa có thêm nội dung ở trang này</p>
          <Link
            href={buildHref(activeTab, 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors"
          >
            Quay lại trang đầu
          </Link>
        </div>
      ) : (
        <div
          className={
            activeTab === "show"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4"
          }
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              variant={activeTab === "show" ? "landscape" : "portrait"}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-10 flex items-center justify-center gap-3">
        {currentPage > 1 && (
          <Link
            href={buildHref(activeTab, currentPage - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 text-xs font-bold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Trang trước
          </Link>
        )}
        <span className="px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-white/5 text-xs font-mono text-zinc-400">
          Trang {currentPage}
        </span>
        {movies.length >= 12 && (
          <Link
            href={buildHref(activeTab, currentPage + 1)}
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

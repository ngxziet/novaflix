"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Film, Search, Bookmark, Tv, Clapperboard, MonitorPlay, Sparkles, Radio } from "lucide-react";
import InstallAppButton from "./InstallAppButton";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenSearch = () => {
    window.dispatchEvent(new CustomEvent("open-search-modal"));
  };

  const navLinks = [
    { href: "/", label: "Trang Chủ", icon: Film },
    { href: "/movies", label: "Phim Lẻ", icon: Clapperboard },
    { href: "/series", label: "Phim Bộ", icon: Tv },
    { href: "/viet-nam", label: "Show & Phim VN", icon: Sparkles },
    { href: "/tv-shows", label: "TV Shows", icon: Radio },
    { href: "/anime", label: "Hoạt Hình", icon: MonitorPlay },
    { href: "/my-vault", label: "Kho Phim", icon: Bookmark },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07080b]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-2.5"
          : "bg-gradient-to-b from-[#07080b]/95 via-[#07080b]/70 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex min-w-0 items-center gap-4 xl:gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform flex-shrink-0">
              <Film className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-wider text-white flex items-center gap-1.5 leading-none">
                NOVA<span className="text-red-500">FLIX</span>
                <span className="hidden min-[375px]:inline text-[9px] font-semibold tracking-widest px-1.5 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                  1080p
                </span>
              </span>
              <span className="text-[8px] text-zinc-400 tracking-wider font-mono">CINEMA</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex min-w-0 flex-nowrap items-center gap-0.5 xl:gap-1 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "text-white bg-white/15 shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
          <InstallAppButton />
          <button
            onClick={handleOpenSearch}
            className="flex h-11 lg:h-9 items-center gap-2 px-3 xl:px-3.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 text-xs font-semibold transition-all cursor-pointer shadow-sm"
            title="Tìm kiếm phim (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span className="hidden sm:inline lg:hidden xl:inline whitespace-nowrap">Tìm kiếm phim...</span>
            <kbd className="hidden md:inline text-[9px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/10">⌘K</kbd>
          </button>
        </div>
      </div>
    </header>
  );
}

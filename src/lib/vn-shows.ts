import https from "node:https";
import { unstable_cache } from "next/cache";
import type { Episode, MovieDetail, MovieItem } from "@/types/movie";

interface CuratedVnShowConfig {
  slug: string;
  playlistId: string;
  coverVideoId: string;
  title: string;
  originalTitle: string;
  overview: string;
  releaseYear: number;
  rating: number;
  genres: string[];
  producer: string;
  cast: string[];
  keywords: string[];
}

export const VN_SHOW_CATALOG: CuratedVnShowConfig[] = [
  {
    slug: "show-gia-dinh-haha",
    playlistId: "PLt3LgMEKzFxz_bKONMLhVVhqGkvgmz0rY",
    coverVideoId: "C3IsbH9A750",
    title: "Gia Đình Haha - Những Ngày Trời Bao La",
    originalTitle: "YeaH1 Show • VTV3",
    overview:
      "Chương trình truyền hình thực tế chữa lành đưa Jun Phạm, Bùi Công Nam, Rhymastic, Duy Khánh và Ngọc Thanh Tâm về các vùng quê, làng nghề truyền thống cùng sinh sống, lao động và gắn kết với người dân bản địa.",
    releaseYear: 2025,
    rating: 9.4,
    genres: ["Show Thực Tế", "Chữa Lành", "Giải Trí"],
    producer: "YeaH1 Show",
    cast: ["Jun Phạm", "Bùi Công Nam", "Rhymastic", "Duy Khánh", "Ngọc Thanh Tâm"],
    keywords: ["gia dinh haha", "haha farmer", "yeah1", "chua lanh", "ban lien"],
  },
  {
    slug: "show-gia-dinh-haha-lam-lanh",
    playlistId: "PLt3LgMEKzFxweoH03Sw6sbIBEskHgWUiQ",
    coverVideoId: "IDJi0SWLvco",
    title: "Gia Đình Haha: Thước Phim Làm Lành",
    originalTitle: "YeaH1 Show • Ngoại truyện & Hậu trường",
    overview:
      "Tuyển tập những thước phim làm lành, hậu trường đặc biệt và các khoảnh khắc đời thường ấm áp của dàn cast Gia Đình Haha.",
    releaseYear: 2025,
    rating: 9.1,
    genres: ["Show Thực Tế", "Hậu Trường", "Chữa Lành"],
    producer: "YeaH1 Show",
    cast: ["Jun Phạm", "Bùi Công Nam", "Rhymastic", "Duy Khánh", "Ngọc Thanh Tâm"],
    keywords: ["gia dinh haha", "thuoc phim lam lanh", "hau truong"],
  },
  {
    slug: "show-2-ngay-1-dem-mua-4",
    playlistId: "PLY-AuYi7sTujnjUSFEFLK6a5FX_CQ7_14",
    coverVideoId: "qy49sl1EmzU",
    title: "2 Ngày 1 Đêm Việt Nam (Mùa 4)",
    originalTitle: "Đông Tây Promotion • HTV7",
    overview:
      "Show truyền hình thực tế du lịch trải nghiệm văn hóa khắp mọi miền Tổ quốc với dàn cast Trường Giang, Kiều Minh Tuấn, Ngô Kiến Huy, Lê Dương Bảo Lâm, Cris Phan và HIEUTHUHAI.",
    releaseYear: 2025,
    rating: 9.3,
    genres: ["Show Thực Tế", "Gameshow", "Hài Hước"],
    producer: "Đông Tây Promotion",
    cast: ["Trường Giang", "Kiều Minh Tuấn", "Ngô Kiến Huy", "Lê Dương Bảo Lâm", "Cris Phan", "HIEUTHUHAI"],
    keywords: ["2 ngay 1 dem", "2n1d", "hai ngay mot dem", "dong tay"],
  },
  {
    slug: "show-2-ngay-1-dem-mua-3",
    playlistId: "PLY-AuYi7sTuiekcFnXNeSR2-r_zPbuiLz",
    coverVideoId: "n6eAZ-BTzzQ",
    title: "2 Ngày 1 Đêm Việt Nam (Mùa 3)",
    originalTitle: "Chơi Không Giới Hạn - Lầy Không Điểm Dừng",
    overview:
      "Mùa 3 bùng nổ tiếng cười của 2 Ngày 1 Đêm Việt Nam với các thử thách lầy lội và hành trình khám phá ẩm thực, cảnh đẹp khắp Việt Nam.",
    releaseYear: 2024,
    rating: 9.2,
    genres: ["Show Thực Tế", "Gameshow", "Hài Hước"],
    producer: "Đông Tây Promotion",
    cast: ["Trường Giang", "Kiều Minh Tuấn", "Ngô Kiến Huy", "Lê Dương Bảo Lâm", "Cris Phan", "HIEUTHUHAI"],
    keywords: ["2 ngay 1 dem", "2n1d mua 3", "hai ngay mot dem"],
  },
  {
    slug: "show-anh-trai-vuot-ngan-chong-gai",
    playlistId: "PLt3LgMEKzFxy03fvdFk_rEtjfVJfD8pUq",
    coverVideoId: "8NbKhGsnJyI",
    title: "Anh Trai Vượt Ngàn Chông Gai",
    originalTitle: "YeaH1 Show • Full Tập Phát Sóng",
    overview:
      "33 Anh Tài hội tụ trên sân khấu âm nhạc thực tế hoành tráng, cùng nhau vượt qua giới hạn bản thân qua các công diễn bùng nổ cảm xúc.",
    releaseYear: 2024,
    rating: 9.5,
    genres: ["Âm Nhạc", "Show Thực Tế", "Trình Diễn"],
    producer: "YeaH1 Show",
    cast: ["NSND Tự Long", "Bằng Kiều", "Phan Đinh Tùng", "Jun Phạm", "SOOBIN", "Rhymastic", "Cường Seven"],
    keywords: ["anh trai vuot ngan chong gai", "atvncg", "chong gai", "anh tai"],
  },
  {
    slug: "show-anh-trai-say-hi-2025",
    playlistId: "PLxKLMN7WdG5BScv1MASDarMh12mB8tIU2",
    coverVideoId: "_Fq2eGjRnmo",
    title: "Anh Trai \"Say Hi\" 2025",
    originalTitle: "Vie Channel • Sức Mạnh Nguyên Bản",
    overview:
      "Sân chơi âm nhạc thực tế quy tụ dàn nghệ sĩ trẻ tài năng với những màn trình diễn sáng tạo, kịch tính qua từng vòng Live Stage.",
    releaseYear: 2025,
    rating: 9.2,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "Vie Channel",
    cast: ["Trấn Thành", "Dàn Anh Trai Say Hi"],
    keywords: ["anh trai say hi", "atsh", "say hi 2025"],
  },
  {
    slug: "show-em-xinh-say-hi-2025",
    playlistId: "PLxKLMN7WdG5D1LrbMdeJMn_fL9FrQbJ6V",
    coverVideoId: "xYVBn71XLJM",
    title: "Em Xinh \"Say Hi\" 2025",
    originalTitle: "Vie Channel • Sân Chơi Âm Nhạc Thực Tế",
    overview:
      "Chương trình âm nhạc thực tế dành cho thế hệ nữ nghệ sĩ trẻ Việt Nam với những sân khấu dàn dựng công phu và vũ đạo bùng nổ.",
    releaseYear: 2025,
    rating: 9.0,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "Vie Channel",
    cast: ["Trấn Thành", "Dàn Em Xinh Say Hi"],
    keywords: ["em xinh say hi", "say hi"],
  },
  {
    slug: "show-chi-dep-dap-gio-2024",
    playlistId: "PLt3LgMEKzFxz2EslvirjbydcPyz_MZErF",
    coverVideoId: "jKuFElu73ow",
    title: "Chị Đẹp Đạp Gió 2024",
    originalTitle: "YeaH1 Show • VTV3",
    overview:
      "Hành trình rực rỡ của 30 nữ nghệ sĩ bản lĩnh trên sân khấu âm nhạc, vũ đạo và tinh thần đồng đội bền bỉ.",
    releaseYear: 2024,
    rating: 9.0,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "YeaH1 Show",
    cast: ["Mỹ Linh", "Thu Phương", "Minh Hằng", "Tóc Tiên", "Ngọc Thanh Tâm"],
    keywords: ["chi dep dap gio", "chi dep 2024", "dap gio"],
  },
  {
    slug: "show-chi-dep-dap-gio-re-song-2023",
    playlistId: "PLt3LgMEKzFxxvhzWqiZPdQsr84wrtmK1A",
    coverVideoId: "1imxdiT-W7c",
    title: "Chị Đẹp Đạp Gió Rẽ Sóng 2023",
    originalTitle: "YeaH1 Show • Mùa 1",
    overview:
      "Mùa đầu tiên đầy cảm xúc quy tụ 30 nữ nghệ sĩ hàng đầu Vbiz cùng tỏa sáng trên sân khấu công diễn.",
    releaseYear: 2023,
    rating: 8.9,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "YeaH1 Show",
    cast: ["Mỹ Linh", "Hồng Nhung", "Lệ Quyên", "Thu Phương", "Trang Pháp", "Diệp Lâm Anh"],
    keywords: ["chi dep dap gio re song", "chi dep mua 1"],
  },
  {
    slug: "show-running-man-vietnam-mua-3",
    playlistId: "PLxNMBnO9F8FOdZR7YLDrrT0bk3WaYyApf",
    coverVideoId: "pMp6dAlTXT0",
    title: "Running Man Vietnam Mùa 3 - Chạy Ngay Đi",
    originalTitle: "Forest Studio • HTV7",
    overview:
      "Sự trở lại đầy kịch tính của Running Man Vietnam với các màn xé bảng tên cân não, truy tìm gián điệp và những cuộc rượt đuổi hài hước.",
    releaseYear: 2025,
    rating: 9.1,
    genres: ["Gameshow", "Show Thực Tế", "Hài Hước"],
    producer: "Forest Studio",
    cast: ["Trấn Thành", "Ninh Dương Lan Ngọc", "Liên Bỉnh Phát", "Anh Tú Atus", "Quân A.P", "Quang Tuấn"],
    keywords: ["running man vietnam", "chay ngay di", "chay di cho chi", "xe bang ten"],
  },
  {
    slug: "show-running-man-choi-la-chay",
    playlistId: "PLy_TpcUT2LZudSfA-V7tyV4ntlm706Lnb",
    coverVideoId: "78CYeLFAIiQ",
    title: "Running Man Việt Nam - Chơi Là Chạy",
    originalTitle: "Đông Tây Promotion • Mùa 2",
    overview:
      "Những màn rượt đuổi xé bảng tên kịch tính và thử thách vận động hài hước của dàn cast Chơi Là Chạy.",
    releaseYear: 2021,
    rating: 8.8,
    genres: ["Gameshow", "Show Thực Tế", "Hài Hước"],
    producer: "Đông Tây Promotion",
    cast: ["Trường Giang", "Ninh Dương Lan Ngọc", "Ngô Kiến Huy", "Jun Phạm", "Karik", "Thúy Ngân"],
    keywords: ["running man", "choi la chay", "chay di cho chi"],
  },
  {
    slug: "show-sao-nhap-ngu-2025",
    playlistId: "PLC_d5n_vB0Cq3f_8Fj98GNIcl7l7tnjAp",
    coverVideoId: "EXVGgPOR2IA",
    title: "Sao Nhập Ngũ 2025 - Khi Tổ Quốc Gọi Tên",
    originalTitle: "Viettel Media • QPVN",
    overview:
      "Các nghệ sĩ trải nghiệm môi trường quân ngũ kỷ luật thép với những bài huấn luyện thực chiến căng thẳng nhưng giàu tình đồng đội.",
    releaseYear: 2025,
    rating: 9.2,
    genres: ["Show Thực Tế", "Trải Nghiệm"],
    producer: "Viettel Media",
    cast: ["Độ Mixi", "Tim", "Bình An", "Diệu Nhi", "Hậu Hoàng", "Chi Pu"],
    keywords: ["sao nhap ngu", "khi to quoc goi ten", "quan doi"],
  },
  {
    slug: "show-sao-nhap-ngu-2024",
    playlistId: "PLC_d5n_vB0CoI8qgSX7mPMpAC_nlcbf57",
    coverVideoId: "g6zdvqqblWU",
    title: "Sao Nhập Ngũ 2024 - Gót Hồng Trên Lửa Đạn",
    originalTitle: "Viettel Media • QPVN",
    overview:
      "Hành trình vượt qua thử thách khắc nghiệt trên thao trường của dàn nghệ sĩ nữ trong mùa Sao Nhập Ngũ 2024.",
    releaseYear: 2024,
    rating: 8.9,
    genres: ["Show Thực Tế", "Trải Nghiệm"],
    producer: "Viettel Media",
    cast: ["Phương Anh Đào", "Uyển Ân", "Mie", "Jun Vũ", "MisThy", "Pháo"],
    keywords: ["sao nhap ngu 2024", "got hong tren lua dan"],
  },
  {
    slug: "show-rap-viet-2024",
    playlistId: "PLxKLMN7WdG5DocrGKzZNI2Ol6f-yMi0IH",
    coverVideoId: "cWcPlbQ6G9U",
    title: "Rap Việt 2024 (Mùa 4)",
    originalTitle: "Vie Channel • HTV2",
    overview:
      "Cuộc đua rap bùng nổ với loạt tiết mục đối đầu, bứt phá và chung kết mãn nhãn từ các thí sinh và huấn luyện viên hàng đầu.",
    releaseYear: 2024,
    rating: 9.0,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "Vie Channel",
    cast: ["Trấn Thành", "Karik", "Suboi", "BigDaddy", "B Ray", "Thai VG"],
    keywords: ["rap viet", "rap viet 2024", "rap viet mua 4"],
  },
  {
    slug: "show-tan-binh-toan-nang",
    playlistId: "PLkdwPUk2nejAsI3DcmBXdLg1dv1M0XhrL",
    coverVideoId: "KQQPuP-2Tgs",
    title: "Tân Binh Toàn Năng",
    originalTitle: "YeaH1 ONE • Show Sống Còn",
    overview:
      "Hành trình đào tạo và tranh tài khốc liệt của các thực tập sinh trẻ hướng tới đội hình nhóm nhạc thế hệ mới.",
    releaseYear: 2025,
    rating: 8.8,
    genres: ["Âm Nhạc", "Show Thực Tế"],
    producer: "YeaH1 ONE",
    cast: ["Tóc Tiên", "Kay Trần", "SOOBIN", "Các Tân Binh"],
    keywords: ["tan binh toan nang", "yeah1"],
  },
  {
    slug: "show-bo-oi-minh-di-dau-the-2025",
    playlistId: "PLLg_kRqp4Dpq0Gd1snNkyj5FF7hFIpGku",
    coverVideoId: "gPv2ph-qQiE",
    title: "Bố Ơi Mình Đi Đâu Thế 2025",
    originalTitle: "TV HUB • VTV3",
    overview:
      "Những chuyến du hành đầy tiếng cười và cảm xúc gắn kết tình cha con qua các thử thách tự lập nơi miền quê.",
    releaseYear: 2025,
    rating: 8.9,
    genres: ["Gia Đình", "Show Thực Tế", "Hài Hước"],
    producer: "TV HUB",
    cast: ["Các cặp Bố và Con"],
    keywords: ["bo oi minh di dau the", "gia dinh"],
  },
  {
    slug: "show-mai-am-gia-dinh-viet",
    playlistId: "PLDNVHSVr-vVkKKgcJr--k4Dtplx8TwHmW",
    coverVideoId: "IMVy-cwl3Zc",
    title: "Mái Ấm Gia Đình Việt",
    originalTitle: "Bee Comm Network • HTV7",
    overview:
      "Chương trình truyền hình thực tế nhân văn kết nối các nghệ sĩ cùng chung tay vượt thử thách giúp đỡ những em nhỏ có hoàn cảnh khó khăn.",
    releaseYear: 2025,
    rating: 9.3,
    genres: ["Gia Đình", "Show Thực Tế", "Nhân Văn"],
    producer: "Bee Comm Network",
    cast: ["Quyền Linh", "Dương Hồng Phúc", "Các Nghệ Sĩ Khách Mời"],
    keywords: ["mai am gia dinh viet", "thien nguyen", "gia dinh"],
  },
  {
    slug: "show-gap-nhau-cuoi-tuan",
    playlistId: "PLoE7Z98RuDIf0pLA6md6ZUSa1q6oAp6X5",
    coverVideoId: "NeTOFXZRar4",
    title: "Tuyển Chọn Gặp Nhau Cuối Tuần",
    originalTitle: "VTV SHOWS • Hài Kịch Việt Nam",
    overview:
      "Tuyển tập các tiểu phẩm hài kịch kinh điển gắn liền với ký ức khán giả Việt Nam trên sóng VTV.",
    releaseYear: 2025,
    rating: 9.0,
    genres: ["Hài Hước", "Truyền Hình VN"],
    producer: "VTV SHOWS",
    cast: ["NSƯT Xuân Bắc", "NSND Tự Long", "NSND Công Lý", "NSƯT Quang Thắng", "Vân Dung"],
    keywords: ["gap nhau cuoi tuan", "tao quan", "hai kich vtv", "xuan bac", "tu long"],
  },
  {
    slug: "show-concert-anh-trai-vuot-ngan-chong-gai",
    playlistId: "PLt3LgMEKzFxyxeZ9IWGu4LcePfaNVwjaN",
    coverVideoId: "1imxdiT-W7c",
    title: "Concert Anh Trai Vượt Ngàn Chông Gai",
    originalTitle: "YeaH1 Show • Encore Day",
    overview:
      "Trọn bộ các màn trình diễn live đỉnh cao tại đại nhạc hội Concert Anh Trai Vượt Ngàn Chông Gai.",
    releaseYear: 2025,
    rating: 9.4,
    genres: ["Âm Nhạc", "Concert"],
    producer: "YeaH1 Show",
    cast: ["33 Anh Tài"],
    keywords: ["concert chong gai", "anh trai vuot ngan chong gai concert"],
  },
  {
    slug: "show-concert-anh-trai-say-hi",
    playlistId: "PLxKLMN7WdG5Bqo79h1cak8DjodwScI0R8",
    coverVideoId: "OSeip9ufNFs",
    title: "Anh Trai \"Say Hi\" Concert",
    originalTitle: "Vie Channel • Đại Nhạc Hội",
    overview:
      "Sân khấu đại nhạc hội hoành tráng của dàn Anh Trai Say Hi với hàng chục nghìn khán giả.",
    releaseYear: 2025,
    rating: 9.1,
    genres: ["Âm Nhạc", "Concert"],
    producer: "Vie Channel",
    cast: ["Dàn Anh Trai Say Hi"],
    keywords: ["anh trai say hi concert", "concert say hi"],
  },
];

function stripVietnameseAccents(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function mapConfigToMovieItem(show: CuratedVnShowConfig): MovieItem {
  const thumb = `https://i.ytimg.com/vi/${show.coverVideoId}/maxresdefault.jpg`;
  return {
    id: show.slug,
    slug: show.slug,
    title: show.title,
    originalTitle: show.originalTitle,
    overview: show.overview,
    posterUrl: thumb,
    backdropUrl: thumb,
    releaseYear: show.releaseYear,
    rating: show.rating,
    quality: "1080p",
    duration: "Nhiều tập",
    genres: show.genres,
    country: "Việt Nam",
    isSeries: true,
    totalEpisodes: 15,
    latestEpisode: "Full HD",
  };
}

export function isCuratedVnShowSlug(slug: string): boolean {
  return VN_SHOW_CATALOG.some((show) => show.slug === slug);
}

export function getCuratedVnShowItems(): MovieItem[] {
  return VN_SHOW_CATALOG.map(mapConfigToMovieItem);
}

export function searchCuratedVnShows(keyword: string): MovieItem[] {
  const normalizedQuery = stripVietnameseAccents(keyword.trim());
  if (!normalizedQuery) return [];
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return VN_SHOW_CATALOG.filter((show) => {
    const haystack = stripVietnameseAccents(
      [
        show.title,
        show.originalTitle,
        show.overview,
        show.producer,
        ...show.genres,
        ...show.cast,
        ...show.keywords,
      ].join(" ")
    );
    return tokens.every((token) => haystack.includes(token));
  }).map(mapConfigToMovieItem);
}

interface RawPlaylistVideo {
  videoId: string;
  title: string;
  lengthText?: string;
}

function fetchHtmlWithLargeHeaders(url: string, redirectsLeft = 3): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
          "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
        },
        maxHeaderSize: 131072,
        timeout: 8000,
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirectsLeft > 0) {
          res.resume();
          resolve(fetchHtmlWithLargeHeaders(new URL(res.headers.location, url).href, redirectsLeft - 1));
          return;
        }
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("end", () => resolve(body));
      }
    );
    req.on("timeout", () => {
      req.destroy(new Error("YouTube playlist request timed out"));
    });
    req.on("error", reject);
  });
}

function parseYouTubePlaylistHtml(html: string): RawPlaylistVideo[] {
  const marker = "var ytInitialData = ";
  const start = html.indexOf(marker);
  if (start === -1) return [];
  const jsonStart = start + marker.length;
  const end = html.indexOf(";</script>", jsonStart);
  if (end === -1) return [];

  try {
    const data = JSON.parse(html.slice(jsonStart, end));
    const contents =
      data?.contents?.twoColumnBrowseResultsRenderer?.tabs?.[0]?.tabRenderer?.content?.sectionListRenderer
        ?.contents?.[0]?.itemSectionRenderer?.contents?.[0]?.playlistVideoListRenderer?.contents;

    if (!Array.isArray(contents)) return [];

    const videos: RawPlaylistVideo[] = [];
    for (const entry of contents) {
      const renderer = entry?.playlistVideoRenderer;
      if (!renderer?.videoId) continue;
      const title = Array.isArray(renderer.title?.runs)
        ? renderer.title.runs.map((r: { text?: string }) => r.text || "").join("")
        : renderer.title?.simpleText || "Tập phát sóng";
      videos.push({
        videoId: renderer.videoId,
        title,
        lengthText: renderer.lengthText?.simpleText,
      });
    }
    return videos;
  } catch {
    return [];
  }
}

async function fetchYouTubePlaylistRss(playlistId: string): Promise<RawPlaylistVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(playlistId)}`, {
      next: { revalidate: 1800 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<\/entry>/g)];
    return entries.map((match) => ({
      videoId: match[1],
      title: decodeXmlEntities(match[2]),
    }));
  } catch {
    return [];
  }
}

function extractEpisodeNumber(title: string): number | null {
  const match = title.match(/(?:tập|tap|episode|ep\.?)\s*0*(\d+)/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatEpisodeLabel(title: string, fallbackIndex: number): string {
  const tapMatch = title.match(/(?:tập|tap)\s*0*(\d+\+?|cuối)/i);
  if (tapMatch) {
    const raw = tapMatch[1];
    return raw.toLowerCase() === "cuối" ? "Tập Cuối" : `Tập ${raw}`;
  }
  const partMatch = title.match(/(?:phần|part|chặng|day)\s*0*(\d+)/i);
  if (partMatch) return `Phần ${partMatch[1]}`;
  return `Tập ${fallbackIndex + 1}`;
}

const getCachedPlaylistVideos = unstable_cache(
  async (playlistId: string): Promise<RawPlaylistVideo[]> => {
    try {
      const html = await fetchHtmlWithLargeHeaders(`https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`);
      const parsed = parseYouTubePlaylistHtml(html);
      if (parsed.length > 0) return parsed;
    } catch (error) {
      console.warn(`YouTube playlist HTML fetch fallback to RSS for ${playlistId}:`, error);
    }
    return fetchYouTubePlaylistRss(playlistId);
  },
  ["vn-show-youtube-playlist"],
  { revalidate: 1800 }
);

export async function getCuratedVnShowDetail(slug: string): Promise<MovieDetail | null> {
  const show = VN_SHOW_CATALOG.find((item) => item.slug === slug);
  if (!show) return null;

  const rawVideos = await getCachedPlaylistVideos(show.playlistId);
  const orderedVideos = [...rawVideos];
  if (orderedVideos.length >= 2) {
    const firstNum = extractEpisodeNumber(orderedVideos[0].title);
    const lastNum = extractEpisodeNumber(orderedVideos[orderedVideos.length - 1].title);
    if (firstNum !== null && lastNum !== null && firstNum > lastNum) {
      orderedVideos.reverse();
    }
  }

  const usedSlugs = new Set<string>();
  const episodes: Episode[] =
    orderedVideos.length > 0
      ? orderedVideos.map((video, index) => {
          const baseLabel = formatEpisodeLabel(video.title, index);
          let epSlug = `ep-${index + 1}-${video.videoId}`;
          if (usedSlugs.has(epSlug)) epSlug = `${epSlug}-${index}`;
          usedSlugs.add(epSlug);

          return {
            serverName: `${show.producer} (YouTube 1080p)`,
            name: baseLabel,
            slug: epSlug,
            streamUrl: `https://www.youtube.com/watch?v=${video.videoId}`,
            embedUrl: `https://www.youtube.com/embed/${video.videoId}`,
            youtubeVideoId: video.videoId,
            quality: "1080p",
          };
        })
      : [
          {
            serverName: `${show.producer} (YouTube 1080p)`,
            name: "Tập 1",
            slug: `ep-1-${show.coverVideoId}`,
            streamUrl: `https://www.youtube.com/watch?v=${show.coverVideoId}`,
            embedUrl: `https://www.youtube.com/embed/${show.coverVideoId}`,
            youtubeVideoId: show.coverVideoId,
            quality: "1080p",
          },
        ];

  const base = mapConfigToMovieItem(show);
  const similarMovies = VN_SHOW_CATALOG.filter((item) => item.slug !== show.slug)
    .slice(0, 6)
    .map(mapConfigToMovieItem);

  return {
    ...base,
    totalEpisodes: episodes.length,
    latestEpisode: episodes[episodes.length - 1]?.name || "Full HD",
    director: show.producer,
    cast: show.cast.map((name, id) => ({ id, name, character: "Thành viên / Nghệ sĩ" })),
    episodes: [
      {
        serverName: `${show.producer} (YouTube HD)`,
        serverData: episodes,
      },
    ],
    similarMovies,
  };
}

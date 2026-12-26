(() => {
  "use strict";

  const REPO = "kunichiro-art/wolf-music-releases";
  const STATIC_FEED_URL = "./releases.json";
  const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=6`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const LATEST_URL = `https://github.com/${REPO}/releases/latest`;

  const I18N = {
    vi: {
      skip: "Bỏ qua đến nội dung chính",
      nav_playground: "Thử kính lỏng",
      nav_island: "Dynamic Island",
      nav_preview: "Giao diện",
      nav_download: "Tải xuống",
      nav_features: "Tính năng",
      nav_changelog: "Phiên bản",
      nav_cta: "Tải ngay",
      loading_version: "Đang kiểm tra phiên bản mới nhất…",
      latest_badge: (tag, date) => `Phiên bản mới nhất ${tag} · ${date}`,
      fallback_badge: "Xem bản phát hành mới nhất trên GitHub",
      hero_title: "YouTube Music thuần Rust.<br>Kính lỏng bẻ cong ánh sáng.",
      hero_subtitle:
        "Biên dịch gốc bằng Rust & GPU OpenGL — không Electron, Dynamic Island kiểu iPhone không viền khi đóng cửa sổ, lời bài hát nổi, Wolf Wrapped ngoại tuyến và tự động cập nhật.",
      hero_download_loading: "Tải Wolf Music",
      hero_download_for: (os) => `Tải cho ${os}`,
      hero_try_glass: "Thử kính WebGL2 trực tiếp",
      hero_platforms_note: "Windows 10/11 (x64) · macOS 11+ (Apple Silicon & Intel) · Linux (x86_64)",
      hero_hint_ready: (name, size, tag) => `${name} · ${size} · Bản ${tag}`,
      pg_eyebrow: "WebGL2 Real-Time Optics · 7-Tap Spectral Dispersion",
      pg_title: "Cầm kéo viên kính lỏng trực tiếp",
      pg_desc:
        "Vẽ trực tiếp bằng WebGL2 (không dùng bộ lọc SVG) — kéo thanh trình phát Wolf Music lướt qua lưới ô vuông và các thẻ nhạc màu để thấy đường thẳng uốn cong, tán sắc pha lê và độ co giãn đàn hồi như giọt lỏng.",
      pg_drag_hint: "Kéo thanh kính này đi quanh khung (hoặc dùng phím mũi tên)",
      mood_studio: "Studio Grid",
      mood_vibrant: "Music Pills",
      mood_light: "Daylight",
      di_eyebrow: "iPhone-Style Dynamic Island · Close-to-Island",
      di_title: "Tương tác Dynamic Island trực tiếp",
      di_desc:
        "Rê chuột (hoặc bấm nút mở rộng) để thấy viên nang đen tuyền bung mượt thành trình phát media kiểu iPhone, kéo ngang dọc mép trên để né ứng dụng khác, đổi bài để xem sóng nhạc 6 cột hòa âm đổi màu theo ảnh bìa, và nhấp đúp để mở lại cửa sổ giả lập.",
      di_pos_left: "Trái trên",
      di_pos_center: "Giữa trên",
      di_pos_right: "Phải trên",
      di_expand_btn: "Mở rộng / Thu gọn",
      di_simulate_win: "Mô phỏng cửa sổ",
      di_close_to_island: "Bấm × thu về Island",
      di_status_closed: "Đã thu gọn thành Dynamic Island — rê chuột để mở rộng hoặc nhấp đúp để mở lại.",
      di_status_open: "Đang mở cửa sổ giả lập Wolf Music — bấm nút × để thu về Dynamic Island.",
      sc_eyebrow: "Ảnh chụp thực tế trên Desktop",
      showcase_heading: "Giao diện Wolf Music gốc bằng OpenGL",
      tab_dark: "Tối · Liquid Glass",
      tab_light: "Sáng · Crystal Glass",
      tab_compact: "Menu thu gọn",
      caption_dark: "Chế độ Tối Liquid Glass — khúc xạ thấu kính theo đường cong vành kính, phản xạ màu ảnh bìa tự nhiên.",
      caption_light: "Chế độ Sáng Crystal Glass — tự cân bằng độ sáng nền giữ chữ sắc nét, mép kính bẻ cong ảnh bìa tự nhiên.",
      caption_compact: "Thanh điều hướng thu gọn căn giữa tuyệt đối, tối ưu không gian cho album và danh sách phát.",
      dl_eyebrow: "Tải xuống chính thức",
      dl_title: "Chọn phiên bản cho máy của bạn",
      dl_recommended: "Khuyên dùng",
      dl_download: "Tải về",
      dl_sha: "SHA-256",
      dl_no_assets: "Chưa có tệp cài đặt cho hệ điều hành này ở bản phát hành mới nhất.",
      dl_error: "Không tải được danh sách tự động từ GitHub (có thể do giới hạn mạng). Bạn có thể mở trực tiếp trang phát hành bên dưới.",
      dl_open_github: "Mở GitHub Releases",
      dl_count_note: (tag, count) => `Đang hiển thị các tệp chính thức từ bản ${tag} (${count} tệp cho Windows, macOS & Linux).`,
      copy: "Sao chép",
      copied: "Đã sao chép",
      feat_eyebrow: "Kiến trúc thuần gốc",
      feat_title: "Thiết kế tinh gọn cho trải nghiệm nghe nhạc hằng ngày",
      f1_title: "Dynamic Island kiểu iPhone (0 viền)",
      f1_desc:
        "Bấm X đóng cửa sổ để thu gọn thành viên nang đen tuyền #000000 không viền Windows 11, sóng nhạc 6 cột đổi màu theo ảnh bìa, bung mượt khi rê chuột và nhấp đúp để mở lại app.",
      f2_title: "Lời bài hát nổi & Wolf Wrapped ngoại tuyến",
      f2_desc:
        "Viên nang karaoke không viền luôn nổi trên game/trình duyệt (hỗ trợ khóa xuyên chuột) cùng trang thống kê nghe nhạc Wolf Wrapped 100% offline có xuất thẻ PNG.",
      f3_title: "Rust thuần & Shader GPU Liquid Glass",
      f3_desc:
        "Không dùng Electron cồng kềnh. Wolf Music vẽ trực tiếp trên GPU OpenGL với quang học vành cung tròn, tán sắc phổ 7 điểm và tự cân bằng độ sáng nền.",
      f4_title: "Âm thanh gốc rodio & Discord RPC",
      f4_desc:
        "Giải mã âm thanh chất lượng gốc, EQ 10 băng tần, chuyển tiếp mượt (crossfade) và tích hợp sẵn Discord Rich Presence kèm ảnh bìa, thanh tiến trình live.",
      f5_title: "Tự động cập nhật & xác thực SHA-256",
      f5_desc:
        "Tự kiểm tra phiên bản mới qua CDN releases.json (không dính giới hạn GitHub API), xác thực mã băm SHA-256 và cài đè liền mạch không mất danh sách phát.",
      f6_title: "Đa nền tảng & Song ngữ Việt / Anh 100%",
      f6_desc:
        "Hỗ trợ Windows x64, macOS Apple Silicon / Intel, Linux AppImage / .deb / tarball và chuyển đổi linh hoạt giữa Tiếng Việt và English trong Cài đặt.",
      cl_eyebrow: "Lịch sử phát hành",
      cl_title: "Các bản cập nhật gần nhất",
      cl_view_all: "Mở trang Releases",
      cl_latest: "Mới nhất",
      cl_assets_count: (n) => `${n} tệp cài đặt`,
      cl_empty: "Chưa có lịch sử phát hành.",
      footer_desc: "Ứng dụng YouTube Music desktop thuần Rust với giao diện Liquid Glass.",
      win_setup_title: "Bộ cài đặt Windows (x64)",
      win_setup_desc: "Tự động cài đặt cho người dùng hiện tại, tạo lối tắt và hỗ trợ tự cập nhật 1 chạm.",
      win_port_title: "Bản Portable Windows (.zip)",
      win_port_desc: "Giải nén và chạy ngay không cần cài đặt, lưu dữ liệu ngay cạnh tệp ứng dụng.",
      mac_arm_dmg_title: "macOS Apple Silicon (.dmg)",
      mac_arm_dmg_desc: "Dành cho Mac chip M1, M2, M3, M4 — kéo thả Wolf Music vào thư mục Applications.",
      mac_intel_dmg_title: "macOS Intel (.dmg)",
      mac_intel_dmg_desc: "Dành cho máy Mac dùng bộ xử lý Intel x86_64 (macOS 11 trở lên).",
      mac_arm_zip_title: "Portable macOS Apple Silicon (.zip)",
      mac_arm_zip_desc: "Bản chạy di động cho chip M-series, lưu dữ liệu cài đặt cạnh gói .app.",
      mac_intel_zip_title: "Portable macOS Intel (.zip)",
      mac_intel_zip_desc: "Bản chạy di động cho Mac Intel x86_64.",
      lin_appimage_title: "Linux AppImage (x86_64)",
      lin_appimage_desc: "Chạy ngay trên mọi bản phân phối Linux, hỗ trợ tự động thay thế khi cập nhật.",
      lin_deb_title: "Gói Debian / Ubuntu (.deb)",
      lin_deb_desc: "Cài đặt gọn bằng apt trên Ubuntu, Debian, Linux Mint, Pop!_OS.",
      lin_tar_title: "Bản cài tiêu chuẩn (.tar.gz)",
      lin_tar_desc: "Bao gồm install.sh, biểu tượng desktop và hỗ trợ tự động cập nhật.",
      lin_port_title: "Bản Portable Linux (.tar.gz)",
      lin_port_desc: "Giải nén và chạy trực tiếp, giữ toàn bộ dữ liệu trong cùng thư mục.",
      note_windows_title: "Hướng dẫn nhanh cho Windows",
      note_windows_desc:
        "Nếu Windows SmartScreen hiện cảnh báo cho bản mới phát hành, bấm “More info” (Thông tin thêm) → “Run anyway” (Vẫn chạy). Sau khi cài, Wolf Music sẽ tự động kiểm tra và cập nhật các bản sau.",
      note_macos_title: "Lưu ý lần mở đầu tiên trên macOS",
      note_macos_desc:
        "Vì bản build ký tự cấp (ad-hoc), nếu macOS báo không xác minh được nhà phát triển, hãy kéo Wolf Music vào Applications rồi chạy lệnh sau trong Terminal 1 lần:",
      note_linux_title: "Chạy nhanh AppImage hoặc cài gói .deb trên Linux",
      note_linux_desc: "Cấp quyền thực thi cho AppImage trước khi chạy, hoặc cài gói .deb bằng sudo apt install ./wolf-music_*.deb:",
    },
    en: {
      skip: "Skip to main content",
      nav_playground: "Try Glass",
      nav_island: "Dynamic Island",
      nav_preview: "Interface",
      nav_download: "Download",
      nav_features: "Features",
      nav_changelog: "Releases",
      nav_cta: "Download",
      loading_version: "Checking latest release…",
      latest_badge: (tag, date) => `Latest release ${tag} · ${date}`,
      fallback_badge: "View latest releases on GitHub",
      hero_title: "Native Rust YouTube Music.<br>Glass that truly bends the light.",
      hero_subtitle:
        "Compiled natively in Rust & OpenGL — zero Electron, borderless iPhone-style Dynamic Island on close, floating karaoke lyrics, offline Wolf Wrapped, and verified auto-updates.",
      hero_download_loading: "Download Wolf Music",
      hero_download_for: (os) => `Download for ${os}`,
      hero_try_glass: "Try live WebGL2 glass",
      hero_platforms_note: "Windows 10/11 (x64) · macOS 11+ (Apple Silicon & Intel) · Linux (x86_64)",
      hero_hint_ready: (name, size, tag) => `${name} · ${size} · Release ${tag}`,
      pg_eyebrow: "WebGL2 Real-Time Optics · 7-Tap Spectral Dispersion",
      pg_title: "Grab and drag the Liquid Glass pill",
      pg_desc:
        "Rendered directly in WebGL2 (zero SVG filter artifacts) — slide the Wolf Music player over the grid and vibrant music pills to see circular-bezel bending, 7-tap dispersion, and elastic gel pull.",
      pg_drag_hint: "Drag this glass pill around the stage (or use arrow keys)",
      mood_studio: "Studio Grid",
      mood_vibrant: "Music Pills",
      mood_light: "Daylight",
      di_eyebrow: "iPhone-Style Dynamic Island · Close-to-Island",
      di_title: "Try the interactive Dynamic Island",
      di_desc:
        "Hover (or press Expand) to morph the pitch-black pill into an iPhone-style media card, drag horizontally along the top edge, switch tracks to watch the 6-bar waveform adapt to cover colors, and double-click to reopen the mock window.",
      di_pos_left: "Top left",
      di_pos_center: "Top center",
      di_pos_right: "Top right",
      di_expand_btn: "Expand / Collapse",
      di_simulate_win: "Simulate window",
      di_close_to_island: "Click × to collapse",
      di_status_closed: "Collapsed into Dynamic Island — hover to expand or double-click to reopen.",
      di_status_open: "Simulated Wolf Music window open — click × to collapse into Dynamic Island.",
      sc_eyebrow: "Real Desktop Captures",
      showcase_heading: "Native OpenGL Wolf Music Interface",
      tab_dark: "Dark · Liquid Glass",
      tab_light: "Light · Crystal Glass",
      tab_compact: "Compact Rail",
      caption_dark: "Dark Liquid Glass — circular-bezel optical refraction with artwork-tinted specular rims.",
      caption_light: "Light Crystal Glass — adaptive backdrop luminance keeps icons sharp while covers bend cleanly through the rim.",
      caption_compact: "Centered compact sidebar rail maximizing room for albums and playlists.",
      dl_eyebrow: "Official builds",
      dl_title: "Choose the package for your system",
      dl_recommended: "Recommended",
      dl_download: "Download",
      dl_sha: "SHA-256",
      dl_no_assets: "No packages were found for this OS in the latest release yet.",
      dl_error: "Could not load release metadata from GitHub right now. Download directly from GitHub Releases below.",
      dl_open_github: "Open GitHub Releases",
      dl_count_note: (tag, count) => `Showing official packages from ${tag} (${count} builds across Windows, macOS & Linux).`,
      copy: "Copy",
      copied: "Copied",
      feat_eyebrow: "Native architecture",
      feat_title: "Built for speed, clarity, and daily listening",
      f1_title: "Borderless iPhone-Style Dynamic Island",
      f1_desc:
        "Closing the window collapses Wolf Music into a pitch-black #000000 pill with zero Windows 11 borders, album-colored 6-bar live waveform, smooth hover expansion, and double-click restore.",
      f2_title: "Floating Lyrics & Offline Wolf Wrapped",
      f2_desc:
        "Borderless always-on-top karaoke capsule with click-through locking, plus 100% offline Wolf Wrapped listening stats with PNG share card export.",
      f3_title: "Native Rust & GPU Liquid Glass Shaders",
      f3_desc:
        "Zero Electron overhead. Wolf Music renders optical circular-bezel refraction, 7-tap spectral dispersion, and adaptive luminance directly on OpenGL.",
      f4_title: "Native rodio Audio & Discord RPC",
      f4_desc:
        "Direct decoding with a 10-band equalizer, smooth crossfade, and built-in Discord Rich Presence with live artwork and progress bar.",
      f5_title: "Auto-Updates & SHA-256 Verification",
      f5_desc:
        "Fast CDN releases.json feed (no GitHub API rate limits), background downloads, SHA-256 digest verification, and seamless in-place upgrades.",
      f6_title: "Cross-Platform & Bilingual EN / VI",
      f6_desc:
        "Official installers and portable packages for Windows x64, Apple Silicon & Intel Macs, and Linux — localized 100% in English and Vietnamese.",
      cl_eyebrow: "Release history",
      cl_title: "Recent updates",
      cl_view_all: "View on GitHub",
      cl_latest: "Latest",
      cl_assets_count: (n) => `${n} packages`,
      cl_empty: "No releases published yet.",
      footer_desc: "Native Rust YouTube Music desktop player with GPU Liquid Glass UI.",
      win_setup_title: "Windows Installer (x64)",
      win_setup_desc: "Per-user installer with Start menu shortcuts and seamless background auto-updates.",
      win_port_title: "Windows Portable (.zip)",
      win_port_desc: "Extract and run anywhere without installing; keeps app data beside the binary.",
      mac_arm_dmg_title: "macOS Apple Silicon (.dmg)",
      mac_arm_dmg_desc: "For M1, M2, M3 & M4 Macs — drag Wolf Music into Applications.",
      mac_intel_dmg_title: "macOS Intel (.dmg)",
      mac_intel_dmg_desc: "For x86_64 Intel Macs running macOS 11 or later.",
      mac_arm_zip_title: "macOS Apple Silicon Portable (.zip)",
      mac_arm_zip_desc: "Self-contained portable bundle for Apple Silicon Macs.",
      mac_intel_zip_title: "macOS Intel Portable (.zip)",
      mac_intel_zip_desc: "Self-contained portable bundle for Intel Macs.",
      lin_appimage_title: "Linux AppImage (x86_64)",
      lin_appimage_desc: "Runs across distributions with built-in self-update support.",
      lin_deb_title: "Debian / Ubuntu Package (.deb)",
      lin_deb_desc: "Native .deb package for Ubuntu, Debian, Linux Mint, and Pop!_OS.",
      lin_tar_title: "Standard Archive (.tar.gz)",
      lin_tar_desc: "Includes install.sh, desktop entry, icon, and auto-updates.",
      lin_port_title: "Linux Portable (.tar.gz)",
      lin_port_desc: "Extract and run directly with portable data storage.",
      note_windows_title: "Quick tip for Windows",
      note_windows_desc:
        "If Windows SmartScreen prompts on a fresh build, click “More info” → “Run anyway”. Once installed, Wolf Music checks and applies future updates automatically.",
      note_macos_title: "First launch on macOS",
      note_macos_desc:
        "Builds are ad-hoc signed. If macOS Gatekeeper warns on first launch, drag Wolf Music to Applications and run this command once in Terminal:",
      note_linux_title: "Running AppImage or .deb on Linux",
      note_linux_desc: "Make the AppImage executable before launching, or install the .deb with sudo apt install ./wolf-music_*.deb:",
    },
  };

  const PREVIEW_META = {
    dark: {
      src: "assets/preview-dark.jpg",
      captionKey: "caption_dark",
      altVi: "Giao diện Wolf Music chế độ tối với quang học kính lỏng Liquid Glass",
      altEn: "Wolf Music dark Liquid Glass interface",
    },
    light: {
      src: "assets/preview-light.jpg",
      captionKey: "caption_light",
      altVi: "Giao diện Wolf Music chế độ sáng với kính trong suốt tự cân bằng độ sáng",
      altEn: "Wolf Music light Crystal Glass interface",
    },
    compact: {
      src: "assets/preview-compact.jpg",
      captionKey: "caption_compact",
      altVi: "Giao diện Wolf Music với thanh điều hướng thu gọn căn giữa",
      altEn: "Wolf Music compact centered sidebar rail view",
    },
  };

  const DEMO_TRACKS = [
    { title: "Midnight Echoes", artist: "Wolf Music · WebGL2 Optics" },
    { title: "Velvet Horizon", artist: "Spatial Synth · 24-bit Lossless" },
    { title: "Crystal Rain", artist: "Acoustic Sessions · Live Mix" },
  ];

  const state = {
    lang: localStorage.getItem("wolf_lang") === "en" ? "en" : "vi",
    theme: localStorage.getItem("wolf_theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
    os: detectOS(),
    preview: "dark",
    mood: "studio",
    trackIdx: 0,
    releases: [],
    loadError: false,
    loading: true,
  };

  function detectOS() {
    const ua = navigator.userAgent || "";
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    const combined = `${plat} ${ua}`.toLowerCase();
    if (combined.includes("mac")) return "macos";
    if (combined.includes("linux") && !combined.includes("android")) return "linux";
    return "windows";
  }

  function t(key, ...args) {
    const entry = I18N[state.lang][key];
    return typeof entry === "function" ? entry(...args) : entry || key;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(state.lang === "vi" ? "vi-VN" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  }

  function classifyAsset(asset) {
    const lower = (asset.name || "").toLowerCase();
    if (lower.endsWith(".exe")) return { os: "windows", order: 1, recommended: true, titleKey: "win_setup_title", descKey: "win_setup_desc" };
    if (lower.includes("portable") && lower.endsWith(".zip") && !lower.includes("macos")) return { os: "windows", order: 2, recommended: false, titleKey: "win_port_title", descKey: "win_port_desc" };
    if (lower.includes("macos-aarch64") && lower.endsWith(".dmg")) return { os: "macos", order: 1, recommended: true, titleKey: "mac_arm_dmg_title", descKey: "mac_arm_dmg_desc" };
    if (lower.includes("macos-x86_64") && lower.endsWith(".dmg")) return { os: "macos", order: 2, recommended: false, titleKey: "mac_intel_dmg_title", descKey: "mac_intel_dmg_desc" };
    if (lower.includes("macos-aarch64") && lower.endsWith(".zip")) return { os: "macos", order: 3, recommended: false, titleKey: "mac_arm_zip_title", descKey: "mac_arm_zip_desc" };
    if (lower.includes("macos-x86_64") && lower.endsWith(".zip")) return { os: "macos", order: 4, recommended: false, titleKey: "mac_intel_zip_title", descKey: "mac_intel_zip_desc" };
    if (lower.endsWith(".appimage")) return { os: "linux", order: 1, recommended: true, titleKey: "lin_appimage_title", descKey: "lin_appimage_desc" };
    if (lower.endsWith(".deb")) return { os: "linux", order: 2, recommended: false, titleKey: "lin_deb_title", descKey: "lin_deb_desc" };
    if (lower.includes("linux") && lower.includes("portable") && lower.endsWith(".tar.gz")) return { os: "linux", order: 4, recommended: false, titleKey: "lin_port_title", descKey: "lin_port_desc" };
    if (lower.includes("linux") && lower.endsWith(".tar.gz")) return { os: "linux", order: 3, recommended: false, titleKey: "lin_tar_title", descKey: "lin_tar_desc" };
    return null;
  }

  function latestRelease() {
    return state.releases.find((r) => !r.draft && Array.isArray(r.assets) && r.assets.length > 0) || state.releases[0] || null;
  }

  function latestReleaseForOs(os) {
    return (
      state.releases.find(
        (r) =>
          !r.draft &&
          Array.isArray(r.assets) &&
          r.assets.some((a) => {
            const info = classifyAsset(a);
            return info && info.os === os;
          })
      ) || latestRelease()
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* =========================================================================
   * REAL-TIME WEBGL2 LIQUID GLASS ENGINE (Glisse / onemorethink MIT optics)
   * Circular-bezel refraction + 7-tap spectral dispersion + inner shading ring
   * + knife-edge 1.1px studio rim + cursor-leaning Fresnel + warm bottom caustic.
   * Zero SVG feImage hacks => zero HiDPI seams on any browser or OS scaling.
   * ========================================================================= */
  const VERT_SRC = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2((gl_VertexID & 1) * 2, (gl_VertexID >> 1) * 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uBg;
uniform vec2 uRes;         // canvas size in CSS px
uniform vec2 uCenter;      // glass pill center in CSS px (y-down)
uniform vec2 uHalf;        // glass pill half-width, half-height in CSS px
uniform float uRadius;     // pill corner radius in CSS px
uniform float uDpr;        // device pixel ratio
uniform vec2 uPointer;     // cursor pos in CSS px
uniform float uHasPtr;     // 1 when pointer inside stage
uniform float uLightMode;  // 1 for daylight mood, 0 for dark studio/vibrant
uniform float uStretch;    // gel drag stretch factor (0..1)
uniform vec2 uDragDir;     // normalized drag direction

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float bevelHeight(vec2 local, vec2 halfSz, float radius, float bevel) {
  float d = sdRoundBox(local, halfSz, radius);
  float x = clamp(-d / max(bevel, 1.0), 0.0, 1.0);
  // Smooth circular bevel height: h(x) = sqrt(2x - x^2)
  return sqrt(max(0.0, (2.0 - x) * x));
}

vec3 sampleBg(vec2 posCss, float lod) {
  vec2 uv = clamp(posCss / uRes, vec2(0.001), vec2(0.999));
  return textureLod(uBg, uv, lod).rgb;
}

void main() {
  // CSS-pixel coordinates (origin top-left, matching 2D canvas & DOM)
  vec2 pos = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  vec3 bg = sampleBg(pos, 0.0);

  vec2 local = pos - uCenter;
  // Subtle gel deformation while dragging
  vec2 halfSz = uHalf + vec2(uStretch * 9.0, -uStretch * 2.2);
  float r = min(uRadius, min(halfSz.x, halfSz.y));
  float dist = sdRoundBox(local, halfSz, r);

  // Soft two-layer shadow outside the glass pill
  float shadowA = 0.0;
  if (dist > -1.0) {
    float sd1 = sdRoundBox(local - vec2(0.0, 12.0), halfSz, r);
    float sd2 = sdRoundBox(local - vec2(0.0, 22.0), halfSz, r);
    float s1 = exp(-max(sd1, 0.0) * 0.085) * (uLightMode > 0.5 ? 0.14 : 0.38);
    float s2 = exp(-max(sd2, 0.0) * 0.038) * (uLightMode > 0.5 ? 0.08 : 0.24);
    shadowA = clamp(s1 + s2, 0.0, 0.55);
  }
  vec3 under = bg * (1.0 - shadowA);

  float aa = max(0.75 / max(uDpr, 1.0), 0.65);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  if (mask <= 0.001) {
    outColor = vec4(under, 1.0);
    return;
  }

  float bevel = min(26.0, min(halfSz.x, halfSz.y) * 0.78);
  float e = 1.1;
  float h = bevelHeight(local, halfSz, r, bevel);
  vec2 gradH = vec2(
    bevelHeight(local + vec2(e, 0.0), halfSz, r, bevel) - h,
    bevelHeight(local + vec2(0.0, e), halfSz, r, bevel) - h
  ) / e;
  vec3 normal = normalize(vec3(-gradH * 36.0, 1.0));
  vec2 dir = normalize(vec2(
    sdRoundBox(local + vec2(e, 0.0), halfSz, r) - dist,
    sdRoundBox(local + vec2(0.0, e), halfSz, r) - dist
  ) + 1e-6);

  // Glisse / onemorethink circular-bezel refraction + crisp optical center magnification
  float x = clamp(-dist / bevel, 0.0, 1.0);
  float pull = 26.0 * (1.0 - sqrt(max(0.0, (2.0 - x) * x)));
  float zoom = 1.075;
  vec2 base = uCenter + local / zoom - dir * pull;
  vec2 spread = dir * pull * 0.28;

  // 7-tap overlapping spectral chromatic dispersion along the curved bezel (MIT Glisse optics)
  vec3 glass;
  float spreadLen = length(spread) * uDpr;
  if (spreadLen >= 0.30) {
    float wide = max(log2(max(spreadLen / 3.4, 1.0)), 0.0);
    vec3 a = sampleBg(base + spread, wide);
    vec3 b = sampleBg(base + spread * 0.6667, wide);
    vec3 c = sampleBg(base + spread * 0.3333, wide);
    vec3 d = sampleBg(base, wide);
    vec3 f = sampleBg(base - spread * 0.3333, wide);
    vec3 g = sampleBg(base - spread * 0.6667, wide);
    vec3 k = sampleBg(base - spread, wide);
    glass = vec3(
      (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
      (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
      (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5
    );
  } else {
    // Crystal-clear sharp interior like liquidglass.onemorethink.dev (grid lines stay razor-sharp)
    glass = sampleBg(base, 0.0);
  }

  // Slight vibrancy boost inside clear crystal glass
  float luma = dot(glass, vec3(0.2126, 0.7152, 0.0722));
  glass = max(mix(vec3(luma), glass, 1.38), 0.0);

  // Subtle adaptive glass body veil so track title & controls remain effortless to read
  float interior = smoothstep(0.08, 0.88, x);
  if (uLightMode > 0.5) {
    glass = mix(glass, vec3(0.985, 0.99, 1.0), 0.16 * interior);
  } else {
    glass = mix(glass, glass * 0.76 + vec3(0.025), 0.22 * interior);
  }

  // Inner 3D shading: rim lip + deep bevel ring (exact onemorethink depth structure)
  float up = clamp(-dir.y, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float innerStr = uLightMode > 0.5 ? 0.07 : 0.14;

  float innerBand = smoothstep(bevel * -0.22, bevel * -0.025, dist);
  glass *= 1.0 - innerBand * (up * 0.9 + left * 0.55 + right * 0.3 + down * 0.15) * innerStr * 1.8;

  float hx = (dist + bevel * 0.44) / (bevel * 0.25);
  float ring = exp(-hx * hx);
  glass *= 1.0 - ring * (right * 0.75 + up * 0.5 + left * 0.4 + down * 0.25) * innerStr * 1.2;

  // Knife-edge 1.1px studio rim line + power-6 grazing Fresnel leaning toward pointer
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(1.05, 1.1 / max(uDpr, 1.0));
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.55, abs(dist + rimW * 1.5));

  vec2 studioDir = normalize(vec2(-0.55, -0.83));
  vec2 ptrDir = uHasPtr > 0.5 ? normalize((uPointer - uCenter) + 1e-4) : studioDir;
  vec2 lightDir = normalize(mix(studioDir, ptrDir, uHasPtr * 0.45));

  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float rimDir = facing * facing * 0.92 + away * away * 0.52 + 0.12;

  // Sample surrounding color outside rim for organic colored specular bounce
  vec3 envSeen = sampleBg(pos + dir * 18.0, 2.2);
  float envMax = max(envSeen.r, max(envSeen.g, envSeen.b));
  vec3 bounce = mix(vec3(1.0), envSeen / max(envMax, 1e-3), smoothstep(0.08, 0.55, envMax) * 0.55);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.5 + away * 0.65);

  // Subtle pointer caustic highlight pool when hovering directly on the pill
  float ptrGlow = 0.0;
  if (uHasPtr > 0.5) {
    float pd = length(pos - uPointer);
    ptrGlow = exp(-(pd * pd) / (135.0 * 135.0)) * 0.14;
  }

  // Warm bottom internal caustic light
  float depth = clamp(1.0 - h, 0.0, 1.0);
  vec3 caustic = vec3(1.0, 0.93, 0.86) * smoothstep(0.68, 0.98, depth) * down * (uLightMode > 0.5 ? 0.18 : 0.24);

  if (uLightMode > 0.5) {
    glass = mix(glass, vec3(1.0), clamp(rimLine * rimDir * 0.85 + fresnel * facing * 0.45 + ptrGlow, 0.0, 0.92));
    glass += caustic * 0.45;
  } else {
    glass += rimCol * (rimLine * rimDir * 0.68 + fresnel * facing * 0.36) + vec3(ptrGlow) + caustic;
  }

  // Faint outer dark contact hairline to separate glass cleanly on bright backgrounds
  float outerHair = 1.0 - smoothstep(0.0, 0.9, abs(dist + 0.3));
  glass *= 1.0 - outerHair * (uLightMode > 0.5 ? 0.14 : 0.28);

  vec3 finalCol = mix(under, clamp(glass, 0.0, 1.0), mask);
  outColor = vec4(finalCol, 1.0);
}`;

  function initWebGL2Playground() {
    const stage = document.getElementById("webgl-stage");
    const canvas = document.getElementById("liquid-canvas");
    const overlay = document.getElementById("lens-overlay");
    if (!stage || !canvas || !overlay) return;

    // Demo track buttons
    const titleEl = document.getElementById("lens-title");
    const artistEl = document.getElementById("lens-artist");
    const playBtn = document.getElementById("lens-play");
    const prevBtn = document.getElementById("lens-prev");
    const nextBtn = document.getElementById("lens-next");

    const syncTrack = () => {
      const tr = DEMO_TRACKS[state.trackIdx];
      if (titleEl) titleEl.textContent = tr.title;
      if (artistEl) artistEl.textContent = tr.artist;
    };

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        const playing = playBtn.getAttribute("aria-pressed") === "true";
        playBtn.setAttribute("aria-pressed", String(!playing));
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.trackIdx = (state.trackIdx - 1 + DEMO_TRACKS.length) % DEMO_TRACKS.length;
        syncTrack();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.trackIdx = (state.trackIdx + 1) % DEMO_TRACKS.length;
        syncTrack();
      });
    }

    // Mood switcher
    document.querySelectorAll("button[data-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mood = btn.getAttribute("data-mood") || "studio";
        stage.setAttribute("data-mood", state.mood);
        document.querySelectorAll("button[data-mood]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
          b.tabIndex = on ? 0 : -1;
        });
      });
    });

    // Interactive pill physics state
    const pill = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      stretch: 0,
      dragging: false,
      pointerId: null,
      grabOffsetX: 0,
      grabOffsetY: 0,
      ptrX: 0,
      ptrY: 0,
      hasPtr: false,
      initialized: false,
    };

    const pillSize = () => {
      const w = stage.clientWidth < 640 ? 310 : 390;
      const h = stage.clientWidth < 640 ? 62 : 68;
      return { w, h };
    };

    const clampPill = (x, y) => {
      const { w, h } = pillSize();
      const padX = w * 0.5 + 16;
      const padY = h * 0.5 + 16;
      const maxW = Math.max(padX, stage.clientWidth - padX);
      const maxH = Math.max(padY, stage.clientHeight - padY - 26);
      return {
        x: Math.max(padX, Math.min(maxW, x)),
        y: Math.max(padY, Math.min(maxH, y)),
      };
    };

    const syncOverlay = () => {
      const { w, h } = pillSize();
      overlay.style.width = `${w}px`;
      overlay.style.height = `${h}px`;
      const scaleX = 1 + pill.stretch * 0.024;
      const scaleY = 1 - pill.stretch * 0.016;
      overlay.style.transform = `translate(${(pill.x - w * 0.5).toFixed(2)}px, ${(pill.y - h * 0.5).toFixed(2)}px) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
    };

    const resetCenter = () => {
      pill.x = stage.clientWidth * 0.5;
      pill.y = stage.clientHeight * 0.5;
      pill.targetX = pill.x;
      pill.targetY = pill.y;
      pill.initialized = true;
      syncOverlay();
    };

    // Drag events on overlay AND stage
    overlay.addEventListener("pointerdown", (e) => {
      if (e.target instanceof Element && e.target.closest("button")) return;
      const sr = stage.getBoundingClientRect();
      pill.dragging = true;
      pill.pointerId = e.pointerId;
      pill.grabOffsetX = e.clientX - sr.left - pill.x;
      pill.grabOffsetY = e.clientY - sr.top - pill.y;
      overlay.classList.add("is-dragging");
      overlay.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      const sr = stage.getBoundingClientRect();
      pill.ptrX = e.clientX - sr.left;
      pill.ptrY = e.clientY - sr.top;
      pill.hasPtr = true;
      if (!pill.dragging) return;
      const next = clampPill(pill.ptrX - pill.grabOffsetX, pill.ptrY - pill.grabOffsetY);
      pill.targetX = next.x;
      pill.targetY = next.y;
    });

    stage.addEventListener("pointerleave", () => {
      pill.hasPtr = false;
    });

    const endDrag = (e) => {
      if (!pill.dragging || e.pointerId !== pill.pointerId) return;
      pill.dragging = false;
      pill.pointerId = null;
      overlay.classList.remove("is-dragging");
    };
    overlay.addEventListener("pointerup", endDrag);
    overlay.addEventListener("pointercancel", endDrag);

    overlay.addEventListener("keydown", (e) => {
      const step = 24;
      let nx = pill.targetX;
      let ny = pill.targetY;
      if (e.key === "ArrowLeft") nx -= step;
      else if (e.key === "ArrowRight") nx += step;
      else if (e.key === "ArrowUp") ny -= step;
      else if (e.key === "ArrowDown") ny += step;
      else return;
      e.preventDefault();
      const c = clampPill(nx, ny);
      pill.targetX = c.x;
      pill.targetY = c.y;
    });

    // Initialize WebGL2
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
    if (!gl) {
      overlay.classList.add("is-fallback");
      resetCenter();
      return;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      overlay.classList.add("is-fallback");
      resetCenter();
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      overlay.classList.add("is-fallback");
      resetCenter();
      return;
    }

    const loc = {
      bg: gl.getUniformLocation(prog, "uBg"),
      res: gl.getUniformLocation(prog, "uRes"),
      center: gl.getUniformLocation(prog, "uCenter"),
      half: gl.getUniformLocation(prog, "uHalf"),
      radius: gl.getUniformLocation(prog, "uRadius"),
      dpr: gl.getUniformLocation(prog, "uDpr"),
      ptr: gl.getUniformLocation(prog, "uPointer"),
      hasPtr: gl.getUniformLocation(prog, "uHasPtr"),
      lightMode: gl.getUniformLocation(prog, "uLightMode"),
      stretch: gl.getUniformLocation(prog, "uStretch"),
      dragDir: gl.getUniformLocation(prog, "uDragDir"),
    };

    const vao = gl.createVertexArray();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Offscreen 2D canvas draws crisp grid + vibrant scrolling music capsules + typography
    const bgCanvas = document.createElement("canvas");
    const bctx = bgCanvas.getContext("2d");

    const PILLS = [
      { label: "After Hours", color: "#e11d48", x: 0.14, y: 0.21, w: 182, speed: 22, studio: true },
      { label: "Deep Focus", color: "#2563eb", x: 0.44, y: 0.21, w: 168, speed: 22, studio: false },
      { label: "Golden Hour", color: "#ea580c", x: 0.74, y: 0.21, w: 184, speed: 22, studio: true },
      { label: "Spatial 24-bit", color: "#7c3aed", x: 0.96, y: 0.21, w: 190, speed: 22, studio: false },
      { label: "Midnight Synth", color: "#0284c7", x: 0.28, y: 0.50, w: 192, speed: -18, studio: true },
      { label: "Acoustic Live", color: "#059669", x: 0.56, y: 0.50, w: 186, speed: -18, studio: true },
      { label: "Liquid Glass", color: "#d97706", x: 0.84, y: 0.50, w: 174, speed: -18, studio: false },
      { label: "Chill Lo-Fi", color: "#db2777", x: 0.18, y: 0.79, w: 164, speed: 16, studio: false },
      { label: "Wolf Music", color: "#4f46e5", x: 0.46, y: 0.79, w: 172, speed: 16, studio: true },
      { label: "Hi-Res Audio", color: "#0d9488", x: 0.76, y: 0.79, w: 178, speed: 16, studio: false },
    ];

    function roundRectPath(ctx, x, y, w, h, r) {
      const rr = Math.min(r, w * 0.5, h * 0.5);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }

    function drawBackdrop(wCss, hCss, dpr, timeSec) {
      if (!bctx) return;
      const bw = Math.max(1, Math.round(wCss * dpr));
      const bh = Math.max(1, Math.round(hCss * dpr));
      if (bgCanvas.width !== bw || bgCanvas.height !== bh) {
        bgCanvas.width = bw;
        bgCanvas.height = bh;
      }

      bctx.save();
      bctx.scale(dpr, dpr);

      const isLight = state.mood === "light";
      const isVibrant = state.mood === "vibrant";

      // Base surface
      bctx.fillStyle = isLight ? "#f4f4f7" : "#0e0e10";
      bctx.fillRect(0, 0, wCss, hCss);

      // Architectural hairline square grid (crisp like liquidglass.onemorethink.dev so bevel bending pops!)
      const step = 32;
      bctx.strokeStyle = isLight ? "rgba(0, 0, 0, 0.115)" : "rgba(255, 255, 255, 0.135)";
      bctx.lineWidth = 1;
      bctx.beginPath();
      for (let gx = (wCss % step) * 0.5; gx < wCss; gx += step) {
        const px = Math.round(gx) + 0.5;
        bctx.moveTo(px, 0);
        bctx.lineTo(px, hCss);
      }
      for (let gy = (hCss % step) * 0.5; gy < hCss; gy += step) {
        const py = Math.round(gy) + 0.5;
        bctx.moveTo(0, py);
        bctx.lineTo(wCss, py);
      }
      bctx.stroke();

      // Bold editorial typography behind glass so users immediately see sharp letters bend & magnify
      bctx.textAlign = "center";
      bctx.textBaseline = "middle";
      bctx.font = `700 ${Math.round(Math.min(wCss * 0.085, 76))}px "Be Vietnam Pro", system-ui, sans-serif`;
      bctx.fillStyle = isLight ? "rgba(18, 18, 24, 0.14)" : "rgba(255, 255, 255, 0.13)";
      bctx.fillText("WOLF MUSIC · LIQUID", wCss * 0.5, hCss * 0.34);
      bctx.fillText("DRAG TO BEND LIGHT", wCss * 0.5, hCss * 0.66);

      // Vibrant scrolling capsule pills straddling the centered glass bezel right on load
      const pillH = 46;
      const span = wCss + 240;
      const pillsToDraw = isVibrant || isLight ? PILLS : PILLS.filter((p) => p.studio);

      for (let i = 0; i < pillsToDraw.length; i++) {
        const item = pillsToDraw[i];
        const rawX = ((item.x * span + timeSec * item.speed) % span + span) % span - 120;
        const py = item.y * hCss - pillH * 0.5;

        bctx.save();
        bctx.globalAlpha = isVibrant ? 0.96 : isLight ? 0.92 : 0.85;
        roundRectPath(bctx, rawX, py, item.w, pillH, pillH * 0.5);
        bctx.fillStyle = item.color;
        bctx.fill();

        // Crisp white pill label
        bctx.fillStyle = "#ffffff";
        bctx.font = '600 14px "Be Vietnam Pro", system-ui, sans-serif';
        bctx.textAlign = "center";
        bctx.textBaseline = "middle";
        bctx.fillText(item.label, rawX + item.w * 0.5, py + pillH * 0.5 + 0.5);
        bctx.restore();
      }

      // Soft radial vignette so the grid dissolves gracefully into the card edges
      const vig = bctx.createRadialGradient(wCss * 0.5, hCss * 0.5, Math.min(wCss, hCss) * 0.26, wCss * 0.5, hCss * 0.5, Math.max(wCss, hCss) * 0.64);
      if (isLight) {
        vig.addColorStop(0, "rgba(244, 244, 247, 0)");
        vig.addColorStop(1, "rgba(244, 244, 247, 0.88)");
      } else {
        vig.addColorStop(0, "rgba(14, 14, 16, 0)");
        vig.addColorStop(1, "rgba(14, 14, 16, 0.90)");
      }
      bctx.fillStyle = vig;
      bctx.fillRect(0, 0, wCss, hCss);

      bctx.restore();
    }

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastTs = performance.now();
    let clock = 0;

    function render(ts) {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!reducedMotion) clock += dt;

      const wCss = stage.clientWidth;
      const hCss = stage.clientHeight;
      if (wCss > 0 && hCss > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = Math.round(wCss * dpr);
        const ch = Math.round(hCss * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }

        if (!pill.initialized) {
          resetCenter();
        } else {
          const clamped = clampPill(pill.targetX, pill.targetY);
          pill.targetX = clamped.x;
          pill.targetY = clamped.y;
          // Spring-damper follow for liquid tactile feel
          const k = pill.dragging ? 26 : 16;
          const dx = pill.targetX - pill.x;
          const dy = pill.targetY - pill.y;
          pill.vx = dx * k;
          pill.vy = dy * k;
          pill.x += pill.vx * dt;
          pill.y += pill.vy * dt;
          const speed = Math.hypot(pill.vx, pill.vy);
          const wantStretch = pill.dragging ? Math.min(1, 0.25 + speed / 900) : Math.min(0.6, speed / 900);
          pill.stretch += (wantStretch - pill.stretch) * Math.min(1, dt * 14);
          syncOverlay();
        }

        drawBackdrop(wCss, hCss, dpr, clock);

        gl.viewport(0, 0, cw, ch);
        gl.useProgram(prog);
        gl.bindVertexArray(vao);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);
        gl.generateMipmap(gl.TEXTURE_2D);

        const { w: pw, h: ph } = pillSize();
        const spd = Math.hypot(pill.vx, pill.vy);
        gl.uniform1i(loc.bg, 0);
        gl.uniform2f(loc.res, wCss, hCss);
        gl.uniform2f(loc.center, pill.x, pill.y);
        gl.uniform2f(loc.half, pw * 0.5, ph * 0.5);
        gl.uniform1f(loc.radius, ph * 0.5);
        gl.uniform1f(loc.dpr, dpr);
        gl.uniform2f(loc.ptr, pill.ptrX, pill.ptrY);
        gl.uniform1f(loc.hasPtr, pill.hasPtr ? 1.0 : 0.0);
        gl.uniform1f(loc.lightMode, state.mood === "light" ? 1.0 : 0.0);
        gl.uniform1f(loc.stretch, pill.stretch);
        gl.uniform2f(loc.dragDir, spd > 1 ? pill.vx / spd : 1, spd > 1 ? pill.vy / spd : 0);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      window.requestAnimationFrame(render);
    }

    resetCenter();
    window.addEventListener("resize", () => {
      const c = clampPill(pill.targetX, pill.targetY);
      pill.targetX = c.x;
      pill.targetY = c.y;
      syncOverlay();
    });
    window.requestAnimationFrame(render);
  }

  /* =========================================================================
   * Theme, i18n, Showcase, GitHub Releases Downloader & Changelog
   * ========================================================================= */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#F5F5F7" : "#0B0B0B");
    localStorage.setItem("wolf_theme", state.theme);
  }

  function applyStaticCopy() {
    document.documentElement.lang = state.lang;
    const langLabel = document.getElementById("lang-label");
    if (langLabel) langLabel.textContent = state.lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (key === "hero_title") el.innerHTML = t(key);
      else el.textContent = t(key);
    });

    renderShowcase(false);
    renderHeroRelease();
    renderDownloads();
    renderChangelog();
  }

  function renderShowcase(animate) {
    const meta = PREVIEW_META[state.preview] || PREVIEW_META.dark;
    const img = document.getElementById("showcase-img");
    const cap = document.getElementById("showcase-caption");
    const panel = document.getElementById("panel-showcase");
    if (!img || !cap) return;

    document.querySelectorAll("[data-preview]").forEach((btn) => {
      const active = btn.getAttribute("data-preview") === state.preview;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      if (active && panel) panel.setAttribute("aria-labelledby", btn.id);
    });

    if (animate && img.getAttribute("src") !== meta.src) {
      img.classList.add("is-fading");
      window.setTimeout(() => {
        img.src = meta.src;
        img.alt = state.lang === "vi" ? meta.altVi : meta.altEn;
        img.classList.remove("is-fading");
      }, 110);
    } else {
      img.src = meta.src;
      img.alt = state.lang === "vi" ? meta.altVi : meta.altEn;
    }
    cap.textContent = t(meta.captionKey);
  }

  function renderHeroRelease() {
    const badgeText = document.getElementById("version-badge-text");
    const primaryBtn = document.getElementById("primary-download-btn");
    const primaryLabel = document.getElementById("primary-download-label");
    const hint = document.getElementById("primary-download-meta");
    if (!badgeText || !primaryBtn || !primaryLabel || !hint) return;

    const rel = latestRelease();
    const osRel = latestReleaseForOs(state.os);
    const osName = state.os === "macos" ? "macOS" : state.os === "linux" ? "Linux" : "Windows";

    if (state.loading) {
      badgeText.textContent = t("loading_version");
      primaryLabel.textContent = t("hero_download_for", osName);
      return;
    }

    if (!rel || state.loadError) {
      badgeText.textContent = t("fallback_badge");
      primaryBtn.href = LATEST_URL;
      primaryBtn.target = "_blank";
      primaryBtn.rel = "noopener noreferrer";
      primaryLabel.textContent = t("hero_download_for", osName);
      hint.textContent = t("hero_platforms_note");
      return;
    }

    badgeText.textContent = t("latest_badge", rel.tag_name, formatDate(rel.published_at));

    const matching = ((osRel && osRel.assets) || [])
      .map((a) => ({ asset: a, info: classifyAsset(a) }))
      .filter((x) => x.info && x.info.os === state.os)
      .sort((a, b) => a.info.order - b.info.order);

    const best = matching[0];
    if (best) {
      primaryBtn.href = best.asset.browser_download_url;
      primaryBtn.removeAttribute("target");
      primaryBtn.removeAttribute("rel");
      primaryLabel.textContent = t("hero_download_for", osName);
      hint.textContent = t("hero_hint_ready", best.asset.name, formatBytes(best.asset.size), osRel.tag_name);
    } else {
      primaryBtn.href = "#download";
      primaryBtn.removeAttribute("target");
      primaryLabel.textContent = t("hero_download_loading");
      hint.textContent = t("hero_platforms_note");
    }
  }

  function renderDownloads() {
    const grid = document.getElementById("download-grid");
    const status = document.getElementById("download-status");
    const panel = document.getElementById("os-panel");
    if (!grid || !status) return;

    document.querySelectorAll("[data-os]").forEach((btn) => {
      const active = btn.getAttribute("data-os") === state.os;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      if (active && panel) panel.setAttribute("aria-labelledby", btn.id);
    });

    renderInstallNote();
    if (state.loading) return;

    const rel = latestReleaseForOs(state.os);
    grid.innerHTML = "";

    if (!rel || state.loadError) {
      status.textContent = t("dl_error");
      const fallback = document.createElement("div");
      fallback.className = "dl-card";
      fallback.innerHTML = `
        <div>
          <h3 class="dl-card__title">${escapeHtml(t("dl_open_github"))}</h3>
          <p class="dl-card__desc">${escapeHtml(t("hero_platforms_note"))}</p>
        </div>
        <div class="dl-card__footer">
          <span class="dl-card__meta">github.com/${REPO}</span>
          <a class="dl-btn" href="${LATEST_URL}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("dl_download"))}</a>
        </div>
      `;
      grid.appendChild(fallback);
      return;
    }

    const items = (rel.assets || [])
      .map((a) => ({ asset: a, info: classifyAsset(a) }))
      .filter((x) => x.info && x.info.os === state.os)
      .sort((a, b) => a.info.order - b.info.order);

    status.textContent = t("dl_count_note", rel.tag_name, rel.assets.length);

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "dl-card";
      empty.innerHTML = `<p class="dl-card__desc">${escapeHtml(t("dl_no_assets"))}</p>`;
      grid.appendChild(empty);
      return;
    }

    items.forEach(({ asset, info }) => {
      const card = document.createElement("article");
      card.className = `dl-card${info.recommended ? " dl-card--recommended" : ""}`;
      const sha = typeof asset.digest === "string" && asset.digest.startsWith("sha256:") ? asset.digest.slice(7) : "";

      card.innerHTML = `
        <div>
          <div class="dl-card__top">
            <h3 class="dl-card__title">${escapeHtml(t(info.titleKey))}</h3>
            ${info.recommended ? `<span class="dl-card__tag">${escapeHtml(t("dl_recommended"))}</span>` : ""}
          </div>
          <p class="dl-card__desc">${escapeHtml(t(info.descKey))}</p>
        </div>
        <div>
          <div class="dl-card__file">${escapeHtml(asset.name)}</div>
          <div class="dl-card__footer">
            <span class="dl-card__meta">${escapeHtml(formatBytes(asset.size))}</span>
            <div class="dl-card__actions">
              ${sha ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(sha)}" title="SHA-256: ${escapeHtml(sha)}">${escapeHtml(t("dl_sha"))}</button>` : ""}
              <a class="dl-btn" href="${escapeHtml(asset.browser_download_url)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>${escapeHtml(t("dl_download"))}</span>
              </a>
            </div>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderInstallNote() {
    const box = document.getElementById("install-note");
    const title = document.getElementById("install-note-title");
    const desc = document.getElementById("install-note-desc");
    const cmdWrap = document.getElementById("install-note-cmd-wrap");
    const cmd = document.getElementById("install-note-cmd");
    const copyBtn = document.getElementById("copy-install-cmd");
    if (!box || !title || !desc || !cmdWrap || !cmd || !copyBtn) return;

    box.hidden = false;
    if (state.os === "macos") {
      title.textContent = t("note_macos_title");
      desc.textContent = t("note_macos_desc");
      cmd.textContent = 'xattr -dr com.apple.quarantine "/Applications/Wolf Music.app"';
      cmdWrap.hidden = false;
      copyBtn.setAttribute("data-copy", cmd.textContent);
    } else if (state.os === "linux") {
      title.textContent = t("note_linux_title");
      desc.textContent = t("note_linux_desc");
      cmd.textContent = "chmod +x wolf-music-*-linux-x86_64.AppImage && ./wolf-music-*-linux-x86_64.AppImage";
      cmdWrap.hidden = false;
      copyBtn.setAttribute("data-copy", cmd.textContent);
    } else {
      title.textContent = t("note_windows_title");
      desc.textContent = t("note_windows_desc");
      cmdWrap.hidden = true;
    }
  }

  function parseBulletLines(body) {
    if (!body) return [];
    return body
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("- ") || l.startsWith("* "))
      .map((l) => l.slice(2).trim())
      .filter((l) => l.length > 0 && !l.toLowerCase().includes("forked from"))
      .slice(0, 5);
  }

  function renderChangelog() {
    const list = document.getElementById("changelog-list");
    if (!list || state.loading) return;
    list.innerHTML = "";

    const valid = state.releases.filter((r) => !r.draft).slice(0, 4);
    if (valid.length === 0) {
      list.innerHTML = `<div class="cl-item"><p class="dl-card__desc">${escapeHtml(t("cl_empty"))}</p></div>`;
      return;
    }

    valid.forEach((rel, idx) => {
      const card = document.createElement("article");
      card.className = "cl-item";
      const bullets = parseBulletLines(rel.body);
      const notesHtml = bullets.length ? `<ul class="cl-item__notes">${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : "";

      card.innerHTML = `
        <div class="cl-item__head">
          <div class="cl-item__title-wrap">
            <a class="cl-item__tag" href="${escapeHtml(rel.html_url || RELEASES_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(rel.tag_name)}</a>
            ${idx === 0 ? `<span class="cl-item__badge">${escapeHtml(t("cl_latest"))}</span>` : ""}
          </div>
          <div class="cl-item__meta">${escapeHtml(formatDate(rel.published_at))} · ${escapeHtml(t("cl_assets_count", (rel.assets || []).length))}</div>
        </div>
        ${notesHtml}
      `;
      list.appendChild(card);
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("copied"));
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(t("copied"));
    }
  }

  function wireTablistKeyboard(containerSelector, buttonSelector, onSelect) {
    document.querySelectorAll(containerSelector).forEach((container) => {
      container.addEventListener("keydown", (e) => {
        const buttons = Array.from(container.querySelectorAll(buttonSelector));
        const idx = buttons.indexOf(document.activeElement);
        if (idx === -1) return;
        let next = idx;
        if (e.key === "ArrowRight") next = (idx + 1) % buttons.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = buttons.length - 1;
        else return;
        e.preventDefault();
        buttons[next].focus();
        onSelect(buttons[next]);
      });
    });
  }

  function compareVersionTags(a, b) {
    const parse = (tag) =>
      String(tag || "")
        .replace(/^v/i, "")
        .split("-")[0]
        .split(".")
        .map((n) => parseInt(n, 10) || 0);
    const pa = parse(a);
    const pb = parse(b);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const diff = (pb[i] || 0) - (pa[i] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  }

  async function loadReleases() {
    try {
      let data = null;
      try {
        const staticResp = await fetch(STATIC_FEED_URL, { cache: "no-cache" });
        if (staticResp.ok) {
          const parsed = await staticResp.json();
          if (Array.isArray(parsed) && parsed.length > 0) data = parsed;
        }
      } catch {
        // Fall through to GitHub REST API if static feed is unavailable.
      }
      if (!data) {
        const resp = await fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        data = await resp.json();
      }
      state.releases = Array.isArray(data)
        ? data.slice().sort((a, b) => compareVersionTags(a.tag_name, b.tag_name))
        : [];
      state.loadError = false;
    } catch {
      state.loadError = true;
    } finally {
      state.loading = false;
      renderHeroRelease();
      renderDownloads();
      renderChangelog();
    }
  }

  function init() {
    applyTheme();
    applyStaticCopy();
    initWebGL2Playground();
    initDynamicIslandPlayground();

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        applyTheme();
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "vi" ? "en" : "vi";
        localStorage.setItem("wolf_lang", state.lang);
        applyStaticCopy();
      });
    }

    document.querySelectorAll("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.preview = btn.getAttribute("data-preview") || "dark";
        renderShowcase(true);
      });
    });

    document.querySelectorAll("[data-os]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.os = btn.getAttribute("data-os") || "windows";
        renderHeroRelease();
        renderDownloads();
      });
    });

    wireTablistKeyboard(".segmented", "[data-preview]", (btn) => {
      state.preview = btn.getAttribute("data-preview") || "dark";
      renderShowcase(true);
    });

    wireTablistKeyboard(".segmented", "button[data-mood]", (btn) => {
      btn.click();
    });

    wireTablistKeyboard(".segmented", "button[data-di-pos]", (btn) => {
      btn.click();
    });

    wireTablistKeyboard(".os-tabs", "[data-os]", (btn) => {
      state.os = btn.getAttribute("data-os") || "windows";
      renderHeroRelease();
      renderDownloads();
    });

    document.addEventListener("click", (e) => {
      const target = e.target instanceof Element ? e.target.closest("[data-copy]") : null;
      if (!target) return;
      const value = target.getAttribute("data-copy");
      if (value) copyText(value);
    });

    loadReleases();
  }

  function makeCoverSvg(c1, c2, c3, motif) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="55%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/>${motif}</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const DI_TRACKS = [
    {
      title: "Come My Way",
      artist: "Sơn Tùng M-TP, Tyga",
      duration: 192,
      accent: "#ff3b5c",
      glow: "rgba(255, 59, 92, 0.28)",
      wave: ["#ff2d6a", "#ff3b5c", "#ff584d", "#ff7740", "#ff9438", "#ffb347"],
      cover: makeCoverSvg("#2a0a16", "#b81d46", "#ff6b6b", `<circle cx="60" cy="54" r="24" fill="rgba(255,255,255,0.18)"/><path d="M24 94 Q60 66 96 94 L120 120 L0 120 Z" fill="rgba(18,4,10,0.48)"/>`),
    },
    {
      title: "Midnight City",
      artist: "M83 · Hurry Up, We're Dreaming",
      duration: 243,
      accent: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.30)",
      wave: ["#6366f1", "#7c5cf6", "#8b5cf6", "#a855f7", "#c084fc", "#e879f9"],
      cover: makeCoverSvg("#120c2c", "#4338ca", "#c026d3", `<rect x="24" y="42" width="14" height="58" rx="3" fill="rgba(255,255,255,0.18)"/><rect x="46" y="28" width="18" height="72" rx="3" fill="rgba(255,255,255,0.25)"/><rect x="72" y="50" width="22" height="50" rx="3" fill="rgba(255,255,255,0.15)"/>`),
    },
    {
      title: "Golden Hour",
      artist: "JVKE · Acoustic Live Mix",
      duration: 209,
      accent: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.28)",
      wave: ["#f97316", "#fb923c", "#f59e0b", "#fbbf24", "#fde047", "#fef08a"],
      cover: makeCoverSvg("#3b1d06", "#d97706", "#fde047", `<circle cx="60" cy="56" r="28" fill="rgba(255,244,196,0.62)"/><rect y="74" width="120" height="46" fill="rgba(60,24,4,0.45)"/>`),
    },
    {
      title: "Crystal Rain",
      artist: "Wolf Music · Ambient Sessions",
      duration: 224,
      accent: "#14b8a6",
      glow: "rgba(20, 184, 166, 0.28)",
      wave: ["#0ea5e9", "#06b6d4", "#14b8a6", "#2dd4bf", "#34d399", "#6ee7b7"],
      cover: makeCoverSvg("#07222b", "#0f766e", "#38bdf8", `<circle cx="42" cy="44" r="18" fill="rgba(255,255,255,0.16)"/><circle cx="76" cy="70" r="28" fill="rgba(167,243,208,0.24)"/>`),
    },
  ];

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function initDynamicIslandPlayground() {
    const stage = document.getElementById("di-stage");
    const island = document.getElementById("di-island");
    const mockApp = document.getElementById("di-mock-app");
    const statusEl = document.getElementById("di-status");
    const tracksEl = document.getElementById("di-tracks");
    if (!stage || !island || !mockApp || !tracksEl) return;

    const compactCover = document.getElementById("di-compact-cover");
    const cover = document.getElementById("di-cover");
    const mockCover = document.getElementById("di-mock-cover");
    const titleEl = document.getElementById("di-track-title");
    const artistEl = document.getElementById("di-track-artist");
    const mockTitle = document.getElementById("di-mock-title");
    const mockArtist = document.getElementById("di-mock-artist");
    const elapsedEl = document.getElementById("di-elapsed");
    const durationEl = document.getElementById("di-duration");
    const scrub = document.getElementById("di-scrub");
    const scrubFill = document.getElementById("di-scrub-fill");
    const playBtn = document.getElementById("di-play");
    const prevBtn = document.getElementById("di-prev");
    const nextBtn = document.getElementById("di-next");
    const likeBtn = document.getElementById("di-like");
    const openBtn = document.getElementById("di-open");
    const mockClose = document.getElementById("di-mock-close");
    const mockCloseCta = document.getElementById("di-mock-close-cta");
    const toggleExpandBtn = document.getElementById("di-toggle-expand");
    const toggleWinBtn = document.getElementById("di-toggle-window");
    const waveBars = Array.from(stage.querySelectorAll(".di-wave"));

    let trackIdx = 0;
    let playing = true;
    let liked = new Set([0]);
    let elapsed = 72;
    let expanded = false;
    let pinned = false;
    let windowOpen = false;
    let xPct = 50;
    let leaveTimer = null;
    let statusTimer = null;
    let lastTs = performance.now();

    function showStatus(key) {
      if (!statusEl) return;
      statusEl.textContent = t(key);
      statusEl.hidden = false;
      window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => {
        statusEl.hidden = true;
      }, 3200);
    }

    function applyPosPreset(pos) {
      const pct = pos === "left" ? 24 : pos === "right" ? 76 : 50;
      xPct = pct;
      island.style.setProperty("--di-x", `${pct}%`);
      document.querySelectorAll("[data-di-pos]").forEach((btn) => {
        const active = btn.getAttribute("data-di-pos") === pos;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.setAttribute("tabindex", active ? "0" : "-1");
      });
    }

    function syncExpanded() {
      island.classList.toggle("is-expanded", (expanded || pinned) && !windowOpen);
    }

    function setWindowOpen(open, announce) {
      windowOpen = open;
      mockApp.hidden = !open;
      island.classList.toggle("is-hidden", open);
      if (open) {
        pinned = false;
        expanded = false;
      }
      syncExpanded();
      if (announce) showStatus(open ? "di_status_open" : "di_status_closed");
    }

    function renderTrackPills() {
      tracksEl.innerHTML = "";
      DI_TRACKS.forEach((tr, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `di-track-pill${i === trackIdx ? " is-active" : ""}`;
        btn.innerHTML = `<span class="di-track-pill__dot" style="background:${tr.accent}"></span><span>${escapeHtml(tr.title)}</span>`;
        btn.addEventListener("click", () => {
          trackIdx = i;
          elapsed = Math.min(28, tr.duration * 0.25);
          renderTrack();
        });
        tracksEl.appendChild(btn);
      });
    }

    function renderProgress() {
      const tr = DI_TRACKS[trackIdx];
      const pct = Math.max(0, Math.min(100, (elapsed / tr.duration) * 100));
      if (elapsedEl) elapsedEl.textContent = fmtSec(elapsed);
      if (durationEl) durationEl.textContent = fmtSec(tr.duration);
      if (scrubFill) scrubFill.style.transform = `translateY(-50%) scaleX(${(pct / 100).toFixed(4)})`;
      if (scrub) {
        scrub.setAttribute("aria-valuemax", String(tr.duration));
        scrub.setAttribute("aria-valuenow", String(Math.floor(elapsed)));
      }
    }

    function renderTrack() {
      const tr = DI_TRACKS[trackIdx];
      stage.style.setProperty("--di-accent", tr.accent);
      stage.style.setProperty("--di-accent-glow", tr.glow);
      if (compactCover) { compactCover.src = tr.cover; compactCover.alt = tr.title; }
      if (cover) { cover.src = tr.cover; cover.alt = tr.title; }
      if (mockCover) { mockCover.src = tr.cover; mockCover.alt = tr.title; }
      if (titleEl) titleEl.textContent = tr.title;
      if (artistEl) artistEl.textContent = tr.artist;
      if (mockTitle) mockTitle.textContent = tr.title;
      if (mockArtist) mockArtist.textContent = tr.artist;
      if (likeBtn) {
        const isLiked = liked.has(trackIdx);
        likeBtn.classList.toggle("is-liked", isLiked);
        likeBtn.setAttribute("aria-pressed", String(isLiked));
      }
      if (playBtn) playBtn.setAttribute("aria-pressed", String(playing));
      waveBars.forEach((group) => {
        Array.from(group.children).forEach((bar, i) => {
          bar.style.background = tr.wave[i] || tr.accent;
        });
      });
      renderProgress();
      renderTrackPills();
    }

    // Hover expansion with grace delay
    island.addEventListener("pointerenter", () => {
      if (windowOpen) return;
      window.clearTimeout(leaveTimer);
      expanded = true;
      syncExpanded();
    });
    island.addEventListener("pointerleave", () => {
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(() => {
        expanded = false;
        syncExpanded();
      }, 190);
    });

    // Double-click island background to reopen mock Wolf Music window
    island.addEventListener("dblclick", (e) => {
      if (e.target instanceof Element && e.target.closest("button, .di-scrub")) return;
      setWindowOpen(true, true);
    });

    // Horizontal drag along top edge to avoid overlapping other notch apps
    let dragging = false;
    let dragStartX = 0;
    let dragStartPct = 50;
    island.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || (e.target instanceof Element && e.target.closest("button, .di-scrub"))) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartPct = xPct;
      island.classList.add("is-dragging");
      island.setPointerCapture(e.pointerId);
    });
    island.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = stage.getBoundingClientRect();
      const dxPct = ((e.clientX - dragStartX) / Math.max(rect.width, 1)) * 100;
      const halfPad = Math.min(28, ((island.offsetWidth * 0.5 + 12) / Math.max(rect.width, 1)) * 100);
      xPct = Math.max(halfPad, Math.min(100 - halfPad, dragStartPct + dxPct));
      island.style.setProperty("--di-x", `${xPct.toFixed(2)}%`);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      island.classList.remove("is-dragging");
    };
    island.addEventListener("pointerup", endDrag);
    island.addEventListener("pointercancel", endDrag);

    // Controls
    playBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      playing = !playing;
      playBtn.setAttribute("aria-pressed", String(playing));
    });
    prevBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      trackIdx = (trackIdx - 1 + DI_TRACKS.length) % DI_TRACKS.length;
      elapsed = 0;
      renderTrack();
    });
    nextBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      trackIdx = (trackIdx + 1) % DI_TRACKS.length;
      elapsed = 0;
      renderTrack();
    });
    likeBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (liked.has(trackIdx)) liked.delete(trackIdx);
      else liked.add(trackIdx);
      const isLiked = liked.has(trackIdx);
      likeBtn.classList.toggle("is-liked", isLiked);
      likeBtn.setAttribute("aria-pressed", String(isLiked));
    });
    openBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      setWindowOpen(true, true);
    });
    mockClose?.addEventListener("click", () => setWindowOpen(false, true));
    mockCloseCta?.addEventListener("click", () => setWindowOpen(false, true));
    toggleExpandBtn?.addEventListener("click", () => {
      if (windowOpen) setWindowOpen(false, false);
      pinned = !pinned;
      syncExpanded();
    });
    toggleWinBtn?.addEventListener("click", () => setWindowOpen(!windowOpen, true));

    // Interactive scrub bar
    let scrubbing = false;
    function scrubTo(clientX) {
      if (!scrub) return;
      const r = scrub.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(r.width, 1)));
      elapsed = frac * DI_TRACKS[trackIdx].duration;
      renderProgress();
    }
    scrub?.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      scrubbing = true;
      scrub.classList.add("is-scrubbing");
      scrub.setPointerCapture(e.pointerId);
      scrubTo(e.clientX);
    });
    scrub?.addEventListener("pointermove", (e) => {
      if (scrubbing) scrubTo(e.clientX);
    });
    const endScrub = () => {
      if (!scrubbing) return;
      scrubbing = false;
      scrub?.classList.remove("is-scrubbing");
    };
    scrub?.addEventListener("pointerup", endScrub);
    scrub?.addEventListener("pointercancel", endScrub);

    document.querySelectorAll("[data-di-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyPosPreset(btn.getAttribute("data-di-pos") || "center");
      });
    });

    // Live 6-bar waveform + elapsed progression loop
    function tick(ts) {
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;
      const tSec = ts / 1000;
      if (playing && !scrubbing) {
        elapsed += dt;
        const dur = DI_TRACKS[trackIdx].duration;
        if (elapsed >= dur) {
          trackIdx = (trackIdx + 1) % DI_TRACKS.length;
          elapsed = 0;
          renderTrack();
        } else {
          renderProgress();
        }
      }
      waveBars.forEach((group) => {
        Array.from(group.children).forEach((bar, i) => {
          if (!playing) {
            bar.style.transform = "scaleY(0.18)";
          } else {
            const w1 = 0.5 + 0.5 * Math.sin(tSec * (4.1 + i * 0.72) + i * 1.15);
            const w2 = 0.5 + 0.5 * Math.sin(tSec * (6.9 - i * 0.45) + trackIdx * 1.7 + i * 0.6);
            const scale = 0.24 + (w1 * 0.6 + w2 * 0.4) * 0.76;
            bar.style.transform = `scaleY(${scale.toFixed(3)})`;
          }
        });
      });
      requestAnimationFrame(tick);
    }

    renderTrack();
    applyPosPreset("center");
    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

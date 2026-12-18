(() => {
  "use strict";

  const REPO = "kunichiro-art/wolf-music-releases";
  const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=6`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const LATEST_URL = `https://github.com/${REPO}/releases/latest`;

  const I18N = {
    vi: {
      skip: "Bỏ qua đến nội dung chính",
      nav_preview: "Giao diện",
      nav_download: "Tải xuống",
      nav_features: "Tính năng",
      nav_changelog: "Cập nhật",
      nav_cta: "Tải ngay",
      loading_version: "Đang kiểm tra phiên bản mới nhất…",
      latest_badge: (tag, date) => `Phiên bản mới nhất ${tag} · ${date}`,
      fallback_badge: "Xem bản phát hành mới nhất trên GitHub",
      hero_title: 'YouTube Music thuần Rust.<br>Mượt mà trong lớp kính <span class="nowrap">Liquid Glass</span>.',
      hero_subtitle:
        "Ứng dụng nghe nhạc desktop chạy trực tiếp bằng Rust & GPU OpenGL — khởi động tức thì, đồng bộ tài khoản YouTube Music, Discord Rich Presence tích hợp sẵn và tự động cập nhật.",
      hero_download_loading: "Tải Wolf Music",
      hero_download_for: (os) => `Tải cho ${os}`,
      hero_all_platforms: "Xem tất cả hệ điều hành",
      hero_platforms_note: "Hỗ trợ Windows 10/11 (x64) · macOS 11+ (Apple Silicon & Intel) · Linux (x86_64)",
      hero_hint_ready: (name, size, tag) => `${name} · ${size} · Bản ${tag}`,
      showcase_heading: "Ảnh chụp giao diện thực tế",
      tab_dark: "Tối · Liquid Glass",
      tab_light: "Sáng · Frosted Glass",
      tab_compact: "Thanh menu thu gọn",
      caption_dark: "Chế độ Tối Liquid Glass — thanh phát nhạc khúc xạ màu ảnh bìa trực tiếp bằng shader GPU.",
      caption_light: "Chế độ Sáng Frosted Glass — nền sáng dịu mắt, viền kính mờ và độ tương phản sắc nét.",
      caption_compact: "Thanh điều hướng thu gọn cân đối, giữ tối đa không gian cho danh sách phát và album.",
      dl_eyebrow: "Tải xuống trực tiếp",
      dl_title: "Chọn bản cài cho máy của bạn",
      dl_recommended: "Khuyên dùng",
      dl_download: "Tải về",
      dl_sha: "SHA-256",
      dl_no_assets: "Chưa có tệp cài đặt cho hệ điều hành này ở bản phát hành mới nhất.",
      dl_error: "Không tải được danh sách tự động từ GitHub (có thể do giới hạn mạng). Bạn có thể mở trực tiếp trang phát hành bên dưới.",
      dl_open_github: "Mở GitHub Releases",
      dl_count_note: (tag, count) => `Đang hiển thị các tệp chính thức từ bản ${tag} (${count} tệp cài đặt cho Windows, macOS & Linux).`,
      copy: "Sao chép",
      copied: "Đã sao chép",
      feat_eyebrow: "Thiết kế cho tốc độ & cảm giác dùng hằng ngày",
      feat_title: "Mọi thứ bạn cần để nghe nhạc trọn vẹn",
      f1_title: "Thuần Rust & Shader GPU Liquid Glass",
      f1_desc:
        "Không dùng Electron cồng kềnh. Wolf Music vẽ giao diện kính lỏng khúc xạ ánh sáng trực tiếp trên GPU bằng OpenGL, chiếm ít RAM và phản hồi mượt ở mọi thao tác cuộn, tìm kiếm và chuyển bài.",
      f2_title: "Âm thanh gốc & EQ 10 băng tần",
      f2_desc:
        "Giải mã âm thanh trực tiếp qua rodio với bộ cân bằng EQ 10 băng tần, chuyển tiếp mượt (crossfade), giữ cao độ khi đổi tốc độ và lời bài hát đồng bộ thời gian thực.",
      f3_title: "Discord Rich Presence tích hợp sẵn",
      f3_desc:
        "Tự động hiển thị bài hát đang phát, ảnh bìa, huy hiệu Wolf Music, thanh thời gian và nút nghe trên YouTube Music ngay khi bật app — có bản xem trước trực tiếp trong Cài đặt.",
      f4_title: "Tự động cập nhật & xác thực SHA-256",
      f4_desc:
        "Kiểm tra bản mới ngay khi khởi động hoặc bằng nút trong Cài đặt, tải nền tự động, kiểm tra mã băm SHA-256 và cài đè gọn gàng không mất dữ liệu hay playlist.",
      f5_title: "Song ngữ Tiếng Việt & English",
      f5_desc:
        "100% giao diện, cài đặt, thông báo và lời hướng dẫn được dịch đầy đủ sang Tiếng Việt và Tiếng Anh, chuyển đổi linh hoạt ngay trong Cài đặt → Chung.",
      cl_eyebrow: "Lịch sử phát hành",
      cl_title: "Các bản cập nhật gần nhất",
      cl_view_all: "Mở trang Releases",
      cl_latest: "Mới nhất",
      cl_assets_count: (n) => `${n} tệp cài đặt`,
      cl_empty: "Chưa có lịch sử phát hành.",
      footer_desc: "Ứng dụng YouTube Music desktop thuần Rust với giao diện Liquid Glass.",
      // Asset descriptions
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
      lin_deb_desc: "Cài đặt gọn bằng apt hoặc trình quản lý gói trên Ubuntu, Debian, Linux Mint, Pop!_OS.",
      lin_tar_title: "Bản cài tiêu chuẩn (.tar.gz)",
      lin_tar_desc: "Bao gồm install.sh, biểu tượng desktop và hỗ trợ tự động cập nhật.",
      lin_port_title: "Bản Portable Linux (.tar.gz)",
      lin_port_desc: "Giải nén và chạy trực tiếp, giữ toàn bộ dữ liệu trong cùng thư mục.",
      note_windows_title: "Hướng dẫn nhanh cho Windows",
      note_windows_desc:
        "Nếu Windows SmartScreen hiện cảnh báo cho bản mới phát hành, bấm “More info” (Thông tin thêm) → “Run anyway” (Vẫn chạy). Sau khi cài, Wolf Music sẽ tự động kiểm tra và cập nhật các bản sau.",
      note_macos_title: "Lưu ý lần mở đầu tiên trên macOS",
      note_macos_desc:
        "Vì bản build ký tự cấp (ad-hoc, không qua Apple Developer trả phí), nếu macOS báo không xác minh được nhà phát triển, hãy kéo Wolf Music vào Applications rồi chạy lệnh sau trong Terminal 1 lần:",
      note_linux_title: "Chạy nhanh AppImage hoặc cài gói .deb trên Linux",
      note_linux_desc: "Cấp quyền thực thi cho AppImage trước khi chạy, hoặc cài gói .deb bằng sudo apt install ./wolf-music_*.deb:",
    },
    en: {
      skip: "Skip to main content",
      nav_preview: "Preview",
      nav_download: "Download",
      nav_features: "Features",
      nav_changelog: "Releases",
      nav_cta: "Download",
      loading_version: "Checking latest release…",
      latest_badge: (tag, date) => `Latest release ${tag} · ${date}`,
      fallback_badge: "View latest releases on GitHub",
      hero_title: 'Native Rust YouTube Music.<br>Wrapped in GPU <span class="nowrap">Liquid Glass</span>.',
      hero_subtitle:
        "A fast native desktop player built with Rust & OpenGL — instant startup, full YouTube Music account sync, built-in Discord Rich Presence, and verified one-click auto-updates.",
      hero_download_loading: "Download Wolf Music",
      hero_download_for: (os) => `Download for ${os}`,
      hero_all_platforms: "All platforms",
      hero_platforms_note: "Windows 10/11 (x64) · macOS 11+ (Apple Silicon & Intel) · Linux (x86_64)",
      hero_hint_ready: (name, size, tag) => `${name} · ${size} · Release ${tag}`,
      showcase_heading: "App interface showcase",
      tab_dark: "Dark · Liquid Glass",
      tab_light: "Light · Frosted Glass",
      tab_compact: "Compact Rail",
      caption_dark: "Dark Liquid Glass mode — bottom player bar refracts album artwork live via GPU shaders.",
      caption_light: "Light Frosted Glass mode — airy translucent surfaces with crisp contrast.",
      caption_compact: "Centered compact sidebar rail maximizing space for playlists and album art.",
      dl_eyebrow: "Direct downloads",
      dl_title: "Choose the build for your system",
      dl_recommended: "Recommended",
      dl_download: "Download",
      dl_sha: "SHA-256",
      dl_no_assets: "No packages were found for this OS in the latest release yet.",
      dl_error: "Could not load release metadata from GitHub right now. You can download directly from GitHub Releases below.",
      dl_open_github: "Open GitHub Releases",
      dl_count_note: (tag, count) => `Showing official packages from ${tag} (${count} builds across Windows, macOS & Linux).`,
      copy: "Copy",
      copied: "Copied",
      feat_eyebrow: "Engineered for speed & daily listening",
      feat_title: "Everything you need, none of the bloat",
      f1_title: "Native Rust & GPU Liquid Glass Shaders",
      f1_desc:
        "Zero Electron overhead. Wolf Music renders optical glass refraction directly on the GPU with OpenGL, keeping memory low and scrolling effortlessly smooth.",
      f2_title: "Native Audio & 10-Band Equalizer",
      f2_desc:
        "Direct decoding via rodio with a 10-band EQ, smooth crossfade, pitch-preserving playback speed, and real-time synced lyrics.",
      f3_title: "Built-In Discord Rich Presence",
      f3_desc:
        "Automatically displays the current track, cover art, Wolf Music badge, live progress bar, and YouTube Music buttons — with an interactive Settings preview.",
      f4_title: "Auto-Updates & SHA-256 Verification",
      f4_desc:
        "Checks on launch or on demand in Settings, downloads in the background, verifies the SHA-256 digest, and updates cleanly without losing your library.",
      f5_title: "Full Vietnamese & English Support",
      f5_desc:
        "100% localized UI, settings, notifications, and dialogs in both Vietnamese and English — switch anytime in Settings → General.",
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
      altVi: "Giao diện Wolf Music chế độ tối với thanh phát nhạc và thanh điều hướng kính lỏng Liquid Glass",
      altEn: "Wolf Music dark Liquid Glass interface showing floating sidebar and translucent bottom player bar",
    },
    light: {
      src: "assets/preview-light.jpg",
      captionKey: "caption_light",
      altVi: "Giao diện Wolf Music chế độ sáng với kính mờ Frosted Glass",
      altEn: "Wolf Music light Frosted Glass interface",
    },
    compact: {
      src: "assets/preview-compact.jpg",
      captionKey: "caption_compact",
      altVi: "Giao diện Wolf Music với thanh điều hướng thu gọn căn giữa",
      altEn: "Wolf Music compact centered sidebar rail view",
    },
  };

  const state = {
    lang: localStorage.getItem("wolf_lang") === "en" ? "en" : "vi",
    theme: localStorage.getItem("wolf_theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
    os: detectOS(),
    preview: "dark",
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
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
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
    const name = asset.name || "";
    const lower = name.toLowerCase();
    if (lower.endsWith(".exe")) {
      return { os: "windows", order: 1, recommended: true, titleKey: "win_setup_title", descKey: "win_setup_desc" };
    }
    if (lower.includes("portable") && lower.endsWith(".zip") && !lower.includes("macos")) {
      return { os: "windows", order: 2, recommended: false, titleKey: "win_port_title", descKey: "win_port_desc" };
    }
    if (lower.includes("macos-aarch64") && lower.endsWith(".dmg")) {
      return { os: "macos", order: 1, recommended: true, titleKey: "mac_arm_dmg_title", descKey: "mac_arm_dmg_desc" };
    }
    if (lower.includes("macos-x86_64") && lower.endsWith(".dmg")) {
      return { os: "macos", order: 2, recommended: false, titleKey: "mac_intel_dmg_title", descKey: "mac_intel_dmg_desc" };
    }
    if (lower.includes("macos-aarch64") && lower.endsWith(".zip")) {
      return { os: "macos", order: 3, recommended: false, titleKey: "mac_arm_zip_title", descKey: "mac_arm_zip_desc" };
    }
    if (lower.includes("macos-x86_64") && lower.endsWith(".zip")) {
      return { os: "macos", order: 4, recommended: false, titleKey: "mac_intel_zip_title", descKey: "mac_intel_zip_desc" };
    }
    if (lower.endsWith(".appimage")) {
      return { os: "linux", order: 1, recommended: true, titleKey: "lin_appimage_title", descKey: "lin_appimage_desc" };
    }
    if (lower.endsWith(".deb")) {
      return { os: "linux", order: 2, recommended: false, titleKey: "lin_deb_title", descKey: "lin_deb_desc" };
    }
    if (lower.includes("linux") && lower.includes("portable") && lower.endsWith(".tar.gz")) {
      return { os: "linux", order: 4, recommended: false, titleKey: "lin_port_title", descKey: "lin_port_desc" };
    }
    if (lower.includes("linux") && lower.endsWith(".tar.gz")) {
      return { os: "linux", order: 3, recommended: false, titleKey: "lin_tar_title", descKey: "lin_tar_desc" };
    }
    return null;
  }

  function latestRelease() {
    // Prefer newest release that actually has downloadable assets
    return state.releases.find((r) => !r.draft && Array.isArray(r.assets) && r.assets.length > 0) || state.releases[0] || null;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#ECEAF2" : "#08070B");
    localStorage.setItem("wolf_theme", state.theme);
  }

  function applyStaticCopy() {
    document.documentElement.lang = state.lang;
    const langLabel = document.getElementById("lang-label");
    if (langLabel) langLabel.textContent = state.lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (key === "hero_title") {
        el.innerHTML = t(key);
      } else {
        el.textContent = t(key);
      }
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
      }, 120);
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

    const matching = (rel.assets || [])
      .map((a) => ({ asset: a, info: classifyAsset(a) }))
      .filter((x) => x.info && x.info.os === state.os)
      .sort((a, b) => a.info.order - b.info.order);

    const best = matching[0];
    if (best) {
      primaryBtn.href = best.asset.browser_download_url;
      primaryBtn.removeAttribute("target");
      primaryBtn.removeAttribute("rel");
      primaryLabel.textContent = t("hero_download_for", osName);
      hint.textContent = t("hero_hint_ready", best.asset.name, formatBytes(best.asset.size), rel.tag_name);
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

    const rel = latestRelease();
    grid.innerHTML = "";

    if (!rel || state.loadError) {
      status.textContent = t("dl_error");
      const fallback = document.createElement("div");
      fallback.className = "dl-card glass";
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
      empty.className = "dl-card glass";
      empty.innerHTML = `<p class="dl-card__desc">${escapeHtml(t("dl_no_assets"))}</p>`;
      grid.appendChild(empty);
      return;
    }

    items.forEach(({ asset, info }) => {
      const card = document.createElement("article");
      card.className = `dl-card glass${info.recommended ? " dl-card--recommended" : ""}`;

      const sha = typeof asset.digest === "string" && asset.digest.startsWith("sha256:")
        ? asset.digest.slice("sha256:".length)
        : "";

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
            <div class="dl-card__meta">
              <span>${escapeHtml(formatBytes(asset.size))}</span>
            </div>
            <div class="dl-card__actions">
              ${sha ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(sha)}" title="SHA-256: ${escapeHtml(sha)}">${escapeHtml(t("dl_sha"))}</button>` : ""}
              <a class="dl-btn" href="${escapeHtml(asset.browser_download_url)}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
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
      .slice(0, 6);
  }

  function renderChangelog() {
    const list = document.getElementById("changelog-list");
    if (!list || state.loading) return;
    list.innerHTML = "";

    const valid = state.releases.filter((r) => !r.draft).slice(0, 4);
    if (valid.length === 0) {
      list.innerHTML = `<div class="cl-item glass"><p class="dl-card__desc">${escapeHtml(t("cl_empty"))}</p></div>`;
      return;
    }

    valid.forEach((rel, idx) => {
      const card = document.createElement("article");
      card.className = "cl-item glass";
      const bullets = parseBulletLines(rel.body);
      const notesHtml = bullets.length
        ? `<ul class="cl-item__notes">${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : "";

      card.innerHTML = `
        <div class="cl-item__head">
          <div class="cl-item__title-wrap">
            <a class="cl-item__tag" href="${escapeHtml(rel.html_url || RELEASES_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(rel.tag_name)}</a>
            ${idx === 0 ? `<span class="cl-item__badge">${escapeHtml(t("cl_latest"))}</span>` : ""}
          </div>
          <div class="cl-item__meta">
            ${escapeHtml(formatDate(rel.published_at))} · ${escapeHtml(t("cl_assets_count", (rel.assets || []).length))}
          </div>
        </div>
        ${notesHtml}
      `;
      list.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
    const container = document.querySelector(containerSelector);
    if (!container) return;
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
  }

  async function loadReleases() {
    try {
      const resp = await fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      state.releases = Array.isArray(data) ? data : [];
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

  /**
   * Generate true analytical convex-squircle optical displacement + specular maps
   * for SVG <feDisplacementMap> Liquid Glass refraction (Chromium backdrop-filter: url(#...)).
   */
  function buildLiquidMaps(w, h, radius, bezel) {
    const disp = document.createElement("canvas");
    disp.width = w;
    disp.height = h;
    const dctx = disp.getContext("2d");

    const spec = document.createElement("canvas");
    spec.width = w;
    spec.height = h;
    const sctx = spec.getContext("2d");

    if (!dctx || !sctx) return null;

    const dImg = dctx.createImageData(w, h);
    const sImg = sctx.createImageData(w, h);
    const dd = dImg.data;
    const sd = sImg.data;

    const hw = w * 0.5;
    const hh = h * 0.5;
    const r = Math.min(radius, hw, hh);
    const bx = hw - r;
    const by = hh - r;

    for (let y = 0; y < h; y++) {
      const py = y + 0.5 - hh;
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - hw;
        const qx = Math.abs(px) - bx;
        const qy = Math.abs(py) - by;
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const dist = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;

        let nx = 0;
        let ny = 0;
        const sx = px >= 0 ? 1 : -1;
        const sy = py >= 0 ? 1 : -1;
        if (qx > 0 && qy > 0) {
          const len = Math.max(Math.hypot(qx, qy), 1e-4);
          nx = (sx * qx) / len;
          ny = (sy * qy) / len;
        } else if (qx > qy) {
          nx = sx;
        } else {
          ny = sy;
        }

        // Convex lens slope along the bezel (zero in flat center, smooth high slope near outer rim)
        const tRim = Math.max(0, Math.min(1, 1 + dist / bezel));
        const slope = Math.pow(tRim, 2.2);
        // Subtle inward droplet magnification + strong Snell edge bend
        const magX = (-px / hw) * 0.08 * (1 - slope);
        const magY = (-py / hh) * 0.08 * (1 - slope);
        const vx = Math.max(-1, Math.min(1, -nx * slope + magX));
        const vy = Math.max(-1, Math.min(1, -ny * slope + magY));

        const idx = (y * w + x) * 4;
        dd[idx] = Math.round(128 + vx * 127);
        dd[idx + 1] = Math.round(128 + vy * 127);
        dd[idx + 2] = 128;
        dd[idx + 3] = 255;

        // Opposing diagonal Fresnel specular rim highlight
        const rimMask = Math.max(0, Math.min(1, (dist + 3.2) / 3.0)) * (dist <= 0.5 ? 1 : 0);
        const topArc = Math.pow(Math.max(0, -(nx * 0.6 + ny * 0.8)), 1.6);
        const botArc = Math.pow(Math.max(0, nx * 0.6 + ny * 0.8), 1.9);
        const lum = Math.min(1, rimMask * (0.14 + 0.72 * topArc + 0.34 * botArc));
        const sv = Math.round(lum * 255);
        sd[idx] = sv;
        sd[idx + 1] = Math.min(255, Math.round(sv * 1.02));
        sd[idx + 2] = Math.min(255, Math.round(sv * 1.06));
        sd[idx + 3] = Math.round(lum * 165);
      }
    }

    dctx.putImageData(dImg, 0, 0);
    sctx.putImageData(sImg, 0, 0);
    return { dispUrl: disp.toDataURL("image/png"), specUrl: spec.toDataURL("image/png") };
  }

  function initLiquidGlass() {
    // Only Chromium-family browsers support SVG filter URLs inside backdrop-filter.
    const isChromium = Boolean(window.chrome) || /edg\/|chrome\/|chromium\//i.test(navigator.userAgent);
    const supportsUrlBackdrop =
      typeof CSS !== "undefined" &&
      CSS.supports &&
      (CSS.supports("backdrop-filter", "url(#liquid-glass-pill)") ||
        CSS.supports("-webkit-backdrop-filter", "url(#liquid-glass-pill)"));

    if (isChromium && supportsUrlBackdrop) {
      const pill = buildLiquidMaps(256, 64, 32, 20);
      const card = buildLiquidMaps(256, 192, 24, 22);
      if (pill && card) {
        const setHref = (id, url) => {
          const el = document.getElementById(id);
          if (el) {
            el.setAttribute("href", url);
            el.setAttributeNS("http://www.w3.org/1999/xlink", "href", url);
          }
        };
        setHref("lg-map-pill", pill.dispUrl);
        setHref("lg-spec-pill", pill.specUrl);
        setHref("lg-map-card", card.dispUrl);
        setHref("lg-spec-card", card.specUrl);
        document.documentElement.classList.add("has-svg-liquid");
      }
    }

    // Pointer-reactive liquid caustic sheen (skipped for reduced-motion preference)
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let activeCard = null;
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    document.addEventListener(
      "pointermove",
      (e) => {
        const el = e.target instanceof Element ? e.target.closest(".glass") : null;
        if (activeCard && activeCard !== el) {
          activeCard.style.setProperty("--glow-op", "0");
        }
        activeCard = el;
        if (!activeCard) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            if (!activeCard) return;
            const rect = activeCard.getBoundingClientRect();
            activeCard.style.setProperty("--mx", `${(lastX - rect.left).toFixed(1)}px`);
            activeCard.style.setProperty("--my", `${(lastY - rect.top).toFixed(1)}px`);
            activeCard.style.setProperty("--glow-op", "1");
          });
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      if (activeCard) {
        activeCard.style.setProperty("--glow-op", "0");
        activeCard = null;
      }
    });
  }

  function init() {
    applyTheme();
    applyStaticCopy();
    initLiquidGlass();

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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

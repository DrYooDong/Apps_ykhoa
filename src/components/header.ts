/**
 * Header Dynamic Loader & Component (header.ts)
 * Location: components/header.ts
 * CliniPortal Framework — 100% Native TypeScript Component
 */

export function renderHeaderHtml(projectRoot = './'): string {
  const root = projectRoot.endsWith('/') ? projectRoot : projectRoot + '/';

  return `
    <header class="global-header" id="siteHeader">
      <!-- TRÁI: Brand Logo & Mobile Toggle -->
      <div class="header-left">
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Mở menu điều hướng" aria-expanded="false">
          <i class="fa-solid fa-bars"></i>
        </button>

        <a href="${root}#/" class="logo-brand" title="Về Trang chủ CliniPortal">
          <div class="logo-icon-box">
            <i class="fa-solid fa-stethoscope"></i>
          </div>
          <div class="brand-text-group">
            <span class="logo-title">CliniPortal <span class="text-primary-accent">MedLens</span></span>
            <span class="brand-badge">CLINIPORTAL</span>
          </div>
        </a>
      </div>

      <!-- GIỮA: ZONE 2 — BỘ CHUYỂN ĐỔI 5 DỰ ÁN (PROJECT SWITCHER TABS) -->
      <div class="header-center">
        <nav class="header-project-switcher" id="headerProjectSwitcher" aria-label="Bộ chuyển đổi 5 dự án cốt lõi">
          <!-- 1. DocSpace Pro (Lâm sàng / Workstation) -->
          <a href="${root}#/docspace" class="project-tab-btn tab-docspace" data-project="docspace" title="DocSpace Pro — Trực ca, Phân tầng Triage, SBAR & Ca lâm sàng">
            <span class="project-tab-icon"><i class="fa-solid fa-id-badge"></i></span>
            <span class="project-tab-name">DocSpace Pro</span>
            <span class="project-tab-pill">Workstation</span>
          </a>

          <!-- 2. Basic Sciences (Cơ sở Y khoa + Dropdown Menu) -->
          <div class="header-project-dropdown-wrapper">
            <a href="${root}#/basic-medical" class="project-tab-btn tab-basic" data-project="basic" title="Cơ sở Y khoa — GP, Sinh lý, Bệnh sinh CCBS, Hóa sinh, Dịch tễ, Kháng sinh, Tiếp cận">
              <span class="project-tab-icon"><i class="fa-solid fa-dna"></i></span>
              <span class="project-tab-name">Basic Sciences</span>
              <i class="fa-solid fa-chevron-down project-dropdown-arrow" aria-hidden="true"></i>
            </a>
            <div class="project-dropdown-menu">
              <a href="${root}#/basic-medical/giai-phau-sinh-ly" class="project-dropdown-item">
                <span class="pdrop-icon">🧬</span>
                <div class="pdrop-info">
                  <strong>GP - SL</strong>
                  <span>Giải phẫu &amp; Sinh lý học</span>
                </div>
              </a>
              <a href="${root}#/basic-medical/co-che-benh-sinh" class="project-dropdown-item">
                <span class="pdrop-icon">🔬</span>
                <div class="pdrop-info">
                  <strong>CCBS - SBL</strong>
                  <span>Cơ chế bệnh sinh &amp; Sinh lý bệnh</span>
                </div>
              </a>
              <a href="${root}#/basic-medical/hoa-sinh" class="project-dropdown-item">
                <span class="pdrop-icon">🧪</span>
                <div class="pdrop-info">
                  <strong>Hóa Sinh</strong>
                  <span>Hóa sinh Y học &amp; Chuyển hóa</span>
                </div>
              </a>
              <a href="${root}#/basic-medical/dich-te-hoc" class="project-dropdown-item">
                <span class="pdrop-icon">🦠</span>
                <div class="pdrop-info">
                  <strong>Dịch Tễ</strong>
                  <span>Dịch tễ học &amp; Y tế công cộng</span>
                </div>
              </a>
              <a href="${root}#/basic-medical/khang-sinh" class="project-dropdown-item">
                <span class="pdrop-icon">🛡️</span>
                <div class="pdrop-info">
                  <strong>Kháng Sinh</strong>
                  <span>Kháng sinh học &amp; Quản lý (AMS)</span>
                </div>
              </a>
              <a href="${root}#/basic-medical/tiep-can" class="project-dropdown-item">
                <span class="pdrop-icon">🩺</span>
                <div class="pdrop-info">
                  <strong>Tiếp Cận</strong>
                  <span>Tiếp cận lâm sàng (13 chuyên khoa)</span>
                </div>
              </a>
            </div>
          </div>

          <!-- 3. Clinical Handbook (Sổ Tay Kinh Nghiệm & Đúc Kết) -->
          <a href="${root}#/clinical-handbook" class="project-tab-btn tab-handbook" data-project="handbook" title="Sổ Tay Lâm Sàng — Kinh nghiệm, Đúc kết & Cạm bẫy thực chiến theo chuyên khoa">
            <span class="project-tab-icon"><i class="fa-solid fa-book-medical"></i></span>
            <span class="project-tab-name">Clinical Handbook</span>
            <span class="project-tab-pill">Đúc Kết</span>
          </a>

          <!-- 4. EBM Suite (Y Học Chứng Cứ & Guidelines) -->
          <a href="${root}#/ebm" class="project-tab-btn tab-ebm" data-project="ebm" title="Y Học Chứng Cứ — Tháp 6S Haynes, Phác đồ Bộ Y Tế & Radar Diff">
            <span class="project-tab-icon"><i class="fa-solid fa-scale-balanced"></i></span>
            <span class="project-tab-name">EBM Suite</span>
            <span class="project-tab-pill">Chứng Cứ</span>
          </a>

          <!-- 5. CDSS Platform Suite (Hỗ Trợ Quyết Định Lâm Sàng Độc Lập) -->
          <a href="https://dryoodong.github.io/CDSS_Standalone/?theme=light" target="_blank" rel="noopener noreferrer" class="project-tab-btn tab-cdss" data-project="cdss" title="CDSS Platform Suite — Hệ Thống Hỗ Trợ Quyết Định Lâm Sàng Độc Lập">
            <span class="project-tab-icon"><i class="fa-solid fa-microchip"></i></span>
            <span class="project-tab-name">CDSS Platform</span>
            <span class="project-tab-pill">Suite</span>
          </a>
        </nav>
      </div>

      <!-- PHẢI: Search, Theme, Cheatsheets, Lock & Settings -->
      <div class="header-right">
        <div class="search-bar-container">
          <div class="search-container" id="headerSearchTrigger" role="search">
            <svg viewBox="0 0 24 24" class="search__icon" aria-hidden="true">
              <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z" />
            </svg>
            <input class="input" type="search" placeholder="Tìm kiếm hệ sinh thái…" aria-label="Tìm kiếm hệ sinh thái" />
            <kbd class="search-kbd-hint" id="searchKbdHint" title="Bấm phím Ctrl K hoặc / để tìm kiếm">Ctrl K</kbd>
            <button class="voice-search-btn" id="voiceSearchBtn" title="Tìm kiếm bằng giọng nói y khoa" aria-label="Voice Search">
              <i class="fa-solid fa-microphone"></i>
            </button>
          </div>
          <div class="search-results-dropdown" id="searchResultsDropdown"></div>
        </div>

        <div class="header-actions">
          <button id="themeToggleBtn" class="header-settings-btn theme-toggle-btn theme-toggle-trigger" title="Chuyển đổi Chế độ Sáng / Tối" aria-label="Chuyển đổi giao diện Sáng / Tối">
            <i class="fa-solid fa-moon"></i>
          </button>

          <button id="header-cheatsheets-btn" class="header-settings-btn open-cheatsheet-btn" title="Tra Cứu Nhanh Lâm Sàng &amp; Mini-Calc (Alt+Q)" aria-label="Tra cứu nhanh lâm sàng">
            <i class="fa-solid fa-bolt" style="color: var(--color-primary);"></i>
          </button>

          <!-- Nút Icon Khóa Giao Diện Lâm Sàng -->
          <button type="button" class="header-settings-btn header-lock-btn" id="headerLockBtn" title="Khóa giao diện lâm sàng (Alt+L)" aria-label="Khóa giao diện lâm sàng">
            <i class="fa-solid fa-lock"></i>
          </button>

          <button id="sync-settings-btn" class="header-settings-btn" title="Cài đặt &amp; Đồng bộ" aria-label="Cài đặt">
            <i class="fa-solid fa-gear"></i>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function goBack(): void {
  if (window.history.length > 1 && document.referrer && !document.referrer.includes(window.location.pathname)) {
    window.history.back();
  } else {
    window.location.hash = '#/';
  }
}

export function getProjectRootPrefix(headerPath?: string): string {
  if (!headerPath) return './';
  const depth = (headerPath.match(/\.\.\//g) || []).length;
  return depth > 0 ? '../'.repeat(depth) : './';
}

export function loadHeader(): void {
  try {
    if (typeof window !== 'undefined' && (window.self !== window.top || window.location.search.includes('embedded=1'))) {
      document.documentElement.classList.add('in-iframe');
      document.documentElement.setAttribute('data-embedded', 'true');
      return;
    }
  } catch (e) {
    document.documentElement.classList.add('in-iframe');
    return;
  }

  const holder = document.getElementById('header-placeholder');
  if (!holder) return;

  const headerPath = holder.dataset.headerPath || '';
  const projectRoot = getProjectRootPrefix(headerPath);
  holder.innerHTML = renderHeaderHtml(projectRoot);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadHeader);
  } else {
    loadHeader();
  }
}

if (typeof window !== 'undefined') {
  (window as any).goBack = goBack;
}

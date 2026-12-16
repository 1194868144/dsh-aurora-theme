/**
 * Browser half of `dsh-aurora-frost-theme` (v0.2.0).
 *
 * Applies:
 *   1. Dual-mode Aurora Frost (Light) & Aurora Night (Dark) frosted glassmorphism & full --dsw-* tokens
 *   2. True single-layer frosted sidebar/center/rightbar elevation + clean underline sub-tabs (no white band)
 *   3. Adaptive background starfield & ease-out prism shooting stars (pauses when hidden)
 *   4. Pure black-line Claude-chan brand icon (auto frost-inverted in dark mode, click to launch meteor)
 *   5. Collision-free 3x dual pixel Whale-Girls that dynamically glide above TodoPanel / QueueDock
 *      and respond to live DeepSeek Harness running states
 */

window.__ModuleLoader__.load({
  id: 'dsh-aurora-frost-theme',
  factory: () => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

    const CLAUDE_LINEART_SRC = '/dsh-aurora-frost-theme/claude-lineart.png';
    const STYLE_ID = 'dsh-aurora-frost-theme/style';
    const EARLY_STYLE_MARKER = 'dsh-aurora-frost-theme:early-style';
    const GLOBAL_KEY = '__DAF_THEME_INSTANCE__';

    const STYLE = `
/* ==========================================================================
   1. Aurora Frost (Light) — Complete --dsw-* Semantic Tokens
   ========================================================================== */
:root,
body {
  --daf-ease-snappy: cubic-bezier(0.16, 1, 0.3, 1);
  --daf-ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
  --daf-ease-pop: cubic-bezier(0.34, 1.56, 0.64, 1);
  --daf-dur-micro: 140ms;
  --daf-dur-std: 220ms;

  /* Surface & Glass Tiers */
  --dsw-alias-bg-base: transparent !important;
  --dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.68) !important;
  --dsw-alias-bg-layer-2: rgba(255, 255, 255, 0.78) !important;
  --dsw-alias-bg-layer-3: rgba(255, 255, 255, 0.88) !important;
  --dsw-alias-bg-overlay: rgba(246, 250, 255, 0.90) !important;
  --dsw-alias-bg-mask-1: rgba(22, 36, 70, 0.24) !important;
  --dsw-alias-bg-module-platform: rgba(242, 248, 255, 0.56) !important;
  --dsw-alias-bg-skeleton: rgba(56, 92, 178, 0.07) !important;
  --dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.72) !important;
  --dsw-alias-settings-card-stroke: rgba(96, 132, 206, 0.22) !important;

  /* dsh-market Transparent-Base Sticky Bar Contract (THEMING.md) */
  --dshm-sticky-bg: rgba(242, 248, 255, 0.56) !important;
  --dshm-stuck-bg: rgba(246, 251, 255, 0.88) !important;

  --dsw-alias-card-fill: rgba(255, 255, 255, 0.72) !important;
  --dsw-alias-card-fill-hover: rgba(255, 255, 255, 0.88) !important;
  --dsw-alias-card-tile-fill: rgba(255, 255, 255, 0.58) !important;

  --dsw-menu-surface-fill: rgba(250, 253, 255, 0.88) !important;
  --dsw-specific-menu: rgba(250, 253, 255, 0.88) !important;
  --dsw-menu-backdrop-filter: blur(22px) saturate(180%) !important;
  --dsw-alias-menu-group-header-fill: rgba(242, 248, 255, 0.94) !important;

  --dsw-specific-input-major: rgba(255, 255, 255, 0.80) !important;
  --dsw-specific-selector: rgba(244, 249, 255, 0.76) !important;
  --dsw-specific-tip: rgba(244, 249, 255, 0.78) !important;
  --dsw-specific-bubble: rgba(226, 239, 255, 0.78) !important;
  --dsw-specific-bubble-highlight: rgba(204, 224, 255, 0.88) !important;

  --dsw-specific-sidebar-fill: rgba(240, 247, 255, 0.44) !important;
  --dsw-specific-sidebar-nav-item-active: rgba(255, 255, 255, 0.80) !important;
  --dsw-specific-sidebar-nav-item-active-accent: rgba(59, 107, 255, 0.14) !important;

  --dsw-alias-interactive-bg-hover: rgba(59, 107, 255, 0.08) !important;
  --dsw-alias-interactive-bg-active: rgba(59, 107, 255, 0.14) !important;
  --dsw-alias-interactive-bg-hover-solid: rgba(235, 243, 255, 0.90) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(59, 107, 255, 0.16) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(226, 54, 72, 0.10) !important;

  /* WCAG AA+ Text Contrast over Ice Frost */
  --dsw-alias-label-primary: oklch(0.18 0.028 258) !important;
  --dsw-alias-label-primary-foreground: #ffffff !important;
  --dsw-alias-label-secondary: oklch(0.35 0.028 256) !important;
  --dsw-alias-label-tertiary: oklch(0.45 0.024 254) !important;
  --dsw-alias-label-caption: oklch(0.50 0.022 252) !important;
  --dsw-alias-label-dimmed: oklch(0.72 0.022 252) !important;
  --dsw-alias-label-primary-bluish: oklch(0.32 0.11 258) !important;
  --dsw-alias-menu-icon: oklch(0.30 0.028 256) !important;
  --dsw-alias-link: oklch(0.48 0.20 258) !important;

  /* Borders & Specular Elevation */
  --dsw-alias-border-l1: rgba(96, 132, 206, 0.14) !important;
  --dsw-alias-border-l2: rgba(96, 132, 206, 0.22) !important;
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.68) !important;
  --dsw-alias-border-l4: rgba(77, 118, 255, 0.30) !important;
  --dsw-alias-border-selected: oklch(0.54 0.18 258) !important;
  --dsw-focus-ring-color: oklch(0.55 0.20 258 / 0.36) !important;

  --dsw-elevation-soft:
    0 14px 36px -12px rgba(38, 64, 132, 0.16),
    0 0 0 1px rgba(255, 255, 255, 0.82),
    inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
  --dsw-elevation-panel:
    0 12px 32px -10px rgba(34, 58, 122, 0.16),
    0 0 0 1px rgba(255, 255, 255, 0.78),
    inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  --dsw-elevation-prominent:
    0 20px 48px -12px rgba(30, 52, 114, 0.22),
    0 0 0 1px rgba(255, 255, 255, 0.86),
    inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;

  /* Brand & Interactive Accents (Pure OKLCH for color-mix compatibility) */
  --dsw-alias-brand-primary: oklch(0.50 0.20 258) !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: oklch(0.51 0.20 258) !important;
  --dsw-alias-state-business-primary: oklch(0.50 0.21 258) !important;
  --dsw-alias-state-business-tertiary: rgba(59, 107, 255, 0.14) !important;

  --dsw-alias-button-primary-fill: oklch(0.51 0.20 258) !important;
  --dsw-alias-button-primary-hover: oklch(0.45 0.21 258) !important;
  --dsw-alias-button-primary-dimmed: rgba(132, 162, 232, 0.36) !important;
  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, 0.78) !important;
  --dsw-alias-button-floating-fill: rgba(255, 255, 255, 0.82) !important;
  --dsw-alias-button-floating-hover: rgba(255, 255, 255, 0.96) !important;
  --dsw-alias-button-ghost-active-fill: rgba(59, 107, 255, 0.12) !important;
  --dsw-alias-button-ghost-active-hover: rgba(59, 107, 255, 0.18) !important;
  --dsw-alias-button-ghost-active-border: rgba(77, 118, 255, 0.36) !important;
  --dsw-alias-button-tool-bar-fill: rgba(42, 62, 110, 0.56) !important;
  --dsw-alias-button-tool-bar-hover: rgba(42, 62, 110, 0.72) !important;

  /* Semantic Status States (dsh-market & Host Primitives) */
  --dsw-alias-state-error-primary: oklch(0.54 0.21 24) !important;
  --dsw-alias-state-idle-primary: oklch(0.66 0.025 252) !important;
  --dsw-alias-state-success-primary: oklch(0.56 0.16 155) !important;
  --dsw-alias-state-success-tertiary: rgba(34, 197, 94, 0.14) !important;
  --dsw-alias-state-warn-primary: oklch(0.68 0.17 72) !important;
  --dsw-alias-state-warn-label: oklch(0.54 0.15 62) !important;
  --dsw-alias-state-warn-tertiary: rgba(245, 158, 11, 0.16) !important;

  /* Markdown Code & Tags (Glacial Cool Tint) */
  --dsw-alias-markdown-inline-code: rgba(224, 237, 255, 0.76) !important;
  --dsw-alias-markdown-code-block: rgba(246, 250, 255, 0.76) !important;
  --dsw-alias-markdown-code-block-banner: rgba(236, 244, 255, 0.86) !important;
  --dsw-alias-markdown-tag: rgba(226, 238, 255, 0.74) !important;
  --dsw-alias-markdown-citation: rgba(220, 235, 255, 0.80) !important;
  --dsw-alias-turn-trigger-bg: rgba(255, 255, 255, 0.56) !important;
  --dsw-alias-turn-trigger-bg-hover: rgba(255, 255, 255, 0.80) !important;

  /* Scrollbars */
  --dsw-alias-scrollbar-bg-l1: rgba(68, 102, 178, 0.24) !important;
  --dsw-alias-scrollbar-bg-l2: rgba(68, 102, 178, 0.28) !important;
  --dsw-alias-scrollbar-hover-l1: rgba(59, 107, 255, 0.44) !important;
  --dsw-alias-scrollbar-hover-l2: rgba(59, 107, 255, 0.48) !important;

  /* Overlays */
  --dsw-alias-hovercard-bg: rgba(20, 29, 52, 0.92) !important;
  --dsw-alias-tooltip-bg: rgba(20, 29, 52, 0.92) !important;
  --dsw-alias-tooltip-label: #f4f8ff !important;
  --dsw-alias-toast-bg: rgba(20, 29, 52, 0.92) !important;
  --dsw-alias-toast-label: #f4f8ff !important;
  --dsw-alias-toast-action: #8cb8ff !important;
}

/* ==========================================================================
   2. Aurora Night (Dark) — Native Dark Mode Support
   ========================================================================== */
body[data-ds-dark-theme] {
  --dsw-alias-bg-base: transparent !important;
  --dsw-alias-bg-layer-1: rgba(18, 27, 50, 0.68) !important;
  --dsw-alias-bg-layer-2: rgba(22, 33, 60, 0.78) !important;
  --dsw-alias-bg-layer-3: rgba(28, 41, 72, 0.86) !important;
  --dsw-alias-bg-overlay: rgba(18, 27, 50, 0.90) !important;
  --dsw-alias-bg-mask-1: rgba(4, 8, 20, 0.54) !important;
  --dsw-alias-bg-module-platform: rgba(20, 30, 56, 0.60) !important;
  --dsw-alias-bg-skeleton: rgba(140, 180, 255, 0.10) !important;
  --dsw-alias-settings-card-fill: rgba(22, 33, 60, 0.72) !important;
  --dsw-alias-settings-card-stroke: rgba(168, 204, 255, 0.18) !important;

  /* dsh-market Transparent-Base Sticky Bar Contract (Dark) */
  --dshm-sticky-bg: rgba(15, 23, 44, 0.58) !important;
  --dshm-stuck-bg: rgba(16, 25, 48, 0.90) !important;

  --dsw-alias-card-fill: rgba(20, 30, 56, 0.66) !important;
  --dsw-alias-card-fill-hover: rgba(28, 42, 76, 0.80) !important;
  --dsw-alias-card-tile-fill: rgba(24, 36, 66, 0.56) !important;

  --dsw-menu-surface-fill: rgba(18, 26, 48, 0.88) !important;
  --dsw-specific-menu: rgba(18, 26, 48, 0.88) !important;
  --dsw-menu-backdrop-filter: blur(24px) saturate(175%) !important;
  --dsw-alias-menu-group-header-fill: rgba(18, 26, 48, 0.95) !important;

  --dsw-specific-input-major: rgba(19, 28, 52, 0.78) !important;
  --dsw-specific-selector: rgba(24, 36, 66, 0.76) !important;
  --dsw-specific-tip: rgba(24, 36, 66, 0.78) !important;
  --dsw-specific-bubble: rgba(54, 86, 162, 0.34) !important;
  --dsw-specific-bubble-highlight: rgba(74, 114, 210, 0.44) !important;

  --dsw-specific-sidebar-fill: rgba(13, 20, 38, 0.54) !important;
  --dsw-specific-sidebar-nav-item-active: rgba(126, 172, 255, 0.16) !important;
  --dsw-specific-sidebar-nav-item-active-accent: rgba(108, 160, 255, 0.22) !important;

  --dsw-alias-interactive-bg-hover: rgba(140, 184, 255, 0.10) !important;
  --dsw-alias-interactive-bg-active: rgba(140, 184, 255, 0.18) !important;
  --dsw-alias-interactive-bg-hover-solid: rgba(28, 42, 74, 0.92) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(120, 168, 255, 0.22) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(242, 90, 90, 0.16) !important;

  /* Crisp Snow/Glacial Text */
  --dsw-alias-label-primary: oklch(0.95 0.012 248) !important;
  --dsw-alias-label-primary-foreground: #0c1324 !important;
  --dsw-alias-label-secondary: oklch(0.79 0.024 248) !important;
  --dsw-alias-label-tertiary: oklch(0.66 0.026 248) !important;
  --dsw-alias-label-caption: oklch(0.56 0.024 248) !important;
  --dsw-alias-label-dimmed: oklch(0.42 0.022 248) !important;
  --dsw-alias-label-primary-bluish: oklch(0.84 0.09 245) !important;
  --dsw-alias-menu-icon: oklch(0.84 0.02 248) !important;
  --dsw-alias-link: oklch(0.74 0.15 245) !important;

  /* Borders & Specular Elevation */
  --dsw-alias-border-l1: rgba(168, 204, 255, 0.10) !important;
  --dsw-alias-border-l2: rgba(168, 204, 255, 0.16) !important;
  --dsw-alias-border-l3: rgba(168, 204, 255, 0.14) !important;
  --dsw-alias-border-l4: rgba(124, 174, 255, 0.30) !important;
  --dsw-alias-border-selected: oklch(0.72 0.16 250) !important;
  --dsw-focus-ring-color: oklch(0.70 0.18 250 / 0.38) !important;

  --dsw-elevation-soft:
    0 16px 40px -12px rgba(4, 8, 22, 0.56),
    0 0 0 1px rgba(176, 210, 255, 0.14),
    inset 0 1px 0 rgba(210, 232, 255, 0.14) !important;
  --dsw-elevation-panel:
    0 14px 36px -10px rgba(4, 8, 22, 0.54),
    0 0 0 1px rgba(176, 210, 255, 0.14),
    inset 0 1px 0 rgba(210, 232, 255, 0.12) !important;
  --dsw-elevation-prominent:
    0 24px 56px -12px rgba(2, 6, 18, 0.68),
    0 0 0 1px rgba(176, 210, 255, 0.18),
    inset 0 1px 0 rgba(210, 232, 255, 0.16) !important;

  --dsw-alias-brand-primary: oklch(0.72 0.16 250) !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: oklch(0.72 0.16 250) !important;
  --dsw-alias-state-business-primary: oklch(0.74 0.15 245) !important;
  --dsw-alias-state-business-tertiary: rgba(102, 156, 255, 0.20) !important;

  --dsw-alias-button-primary-fill: oklch(0.64 0.18 254) !important;
  --dsw-alias-button-primary-hover: oklch(0.70 0.17 252) !important;
  --dsw-alias-button-primary-dimmed: rgba(110, 150, 235, 0.24) !important;
  --dsw-alias-button-elevated-fill: rgba(28, 42, 76, 0.80) !important;
  --dsw-alias-button-floating-fill: rgba(22, 34, 62, 0.86) !important;
  --dsw-alias-button-floating-hover: rgba(32, 48, 86, 0.94) !important;
  --dsw-alias-button-ghost-active-fill: rgba(112, 164, 255, 0.18) !important;
  --dsw-alias-button-ghost-active-hover: rgba(112, 164, 255, 0.26) !important;
  --dsw-alias-button-ghost-active-border: rgba(132, 180, 255, 0.36) !important;
  --dsw-alias-button-tool-bar-fill: rgba(140, 180, 255, 0.28) !important;
  --dsw-alias-button-tool-bar-hover: rgba(140, 180, 255, 0.40) !important;

  /* Semantic Status States (Dark) */
  --dsw-alias-state-error-primary: oklch(0.68 0.19 24) !important;
  --dsw-alias-state-idle-primary: oklch(0.54 0.026 248) !important;
  --dsw-alias-state-success-primary: oklch(0.72 0.16 155) !important;
  --dsw-alias-state-success-tertiary: rgba(52, 211, 153, 0.18) !important;
  --dsw-alias-state-warn-primary: oklch(0.76 0.16 74) !important;
  --dsw-alias-state-warn-label: oklch(0.80 0.14 78) !important;
  --dsw-alias-state-warn-tertiary: rgba(251, 191, 36, 0.18) !important;

  --dsw-alias-markdown-inline-code: rgba(116, 162, 255, 0.15) !important;
  --dsw-alias-markdown-code-block: rgba(11, 17, 34, 0.72) !important;
  --dsw-alias-markdown-code-block-banner: rgba(18, 28, 52, 0.84) !important;
  --dsw-alias-markdown-tag: rgba(116, 162, 255, 0.15) !important;
  --dsw-alias-markdown-citation: rgba(116, 162, 255, 0.20) !important;
  --dsw-alias-turn-trigger-bg: rgba(24, 36, 66, 0.56) !important;
  --dsw-alias-turn-trigger-bg-hover: rgba(34, 50, 88, 0.78) !important;

  --dsw-alias-scrollbar-bg-l1: rgba(154, 192, 255, 0.22) !important;
  --dsw-alias-scrollbar-bg-l2: rgba(154, 192, 255, 0.26) !important;
  --dsw-alias-scrollbar-hover-l1: rgba(154, 192, 255, 0.42) !important;
  --dsw-alias-scrollbar-hover-l2: rgba(154, 192, 255, 0.48) !important;

  --dsw-alias-hovercard-bg: rgba(14, 21, 40, 0.94) !important;
  --dsw-alias-tooltip-bg: rgba(14, 21, 40, 0.94) !important;
  --dsw-alias-tooltip-label: #f4f8ff !important;
  --dsw-alias-toast-bg: rgba(14, 21, 40, 0.94) !important;
  --dsw-alias-toast-label: #f4f8ff !important;
  --dsw-alias-toast-action: #93c5fd !important;
}

/* dsh-market Sticky Rows Glass Blur when Pinned */
[data-dsh-market-root] [data-dshm-stuck="true"] {
  backdrop-filter: blur(18px) saturate(165%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(165%) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.62) !important;
}

body[data-ds-dark-theme] [data-dsh-market-root] [data-dshm-stuck="true"] {
  border-bottom: 1px solid rgba(176, 210, 255, 0.14) !important;
}

/* Non-destructive original icon hiding so live theme switch restores original SVG cleanly */
.daf-replaced-orig {
  display: none !important;
}

/* ==========================================================================
   3. Sky Backdrop & Balanced Aurora Mesh
   ========================================================================== */
html, body {
  background-color: #d9e5f8 !important;
  background-image:
    radial-gradient(960px 640px at 84% 12%, oklch(0.80 0.115 256 / 0.56), transparent 62%),
    radial-gradient(900px 600px at 12% 86%, oklch(0.84 0.105 196 / 0.52), transparent 62%),
    radial-gradient(720px 520px at 14% 18%, oklch(0.83 0.095 240 / 0.42), transparent 60%),
    radial-gradient(700px 480px at 52% 48%, oklch(0.85 0.085 292 / 0.34), transparent 64%),
    linear-gradient(155deg, #d7e4f8 0%, #e4eaf9 48%, #d8e7f6 100%) !important;
  background-attachment: fixed !important;
}

html:has(body[data-ds-dark-theme]),
body[data-ds-dark-theme] {
  background-color: #0c1324 !important;
  background-image:
    radial-gradient(960px 640px at 82% 14%, oklch(0.44 0.16 260 / 0.34), transparent 60%),
    radial-gradient(880px 600px at 14% 86%, oklch(0.46 0.13 192 / 0.28), transparent 62%),
    radial-gradient(720px 500px at 16% 18%, oklch(0.40 0.13 242 / 0.24), transparent 60%),
    radial-gradient(660px 460px at 52% 48%, oklch(0.45 0.14 296 / 0.22), transparent 64%),
    linear-gradient(155deg, #0b1120 0%, #10192e 50%, #0c1629 100%) !important;
  background-attachment: fixed !important;
}

::selection {
  background: rgba(65, 118, 245, 0.22);
  color: inherit;
}

body[data-ds-dark-theme] ::selection {
  background: rgba(114, 168, 255, 0.34);
}

/* ==========================================================================
   4. AppFrame Shell, Windows Titlebar & Three-Tier Glass Columns
      IMPORTANT: Never put backdrop-filter directly on .sidebarCol/.centerCol/.rightbarCol!
      backdrop-filter creates a position:fixed containing block that traps Windows'
      fixed sidebar expand toggle (.wtg9ga_toggle) inside the 0px collapsed column.
      Instead, paint frosted blur on a z-index:-1 ::before backdrop layer.
   ========================================================================== */
.mP3x-q_frame,
[class*="_frame"][data-sidebar-collapsed],
html[data-windows-titlebar] .mP3x-q_frame {
  background: transparent !important;
}

/* Feather the Windows 40px titlebar smoothly into the exact opaque top-right aurora
   color used by Electron's native titleBarOverlay (─ □ ×) so there is zero rectangle seam
   and 100% native hover/maximize behavior. */
html[data-windows-titlebar] .mP3x-q_frame::before {
  background: linear-gradient(
    90deg,
    transparent calc(100% - 260px),
    rgb(203, 219, 249) calc(100% - 140px)
  ) !important;
}

html[data-windows-titlebar] body[data-ds-dark-theme] .mP3x-q_frame::before {
  background: linear-gradient(
    90deg,
    transparent calc(100% - 260px),
    rgb(22, 34, 66) calc(100% - 140px)
  ) !important;
}

/* Electron preload-app.cjs reads this hidden probe span to set titleBarOverlay { color, symbolColor }.
   Opaque alpha=1 avoids Windows WCO semi-transparency dark/white box glitches and matches the feathered bar. */
body > span[style*="sidebar-fill"] {
  background-color: rgb(203, 219, 249) !important;
  color: rgb(26, 38, 66) !important;
}

body[data-ds-dark-theme] > span[style*="sidebar-fill"] {
  background-color: rgb(22, 34, 66) !important;
  color: rgb(236, 243, 255) !important;
}

/* Critical: SidebarRoot itself must stay transparent so only sidebarCol::before paints glass! */
.wtg9ga_root,
.mP3x-q_sidebarCol > [class*="_root"] {
  background: transparent !important;
}

.mP3x-q_sidebarCol {
  position: relative;
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-right: 1px solid rgba(255, 255, 255, 0.66) !important;
  box-shadow: inset -1px 0 0 rgba(120, 156, 224, 0.10) !important;
}

.mP3x-q_sidebarCol::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(
      180deg,
      rgba(238, 246, 255, 0.50) 0%,
      rgba(246, 250, 255, 0.40) 52%,
      rgba(232, 245, 255, 0.48) 100%
    );
  backdrop-filter: blur(22px) saturate(165%);
  -webkit-backdrop-filter: blur(22px) saturate(165%);
}

body[data-ds-dark-theme] .mP3x-q_sidebarCol {
  border-right: 1px solid rgba(176, 210, 255, 0.12) !important;
  box-shadow: inset -1px 0 0 rgba(4, 8, 22, 0.35) !important;
}

body[data-ds-dark-theme] .mP3x-q_sidebarCol::before {
  background:
    linear-gradient(
      180deg,
      rgba(15, 23, 44, 0.58) 0%,
      rgba(13, 20, 38, 0.50) 54%,
      rgba(14, 24, 46, 0.56) 100%
    );
}

/* When collapsed to 0px, strip sidebar divider/backdrop cleanly while keeping fixed toggle visible */
.mP3x-q_frame[data-sidebar-collapsed] .mP3x-q_sidebarCol {
  border-right: none !important;
  box-shadow: none !important;
}

.mP3x-q_frame[data-sidebar-collapsed] .mP3x-q_sidebarCol::before {
  display: none !important;
}

.mP3x-q_centerCol,
html[data-windows-titlebar] .mP3x-q_centerCol {
  position: relative;
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-top: 1px solid rgba(255, 255, 255, 0.78) !important;
  border-left: 1px solid rgba(255, 255, 255, 0.74) !important;
  box-shadow:
    0 12px 36px -12px rgba(34, 58, 118, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.88) !important;
}

.mP3x-q_centerCol::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(8px) saturate(135%);
  -webkit-backdrop-filter: blur(8px) saturate(135%);
}

html[data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed] .mP3x-q_centerCol {
  border-left: none !important;
}

body[data-ds-dark-theme] .mP3x-q_centerCol,
html[data-windows-titlebar] body[data-ds-dark-theme] .mP3x-q_centerCol {
  border-top: 1px solid rgba(176, 210, 255, 0.14) !important;
  border-left: 1px solid rgba(176, 210, 255, 0.12) !important;
  box-shadow:
    0 12px 40px -12px rgba(2, 6, 18, 0.48),
    inset 0 1px 0 rgba(200, 226, 255, 0.10) !important;
}

body[data-ds-dark-theme] .mP3x-q_centerCol::before {
  background: rgba(12, 19, 36, 0.34);
}

.mP3x-q_rightbarCol {
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-left: none !important;
}

.mP3x-q_rightbarCol:has([data-sidebar-right-open])::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: rgba(242, 248, 255, 0.44);
  backdrop-filter: blur(22px) saturate(165%);
  -webkit-backdrop-filter: blur(22px) saturate(165%);
  border-left: 1px solid rgba(255, 255, 255, 0.68);
}

body[data-ds-dark-theme] .mP3x-q_rightbarCol:has([data-sidebar-right-open])::before {
  background: rgba(14, 21, 40, 0.54);
  border-left: 1px solid rgba(176, 210, 255, 0.12);
}

.an3WzG_root {
  background: transparent !important;
}

/* ==========================================================================
   5. Conversation Header & Sub-Tabs (Surgical Fix: Zero White Bar / Zero Clunky Box)
   ========================================================================== */
.an3WzG_header {
  background: transparent !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.56) !important;
  box-shadow: 0 1px 0 rgba(77, 118, 255, 0.06) !important;
}

body[data-ds-dark-theme] .an3WzG_header {
  border-bottom: 1px solid rgba(176, 210, 255, 0.12) !important;
  box-shadow: none !important;
}

.an3WzG_tabs {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

.an3WzG_viewTabs button {
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 6px !important;
  transition: color var(--daf-dur-micro) var(--daf-ease-snappy),
              background-color var(--daf-dur-micro) var(--daf-ease-snappy) !important;
}

.an3WzG_viewTabs button:hover {
  color: var(--dsw-alias-label-primary) !important;
}

.an3WzG_tabActive {
  background: transparent !important;
  box-shadow: none !important;
  color: var(--dsw-alias-state-business-primary) !important;
  font-weight: 600 !important;
}

.an3WzG_tabActive::after {
  height: 2.5px !important;
  border-radius: 999px !important;
  background: linear-gradient(90deg, oklch(0.52 0.21 258), oklch(0.60 0.16 205)) !important;
  box-shadow: 0 1px 8px oklch(0.54 0.20 258 / 0.46) !important;
}

body[data-ds-dark-theme] .an3WzG_tabActive::after {
  background: linear-gradient(90deg, oklch(0.74 0.16 248), oklch(0.76 0.14 196)) !important;
  box-shadow: 0 0 10px oklch(0.74 0.16 248 / 0.55) !important;
}

/* Sidebar New Session CTA — Frosted Jewel Pill */
.wtg9ga_newSession {
  background: rgba(255, 255, 255, 0.74) !important;
  backdrop-filter: blur(18px) saturate(165%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(165%) !important;
  border: 1px solid rgba(255, 255, 255, 0.88) !important;
  box-shadow:
    0 6px 18px -6px rgba(38, 62, 118, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
  transition: transform var(--daf-dur-micro) var(--daf-ease-snappy),
              background-color var(--daf-dur-micro) var(--daf-ease-snappy),
              border-color var(--daf-dur-micro) var(--daf-ease-snappy),
              box-shadow var(--daf-dur-std) var(--daf-ease-snappy) !important;
}

.wtg9ga_newSession:hover {
  background: rgba(255, 255, 255, 0.90) !important;
  border-color: rgba(77, 118, 255, 0.34) !important;
  transform: translateY(-1px);
  box-shadow:
    0 8px 22px -6px rgba(59, 107, 255, 0.20),
    inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
}

.wtg9ga_newSession:active {
  transform: translateY(0) scale(0.985);
}

body[data-ds-dark-theme] .wtg9ga_newSession {
  background: rgba(28, 42, 76, 0.68) !important;
  border: 1px solid rgba(176, 210, 255, 0.18) !important;
  box-shadow:
    0 8px 22px -6px rgba(2, 6, 20, 0.50),
    inset 0 1px 0 rgba(210, 232, 255, 0.14) !important;
}

body[data-ds-dark-theme] .wtg9ga_newSession:hover {
  background: rgba(38, 56, 100, 0.84) !important;
  border-color: rgba(132, 180, 255, 0.38) !important;
}

/* When sidebar is collapsed on Windows, .newSession docks as a 28x28 icon button in the titlebar */
html[data-windows-titlebar] .wtg9ga_collapsed .wtg9ga_newSession,
html[data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed] .wtg9ga_newSession {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

html[data-windows-titlebar] .wtg9ga_collapsed .wtg9ga_newSession:hover,
html[data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed] .wtg9ga_newSession:hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  transform: none !important;
}

/* Hide default whale breach atlas so our shooting stars shine cleanly */
.Zuoq9q_canvas[data-home-whale] {
  display: none !important;
}

/* ==========================================================================
   6. Composer Card, TodoPanel, QueueDock & Telemetry Pill
   ========================================================================== */
[data-composer-seat],
.an3WzG_composerSeat,
.an3WzG_composerHero,
.an3WzG_composerStack,
.GRgSLq_dock,
.GRgSLq_root {
  overflow: visible !important;
}

[data-composer-seat],
.an3WzG_composerSeat {
  background: transparent !important;
}

/* Elevated Frosted Composer Card */
[data-composer-card],
.GRgSLq_card {
  position: relative !important;
  overflow: visible !important;
  background: rgba(255, 255, 255, 0.80) !important;
  backdrop-filter: blur(24px) saturate(175%) !important;
  -webkit-backdrop-filter: blur(24px) saturate(175%) !important;
  border: 1px solid rgba(255, 255, 255, 0.88) !important;
  box-shadow:
    0 18px 42px -12px rgba(42, 68, 134, 0.18),
    0 0 0 0.5px rgba(96, 132, 206, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
  transition: border-color var(--daf-dur-micro) var(--daf-ease-snappy),
              box-shadow var(--daf-dur-std) var(--daf-ease-snappy),
              background-color var(--daf-dur-std) var(--daf-ease-snappy) !important;
}

[data-composer-card]:focus-within,
.GRgSLq_card:focus-within {
  background: rgba(255, 255, 255, 0.88) !important;
  border-color: rgba(77, 118, 255, 0.44) !important;
  box-shadow:
    0 0 0 3px oklch(0.55 0.20 258 / 0.18),
    0 20px 46px -12px rgba(42, 68, 134, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 1) !important;
}

body[data-ds-dark-theme] [data-composer-card],
body[data-ds-dark-theme] .GRgSLq_card {
  background: rgba(19, 28, 52, 0.80) !important;
  border: 1px solid rgba(176, 210, 255, 0.18) !important;
  box-shadow:
    0 20px 48px -12px rgba(2, 6, 20, 0.62),
    inset 0 1px 0 rgba(210, 232, 255, 0.14) !important;
}

body[data-ds-dark-theme] [data-composer-card]:focus-within,
body[data-ds-dark-theme] .GRgSLq_card:focus-within {
  background: rgba(23, 34, 62, 0.88) !important;
  border-color: rgba(126, 174, 255, 0.48) !important;
  box-shadow:
    0 0 0 3px oklch(0.70 0.18 250 / 0.24),
    0 22px 52px -12px rgba(2, 6, 20, 0.70),
    inset 0 1px 0 rgba(210, 232, 255, 0.18) !important;
}

/* Harmonized TodoPanel ("任务 5 已完成") & QueueDock above Composer */
[data-testid="todo-panel"],
.DXuOLW_root,
.F07MqG_panel {
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: blur(20px) saturate(170%) !important;
  -webkit-backdrop-filter: blur(20px) saturate(170%) !important;
  border: 1px solid rgba(255, 255, 255, 0.84) !important;
  box-shadow:
    0 10px 26px -10px rgba(38, 62, 126, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
}

body[data-ds-dark-theme] [data-testid="todo-panel"],
body[data-ds-dark-theme] .DXuOLW_root,
body[data-ds-dark-theme] .F07MqG_panel {
  background: rgba(18, 28, 52, 0.74) !important;
  border: 1px solid rgba(176, 210, 255, 0.15) !important;
  box-shadow:
    0 12px 30px -10px rgba(2, 6, 20, 0.56),
    inset 0 1px 0 rgba(210, 232, 255, 0.12) !important;
}

/* Bottom Telemetry Dock ("5 轮 90 步 · 260 tok/s · 缓存命中 97% · 18%") */
[data-composer-dock]:not(:empty),
.GRgSLq_dock:not(:empty) {
  margin-top: 4px !important;
  padding: 2px 12px !important;
  border-radius: 999px !important;
  background: rgba(255, 255, 255, 0.52) !important;
  backdrop-filter: blur(14px) saturate(155%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(155%) !important;
  border: 1px solid rgba(255, 255, 255, 0.74) !important;
  box-shadow: 0 4px 14px -6px rgba(34, 58, 118, 0.12) !important;
  font-variant-numeric: tabular-nums !important;
}

body[data-ds-dark-theme] [data-composer-dock]:not(:empty),
body[data-ds-dark-theme] .GRgSLq_dock:not(:empty) {
  background: rgba(18, 27, 50, 0.56) !important;
  border: 1px solid rgba(176, 210, 255, 0.14) !important;
  box-shadow: 0 4px 16px -6px rgba(2, 6, 20, 0.45) !important;
}

/* Scroll-to-Bottom Crystal Button */
.V4vHZW_toBottom {
  backdrop-filter: blur(16px) saturate(165%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(165%) !important;
  transition: transform var(--daf-dur-micro) var(--daf-ease-snappy),
              background-color var(--daf-dur-micro) var(--daf-ease-snappy) !important;
}

.V4vHZW_toBottom:hover {
  transform: translateY(-1px);
}

/* Hero Preview Badge & Spacing */
.WOwLGG_previewBadge {
  background: oklch(0.55 0.20 258 / 0.12) !important;
  color: oklch(0.46 0.20 258) !important;
  border: 1px solid rgba(77, 118, 255, 0.28) !important;
}

body[data-ds-dark-theme] .WOwLGG_previewBadge {
  background: oklch(0.72 0.16 250 / 0.16) !important;
  color: oklch(0.84 0.12 245) !important;
  border: 1px solid rgba(132, 180, 255, 0.30) !important;
}

.WOwLGG_headline {
  gap: 14px !important;
}

/* Tabular Numbers & Markdown Code Polish */
.hNGZaa_pill,
[data-composer-dock],
.DXuOLW_progress {
  font-variant-numeric: tabular-nums;
}

code:not(pre code) {
  border: 1px solid rgba(96, 132, 206, 0.14);
}

body[data-ds-dark-theme] code:not(pre code) {
  border: 1px solid rgba(154, 192, 255, 0.16);
}

/* ==========================================================================
   7. Cosmos Starfield & Prism Shooting Stars Canvas
   ========================================================================== */
#daf-cosmos-canvas {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  pointer-events: none !important;
  z-index: 0 !important;
}

#root {
  position: relative;
  z-index: 1;
}

/* ==========================================================================
   8. Black-Line Claude-chan Mascot Icon (Zero Box, Dark-Mode Frost Invert)
   ========================================================================== */
@keyframes daf-mascot-bob {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50%      { transform: translateY(-2.5px) rotate(-1.5deg); }
}

.daf-claude-hero {
  width: 82px !important;
  height: 82px !important;
  display: block;
  object-fit: contain;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  filter: drop-shadow(0 3px 10px rgba(38, 62, 118, 0.16));
  animation: daf-mascot-bob 3.2s ease-in-out infinite;
  transition: transform var(--daf-dur-micro) var(--daf-ease-pop),
              filter var(--daf-dur-std) var(--daf-ease-snappy);
  cursor: pointer;
}

.daf-claude-hero:hover {
  transform: scale(1.08) rotate(-3deg);
}

body[data-ds-dark-theme] .daf-claude-hero {
  filter: invert(0.92) hue-rotate(180deg) drop-shadow(0 3px 12px rgba(124, 178, 255, 0.34));
}

.daf-claude-nav {
  width: 28px !important;
  height: 28px !important;
  display: block;
  object-fit: contain;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  transform: translateY(-0.5px);
  transition: transform var(--daf-dur-micro) var(--daf-ease-pop),
              filter var(--daf-dur-std) var(--daf-ease-snappy);
}

body[data-ds-dark-theme] .daf-claude-nav {
  filter: invert(0.92) hue-rotate(180deg) drop-shadow(0 1px 6px rgba(124, 178, 255, 0.28));
}

/* ==========================================================================
   9. Collision-Free Composer Rim Dual 3x Pixel Whale-Girls (168x60)
   ========================================================================== */
.daf-pixel-wrap {
  position: absolute;
  right: 18px;
  bottom: calc(100% - 2px);
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
  user-select: none;
  transform: translate3d(
    calc(-1 * var(--daf-whale-shift-x, 0px)),
    calc(-1 * var(--daf-whale-lift, 0px)),
    0
  );
  transition:
    transform 240ms var(--daf-ease-smooth),
    opacity 180ms var(--daf-ease-snappy);
  will-change: transform;
}

.daf-pixel-wrap[data-crowded="true"] {
  opacity: 0;
  pointer-events: none !important;
}

.daf-pixel-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  margin-bottom: 1px;
  border-radius: 999px;
  background: rgba(252, 254, 255, 0.84);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  box-shadow:
    0 4px 12px -2px rgba(34, 58, 122, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.96);
  font-size: 10.5px;
  line-height: 15px;
  font-weight: 500;
  color: oklch(0.28 0.032 256);
  opacity: 0.86;
  cursor: pointer;
  pointer-events: auto;
  transition:
    transform var(--daf-dur-micro) var(--daf-ease-snappy),
    opacity var(--daf-dur-micro) var(--daf-ease-snappy),
    border-color var(--daf-dur-micro) var(--daf-ease-snappy),
    background-color var(--daf-dur-micro) var(--daf-ease-snappy);
}

.daf-pixel-pill:hover,
.daf-pixel-pill:focus-visible {
  opacity: 1;
  background: rgba(255, 255, 255, 0.96);
  border-color: rgba(77, 118, 255, 0.40);
  transform: translateY(-1px);
  outline: none;
}

.daf-pixel-pill:focus-visible {
  box-shadow: 0 0 0 2px oklch(0.55 0.20 258 / 0.36);
}

.daf-pixel-pill-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: oklch(0.62 0.16 205);
  box-shadow: 0 0 6px oklch(0.62 0.16 205 / 0.65);
  flex: none;
}

.daf-pixel-pill[data-live="busy"] .daf-pixel-pill-dot {
  background: oklch(0.55 0.20 258);
  box-shadow: 0 0 8px oklch(0.55 0.20 258 / 0.78);
  animation: daf-live-pulse 1.2s ease-in-out infinite;
}

.daf-pixel-pill[data-live="manual"] .daf-pixel-pill-dot {
  background: oklch(0.62 0.17 295);
  box-shadow: 0 0 6px oklch(0.62 0.17 295 / 0.65);
}

body[data-ds-dark-theme] .daf-pixel-pill {
  background: rgba(18, 28, 52, 0.84);
  border: 1px solid rgba(176, 210, 255, 0.22);
  color: oklch(0.90 0.02 248);
  box-shadow:
    0 6px 16px -2px rgba(2, 6, 20, 0.56),
    inset 0 1px 0 rgba(210, 232, 255, 0.12);
}

body[data-ds-dark-theme] .daf-pixel-pill:hover,
body[data-ds-dark-theme] .daf-pixel-pill:focus-visible {
  background: rgba(26, 40, 74, 0.94);
  border-color: rgba(132, 180, 255, 0.44);
}

@keyframes daf-live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%      { opacity: 0.45; transform: scale(0.82); }
}

.daf-pixel-canvas {
  display: block;
  width: 168px;
  height: 60px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
  pointer-events: auto;
  filter: drop-shadow(0 4px 10px rgba(34, 58, 122, 0.22));
  transition: transform var(--daf-dur-micro) var(--daf-ease-pop);
}

.daf-pixel-canvas:hover {
  transform: translateY(-1px);
}

body[data-ds-dark-theme] .daf-pixel-canvas {
  filter: drop-shadow(0 4px 12px rgba(4, 10, 28, 0.58));
}

@media (prefers-reduced-motion: reduce) {
  .daf-claude-hero,
  .daf-pixel-pill-dot {
    animation: none !important;
  }
  .daf-pixel-wrap,
  .daf-pixel-pill,
  .daf-pixel-canvas,
  .wtg9ga_newSession,
  [data-composer-card] {
    transition: none !important;
  }
}
`;

    function isDarkTheme() {
      return typeof document !== 'undefined' && document.body?.hasAttribute('data-ds-dark-theme') === true;
    }

    function removeEarlyStyle() {
      if (typeof document === 'undefined') return;
      const styles = document.querySelectorAll('style');
      for (const s of styles) {
        if (s.id !== STYLE_ID && typeof s.textContent === 'string' && s.textContent.includes(EARLY_STYLE_MARKER)) {
          s.remove();
        }
      }
    }

    function installStyle() {
      if (typeof document === 'undefined') return;
      let style = document.getElementById(STYLE_ID);
      if (style === null) {
        style = document.createElement('style');
        style.id = STYLE_ID;
        (document.head ?? document.documentElement).append(style);
      }
      if (style.textContent !== STYLE) {
        style.textContent = STYLE;
      }
      document.body?.setAttribute('data-dsh-aurora-frost', '');
      removeEarlyStyle();
    }

    function removeStyle() {
      if (typeof document === 'undefined') return;
      document.getElementById(STYLE_ID)?.remove();
      removeEarlyStyle();
      document.body?.removeAttribute('data-dsh-aurora-frost');
    }

    /* ========================================================================
       Adaptive Cosmos Starfield & Ease-Out Prism Shooting Stars
       ======================================================================== */
    function createCosmosController() {
      if (typeof document === 'undefined') {
        return { triggerMeteor: () => {}, dispose: () => {} };
      }

      const existing = document.getElementById('daf-cosmos-canvas');
      if (existing) existing.remove();

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reducedMotion = motionQuery.matches;

      const canvas = document.createElement('canvas');
      canvas.id = 'daf-cosmos-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);

      const ctx = canvas.getContext('2d');
      if (!ctx) return { triggerMeteor: () => {}, dispose: () => {} };

      let stars = [];
      let meteors = [];
      let sparks = [];
      let pendingSecondaries = [];
      let rafId = 0;
      let disposed = false;
      let lastFrameAt = performance.now();
      let nextMeteorIn = 1100;
      let meteorElapsed = 0;

      const PALETTES = {
        light: {
          starRgb: '52, 96, 212',
          starAlphaMin: 0.20,
          starAlphaMax: 0.56,
          headCore: '#ffffff',
          halo: 'rgba(54, 102, 245, 0.72)',
          stops: [
            [0.0, 'rgba(255, 255, 255, 0.98)'],
            [0.14, 'rgba(54, 102, 245, 0.92)'],
            [0.48, 'rgba(120, 86, 248, 0.56)'],
            [0.78, 'rgba(14, 165, 233, 0.28)'],
            [1.0, 'rgba(14, 165, 233, 0)'],
          ],
          sparkColors: ['54, 102, 245', '120, 86, 248', '14, 165, 233'],
        },
        dark: {
          starRgb: '198, 224, 255',
          starAlphaMin: 0.22,
          starAlphaMax: 0.78,
          headCore: '#ffffff',
          halo: 'rgba(116, 178, 255, 0.80)',
          stops: [
            [0.0, 'rgba(255, 255, 255, 1)'],
            [0.16, 'rgba(116, 186, 255, 0.92)'],
            [0.50, 'rgba(162, 128, 255, 0.56)'],
            [0.80, 'rgba(56, 214, 238, 0.24)'],
            [1.0, 'rgba(56, 214, 238, 0)'],
          ],
          sparkColors: ['140, 198, 255', '174, 140, 255', '84, 224, 238'],
        },
      };

      function getPal() {
        return isDarkTheme() ? PALETTES.dark : PALETTES.light;
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(84, Math.max(48, Math.round((w * h) / 22000)));
        stars = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.75 + Math.random() * 1.25,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0008 + Math.random() * 0.0017,
        }));
        if (reducedMotion) drawStaticStars();
      }

      function drawStaticStars() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const pal = getPal();
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
          const alpha = (pal.starAlphaMin + pal.starAlphaMax) * 0.5;
          ctx.fillStyle = `rgba(${pal.starRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      function spawnMeteor(isSecondary = false) {
        if (disposed || document.hidden) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const startX = w * (isSecondary ? 0.42 + Math.random() * 0.48 : 0.30 + Math.random() * 0.62);
        const startY = h * (0.04 + Math.random() * 0.28);
        const angle = (138 + Math.random() * 14) * (Math.PI / 180);
        const duration = isSecondary ? 1.5 + Math.random() * 0.45 : 2.0 + Math.random() * 0.65;
        const distance = isSecondary ? 280 + Math.random() * 120 : 420 + Math.random() * 220;
        meteors.push({
          sx: startX,
          sy: startY,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          angle,
          tailLen: isSecondary ? 145 : 220 + Math.random() * 85,
          width: isSecondary ? 2.1 : 3.0,
          age: 0,
          duration,
          sparkAcc: 0,
        });
      }

      function tick(now) {
        if (disposed || document.hidden || reducedMotion) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
        lastFrameAt = now;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const pal = getPal();
        ctx.clearRect(0, 0, w, h);

        for (const s of stars) {
          const wave = 0.5 + 0.5 * Math.sin(now * s.speed + s.phase);
          const alpha = pal.starAlphaMin + (pal.starAlphaMax - pal.starAlphaMin) * wave;
          ctx.fillStyle = `rgba(${pal.starRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        meteorElapsed += dt * 1000;
        if (meteorElapsed >= nextMeteorIn) {
          spawnMeteor(false);
          if (Math.random() < 0.34) {
            pendingSecondaries.push(0.26);
          }
          meteorElapsed = 0;
          nextMeteorIn = 2600 + Math.random() * 1800;
        }

        for (let i = pendingSecondaries.length - 1; i >= 0; i--) {
          pendingSecondaries[i] -= dt;
          if (pendingSecondaries[i] <= 0) {
            pendingSecondaries.splice(i, 1);
            spawnMeteor(true);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.age += dt;
          const lifeRatio = Math.max(0, 1 - p.age / p.maxAge);
          if (lifeRatio <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(${p.rgb}, ${(lifeRatio * 0.82).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * lifeRatio, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.age += dt;
          const t = Math.min(1, m.age / m.duration);
          const ease = 1 - Math.pow(1 - t, 1.85);
          const x = m.sx + m.dx * ease;
          const y = m.sy + m.dy * ease;
          const fadeIn = Math.min(1, t / 0.14);
          const fadeOut = t > 0.62 ? Math.max(0, 1 - (t - 0.62) / 0.38) : 1;
          const alpha = fadeIn * fadeOut;
          const curTail = m.tailLen * (0.45 + 0.55 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.85));
          const tx = x - Math.cos(m.angle) * curTail;
          const ty = y - Math.sin(m.angle) * curTail;

          m.sparkAcc += dt;
          if (m.sparkAcc > 0.05 && alpha > 0.35 && sparks.length < 60) {
            m.sparkAcc = 0;
            const rgb = pal.sparkColors[Math.floor(Math.random() * pal.sparkColors.length)];
            sparks.push({
              x: x - Math.cos(m.angle) * (6 + Math.random() * 14) + (Math.random() - 0.5) * 4,
              y: y - Math.sin(m.angle) * (6 + Math.random() * 14) + (Math.random() - 0.5) * 4,
              vx: (Math.random() - 0.5) * 14,
              vy: 8 + Math.random() * 14,
              r: 1.1 + Math.random() * 1.1,
              age: 0,
              maxAge: 0.45 + Math.random() * 0.35,
              rgb,
            });
          }

          ctx.save();
          ctx.globalAlpha = alpha;
          const nx = -Math.sin(m.angle);
          const ny = Math.cos(m.angle);
          const grad = ctx.createLinearGradient(x, y, tx, ty);
          for (const [stop, color] of pal.stops) grad.addColorStop(stop, color);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x + nx * m.width, y + ny * m.width);
          ctx.lineTo(tx, ty);
          ctx.lineTo(x - nx * m.width, y - ny * m.width);
          ctx.closePath();
          ctx.fill();

          const haloGrad = ctx.createRadialGradient(x, y, 0, x, y, m.width * 5.2);
          haloGrad.addColorStop(0, pal.headCore);
          haloGrad.addColorStop(0.28, pal.halo);
          haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = haloGrad;
          ctx.beginPath();
          ctx.arc(x, y, m.width * 5.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = pal.headCore;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(x - m.width * 2.2, y);
          ctx.lineTo(x + m.width * 2.2, y);
          ctx.moveTo(x, y - m.width * 2.2);
          ctx.lineTo(x, y + m.width * 2.2);
          ctx.stroke();
          ctx.restore();

          if (t >= 1) meteors.splice(i, 1);
        }

        rafId = requestAnimationFrame(tick);
      }

      function startLoop() {
        if (disposed || document.hidden) return;
        if (reducedMotion) {
          drawStaticStars();
          return;
        }
        if (!rafId) {
          lastFrameAt = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      }

      function stopLoop() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      const onVisibility = () => {
        if (document.hidden) {
          stopLoop();
          pendingSecondaries = [];
        } else {
          startLoop();
        }
      };

      const onMotionChange = (e) => {
        reducedMotion = e.matches;
        if (reducedMotion) {
          stopLoop();
          meteors = [];
          sparks = [];
          pendingSecondaries = [];
          drawStaticStars();
        } else {
          startLoop();
        }
      };

      const themeObserver = new MutationObserver(() => {
        if (reducedMotion) drawStaticStars();
      });
      themeObserver.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });

      window.addEventListener('resize', resize);
      document.addEventListener('visibilitychange', onVisibility);
      motionQuery.addEventListener?.('change', onMotionChange);

      resize();
      if (!reducedMotion && !document.hidden) {
        pendingSecondaries.push(0.45);
        startLoop();
      }

      return {
        triggerMeteor: () => {
          if (reducedMotion) return;
          spawnMeteor(false);
          startLoop();
        },
        dispose: () => {
          disposed = true;
          stopLoop();
          themeObserver.disconnect();
          window.removeEventListener('resize', resize);
          document.removeEventListener('visibilitychange', onVisibility);
          motionQuery.removeEventListener?.('change', onMotionChange);
          canvas.remove();
        },
      };
    }

    /* ========================================================================
       Collision-Free Compact 3x Pixel Whale-Girls Stage (56x20 -> 168x60px)
       ======================================================================== */
    const WHALE_GIRL_SPRITE = [
      '.......C..C.......',
      '........CC........',
      '....HHHHHHHHHH....',
      'TT.HHHHHHHHHHHH...',
      'TTTHHHHHEHHHYHHH..',
      '.TTHWWHHHHHHWWWH..',
      '.YWHWWLLLLLLWWWH..',
      '.W.WLLLFLLFLLLWH..',
      '...LLSEELLLEESLL..',
      '...LLLEELLLEELLL..',
      '...LLPFFFFFFPLLL..',
      '...LLLFFFFFFLLLL..',
      '..LLWWDRRRRDWWLL..',
      '..L.FWDDDDDDWF.L..',
      '.TT.WDDDDDDDDW....',
      'T...WWWRRRRWWW....',
      '......FF..FF......',
      '......WW..WW......',
    ];

    function createPixelWhaleStage(onCelebrate) {
      const SCALE = 3;
      const GRID_W = 56;
      const GRID_H = 20;

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reducedMotion = motionQuery.matches;
      let manualMode = null; // null => follow live DSH task state
      let autoSubMode = 'swim';
      let autoSwitchTick = 0;
      let pTick = 0;
      let rafId = 0;
      let lastRenderAt = 0;
      let disposed = false;
      const bubbles = [];
      const burstHearts = [];

      const wrap = document.createElement('div');
      wrap.className = 'daf-pixel-wrap';
      wrap.setAttribute('data-daf-pixel-stage', 'true');

      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'daf-pixel-pill';
      pill.title = '点击切换动作（自动跟随任务 / 畅游 / 嬉水 / 浮游）';

      const pillDot = document.createElement('span');
      pillDot.className = 'daf-pixel-pill-dot';
      pillDot.setAttribute('aria-hidden', 'true');

      const pillText = document.createElement('span');
      pillText.textContent = '泡泡浮游中';
      pill.append(pillDot, pillText);

      const canvas = document.createElement('canvas');
      canvas.className = 'daf-pixel-canvas';
      canvas.width = GRID_W * SCALE;
      canvas.height = GRID_H * SCALE;
      canvas.title = '点击鲸鱼娘撒泡泡 & 召唤流星';
      canvas.setAttribute('aria-label', '框边双像素鲸鱼娘游泳玩耍动画');

      wrap.append(pill, canvas);
      const pCtx = canvas.getContext('2d');

      function isTaskBusy() {
        // Real DeepSeek Harness live running signals (ChatView + InputBar)
        if (
          document.querySelector(
            '.V4vHZW_runningWhaleAnimated, .V4vHZW_runningWhaleStill, [data-chat-motion], [data-composer-card] [data-sending], [data-composer-card] [aria-busy="true"], .GRgSLq_sendingSpinner, [data-session-status="running"], [data-running="true"]',
          )
        ) {
          return true;
        }
        const stopBtn = document.querySelector(
          '[data-composer-card] button[aria-label*="停止"], [data-composer-card] button[aria-label*="Stop"], [data-composer-card] button[aria-label*="中断"]',
        );
        return stopBtn !== null;
      }

      function getPal(isSister) {
        if (!isSister) {
          return {
            H: '#3b7ae8',
            T: '#5b98ff',
            L: '#294fa3',
            D: '#233b7a',
            R: '#60a5fa',
            C: '#7dd3fc',
            W: '#fffaf5',
            F: '#ffe6d5',
            E: '#1d192b',
            S: '#ffffff',
            P: '#ff8fab',
            Y: '#fde047',
          };
        }
        return {
          H: '#8b5cf6',
          T: '#b794f4',
          L: '#5b37a6',
          D: '#3c2373',
          R: '#5eead4',
          C: '#7dd3fc',
          W: '#fffaf5',
          F: '#ffe6d5',
          E: '#1d192b',
          S: '#ffffff',
          P: '#ff8fab',
          Y: '#fde047',
        };
      }

      function px(gx, gy, color) {
        const x = Math.round(gx);
        const y = Math.round(gy);
        if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) return;
        pCtx.fillStyle = color;
        pCtx.fillRect(x * SCALE, y * SCALE, SCALE, SCALE);
      }

      function drawWhaleGirl(ox, oy, flipX, isSister) {
        const pal = getPal(isSister);
        const w = WHALE_GIRL_SPRITE[0].length;
        for (let r = 0; r < WHALE_GIRL_SPRITE.length; r++) {
          for (let c = 0; c < w; c++) {
            const ch = WHALE_GIRL_SPRITE[r][c];
            if (ch === '.') continue;
            const drawC = flipX ? w - 1 - c : c;
            px(ox + drawC, oy + r, pal[ch]);
          }
        }
      }

      function currentMode() {
        if (manualMode !== null) return manualMode;
        return isTaskBusy() ? 'auto' : 'idle';
      }

      let lastLabelText = '';
      let lastLiveAttr = '';

      function updateLabel(mode) {
        let nextText = '泡泡浮游中';
        let nextLive = 'idle';
        if (manualMode !== null) {
          nextLive = 'manual';
          if (mode === 'idle') nextText = '泡泡浮游 · 锁定';
          else if (mode === 'swim') nextText = '畅游中 · 锁定';
          else nextText = '嬉水中 · 锁定';
        } else if (mode === 'auto') {
          nextLive = 'busy';
          nextText = autoSubMode === 'swim' ? '任务中 · 畅游' : '任务中 · 嬉水';
        }
        if (nextText !== lastLabelText) {
          pillText.textContent = nextText;
          lastLabelText = nextText;
        }
        if (nextLive !== lastLiveAttr) {
          pill.setAttribute('data-live', nextLive);
          lastLiveAttr = nextLive;
        }
      }

      function spawnCelebration() {
        for (let i = 0; i < 6; i++) {
          bubbles.push({
            x: 16 + Math.random() * 24,
            y: 12 + Math.random() * 5,
            vy: 0.32 + Math.random() * 0.22,
            big: Math.random() > 0.45,
          });
        }
        burstHearts.push(
          { x: 24, y: 8, vy: 0.25, life: 14 },
          { x: 30, y: 6, vy: 0.28, life: 16 },
        );
        onCelebrate?.();
      }

      function render() {
        if (!pCtx || disposed) return;
        pCtx.clearRect(0, 0, canvas.width, canvas.height);
        pTick++;

        const mode = currentMode();
        let activeState = mode;
        if (mode === 'auto') {
          autoSwitchTick++;
          if (autoSwitchTick % 110 === 0) {
            autoSubMode = autoSubMode === 'swim' ? 'play' : 'swim';
          }
          activeState = autoSubMode;
        }
        updateLabel(mode);

        const pal = getPal(false);
        if (pTick % 7 === 0 && bubbles.length < 10) {
          bubbles.push({
            x: 4 + Math.random() * 48,
            y: 14 + Math.random() * 4,
            vy: 0.18 + Math.random() * 0.15,
            big: Math.random() > 0.62,
          });
        }
        for (let i = bubbles.length - 1; i >= 0; i--) {
          const b = bubbles[i];
          b.y -= b.vy;
          b.x += Math.sin(pTick * 0.14 + i) * 0.08;
          if (b.y < 0) {
            bubbles.splice(i, 1);
            continue;
          }
          px(b.x, b.y, pal.C);
          if (b.big) px(b.x + 1, b.y, pal.W);
        }

        if (activeState === 'idle') {
          const bobA = Math.round(Math.sin(pTick * 0.12) * 1);
          const bobB = Math.round(Math.sin(pTick * 0.12 + 2.2) * 1);
          drawWhaleGirl(4, 1 + bobA, false, false);
          drawWhaleGirl(34, 1 + bobB, true, true);
          if (Math.floor(pTick / 14) % 3 === 0) {
            px(27, 4, pal.P);
            px(29, 4, pal.P);
            px(28, 5, pal.P);
          }
        } else if (activeState === 'swim') {
          const cycle = (pTick * 0.058) % (Math.PI * 2);
          const leadX = 19 + Math.sin(cycle) * 14;
          const facingLeft = Math.cos(cycle) < 0;
          const followX = facingLeft ? Math.min(37, leadX + 16) : Math.max(1, leadX - 16);
          const waveY1 = 1 + Math.round(Math.sin(pTick * 0.25) * 1);
          const waveY2 = 1 + Math.round(Math.sin(pTick * 0.25 + 1.4) * 1);
          drawWhaleGirl(leadX, waveY1, facingLeft, false);
          drawWhaleGirl(followX, waveY2, facingLeft, true);
          for (let wx = 2; wx < GRID_W - 2; wx += 7) {
            const wy = 18 + ((wx + Math.floor(pTick / 4)) % 2);
            px(wx, wy, pal.C);
            px(wx + 1, wy, pal.W);
          }
        } else {
          const t = (pTick * 0.11) % (Math.PI * 2);
          const bounceA = Math.sin(t) > 0.4 ? -2 : 0;
          const bounceB = Math.sin(t) < -0.4 ? -2 : 0;
          drawWhaleGirl(3, 2 + bounceA, false, false);
          drawWhaleGirl(35, 2 + bounceB, true, true);

          const norm = (Math.sin(t) + 1) / 2;
          const ballX = 21 + norm * 12;
          const ballY = 8 - Math.sin(norm * Math.PI) * 5;
          px(ballX, ballY, pal.C);
          px(ballX + 1, ballY, pal.W);
          px(ballX, ballY + 1, pal.W);
          px(ballX + 1, ballY + 1, pal.C);

          if (Math.floor(pTick / 6) % 2 === 0) {
            px(27, 1, pal.P);
            px(29, 1, pal.P);
            px(28, 2, pal.P);
          } else {
            px(28, 1, pal.Y);
          }
        }

        // Click-burst hearts
        for (let i = burstHearts.length - 1; i >= 0; i--) {
          const h = burstHearts[i];
          h.y -= h.vy;
          h.life--;
          if (h.life <= 0) {
            burstHearts.splice(i, 1);
            continue;
          }
          px(h.x, h.y, pal.P);
          px(h.x + 2, h.y, pal.P);
          px(h.x + 1, h.y + 1, pal.P);
        }
      }

      function step(now) {
        if (disposed || document.hidden || reducedMotion) {
          rafId = 0;
          return;
        }
        if (now - lastRenderAt >= 90) {
          lastRenderAt = now;
          if (wrap.isConnected) render();
        }
        rafId = requestAnimationFrame(step);
      }

      function startLoop() {
        if (disposed || document.hidden || reducedMotion) return;
        if (!rafId) {
          lastRenderAt = 0;
          rafId = requestAnimationFrame(step);
        }
      }

      function stopLoop() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      function cycleMode(event) {
        event.stopPropagation();
        const order = [null, 'swim', 'play', 'idle'];
        manualMode = order[(order.indexOf(manualMode) + 1) % order.length];
        render();
      }

      function onCanvasClick(event) {
        event.stopPropagation();
        spawnCelebration();
        render();
      }

      const onVisibility = () => {
        if (document.hidden) stopLoop();
        else startLoop();
      };

      const onMotionChange = (e) => {
        reducedMotion = e.matches;
        if (reducedMotion) {
          stopLoop();
          render();
        } else {
          startLoop();
        }
      };

      pill.addEventListener('click', cycleMode);
      canvas.addEventListener('click', onCanvasClick);
      document.addEventListener('visibilitychange', onVisibility);
      motionQuery.addEventListener?.('change', onMotionChange);

      render();
      if (!reducedMotion && !document.hidden) startLoop();

      return {
        wrap,
        dispose: () => {
          disposed = true;
          stopLoop();
          pill.removeEventListener('click', cycleMode);
          canvas.removeEventListener('click', onCanvasClick);
          document.removeEventListener('visibilitychange', onVisibility);
          motionQuery.removeEventListener?.('change', onMotionChange);
          wrap.remove();
        },
      };
    }

    /* ========================================================================
       DOM Enhancer: Icons + Collision-Free Dynamic Whale-Girl Perch Observer
       ======================================================================== */
    function installDomEnhancer(cosmos) {
      if (typeof document === 'undefined') return { dispose: () => {} };

      const stage = createPixelWhaleStage(() => cosmos.triggerMeteor());
      const { wrap: pixelWrap } = stage;

      let trackedCard = null;
      let trackedStack = null;
      let stackResizeObserver = null;
      let stackMutationObserver = null;
      let liftRaf = 0;

      /**
       * Collects concrete box elements directly participating in the stack layout,
       * unwrapping `display: contents` slot anchors (e.g. `data-slot="conversation.input.dock"`).
       */
      function collectDockElements(container, out) {
        if (!container) return;
        for (const child of container.children) {
          if (child === trackedCard || child === pixelWrap) continue;
          // Skip HeroShell headline/mascot so Hero page whales stay on the composer card
          if (child.matches('.WOwLGG_root, [class*="_heroWorkspaceRow"], [class*="_fishHitbox"]')) {
            continue;
          }
          if (child.contains(trackedCard)) {
            // Check sibling notice bars rendered directly above [data-composer-card] inside InputBar
            for (const sub of child.children) {
              if (sub !== trackedCard && !sub.contains(trackedCard) && sub !== pixelWrap) {
                out.push(sub);
              }
            }
            continue;
          }
          const display = window.getComputedStyle(child).display;
          if (display === 'contents') {
            collectDockElements(child, out);
          } else {
            out.push(child);
          }
        }
      }

      /**
       * Computes how high above `[data-composer-card]` any sibling dock card
       * (e.g. TodoPanel "任务 5 已完成", QueueDock, Notice bar) extends inside
       * `.an3WzG_composerStack`, then glides the whale-girls onto the topmost rim!
       */
      function updateWhaleLift() {
        liftRaf = 0;
        if (!trackedCard || !trackedCard.isConnected) return;

        const cardRect = trackedCard.getBoundingClientRect();
        if (cardRect.width === 0 || cardRect.height === 0) return;

        let highestTop = cardRect.top;
        let topAnchorRect = cardRect;

        if (trackedStack && trackedStack.isConnected) {
          const candidates = [];
          collectDockElements(trackedStack, candidates);
          for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            if (rect.height > 4 && rect.width > 40 && rect.bottom <= cardRect.top + 8) {
              if (rect.top < highestTop) {
                highestTop = rect.top;
                topAnchorRect = rect;
              }
            }
          }
        }

        const liftPx = Math.max(0, Math.round(cardRect.top - highestTop));
        // If the perched dock card (e.g. TodoPanel) is inset narrower than composer card,
        // align the whale-girls neatly within that narrower top rim.
        let shiftX =
          liftPx > 0
            ? Math.max(0, Math.round(cardRect.right - topAnchorRect.right) + 4)
            : 0;

        // On Hero screen, if right-side heroOptions sit above the composer's right rim,
        // slide the whale-girls cleanly to the left of heroOptions (hide only if cramped).
        let heroConflict = false;
        const heroOpts = trackedStack?.querySelector('.an3WzG_heroOptions, [class*="_heroOptions"]');
        if (heroOpts && heroOpts.children.length > 0 && liftPx === 0) {
          const optRect = heroOpts.getBoundingClientRect();
          if (optRect.width > 8 && optRect.height > 8 && optRect.right > cardRect.right - 196) {
            if (optRect.left - 190 > cardRect.left + 160) {
              shiftX = Math.max(shiftX, Math.round(cardRect.right - optRect.left) + 10);
            } else {
              heroConflict = true;
            }
          }
        }

        // If the stack expands very tall or viewport is cramped, gracefully hide
        // instead of crashing into the header.
        const crowded = liftPx > 220 || highestTop < 150 || heroConflict;

        pixelWrap.style.setProperty('--daf-whale-lift', `${liftPx}px`);
        pixelWrap.style.setProperty('--daf-whale-shift-x', `${shiftX}px`);
        pixelWrap.setAttribute('data-crowded', crowded ? 'true' : 'false');
      }

      function scheduleLiftUpdate() {
        if (liftRaf) return;
        liftRaf = requestAnimationFrame(updateWhaleLift);
      }

      function bindStackObservers(card) {
        if (stackResizeObserver) stackResizeObserver.disconnect();
        if (stackMutationObserver) stackMutationObserver.disconnect();
        trackedCard = card;
        trackedStack = card.closest('.an3WzG_composerStack, [class*="_composerStack"]') ?? card.parentElement;

        if (typeof ResizeObserver !== 'undefined') {
          stackResizeObserver = new ResizeObserver(scheduleLiftUpdate);
          stackResizeObserver.observe(card);
          if (trackedStack && trackedStack !== card) {
            stackResizeObserver.observe(trackedStack);
          }
        }

        if (trackedStack) {
          stackMutationObserver = new MutationObserver(scheduleLiftUpdate);
          stackMutationObserver.observe(trackedStack, { childList: true, subtree: true });
        }

        scheduleLiftUpdate();
      }

      function hideOriginalChildren(container) {
        for (const child of container.children) {
          if (!child.classList?.contains('daf-claude-hero') && !child.classList?.contains('daf-claude-nav')) {
            child.classList?.add('daf-replaced-orig');
          }
        }
      }

      function restoreReplacedIcons() {
        for (const img of document.querySelectorAll('.daf-claude-hero, .daf-claude-nav')) {
          img.remove();
        }
        for (const orig of document.querySelectorAll('.daf-replaced-orig')) {
          orig.classList?.remove('daf-replaced-orig');
        }
      }

      function syncIconsAndComposer() {
        // 1. Replace Hero fish mark beside "探索未至之境" (non-destructively for clean hot-unmount)
        const heroHitbox = document.querySelector('.WOwLGG_fishHitbox, [class*="_fishHitbox"]');
        if (heroHitbox && !heroHitbox.querySelector('.daf-claude-hero')) {
          hideOriginalChildren(heroHitbox);
          const img = document.createElement('img');
          img.className = 'daf-claude-hero';
          img.src = CLAUDE_LINEART_SRC;
          img.alt = 'Claude 大小姐';
          img.title = '点击召唤极光流星';
          img.addEventListener('click', (e) => {
            e.stopPropagation();
            cosmos.triggerMeteor();
          });
          heroHitbox.append(img);
        }

        // 2. Replace Sidebar brand mark beside "deepseek" (non-destructively)
        const brandMarks = document.querySelectorAll('.wtg9ga_brandMark, .wtg9ga_railMark');
        for (const el of brandMarks) {
          if (!el.querySelector('.daf-claude-nav')) {
            hideOriginalChildren(el);
            const img = document.createElement('img');
            img.className = 'daf-claude-nav';
            img.src = CLAUDE_LINEART_SRC;
            img.alt = '';
            img.setAttribute('aria-hidden', 'true');
            el.append(img);
          }
        }

        // 3. Attach pixel whale-girls to active composer card
        const cards = document.querySelectorAll('[data-composer-card]');
        const activeCard = cards.length > 0 ? cards[cards.length - 1] : null;
        if (activeCard && (pixelWrap.parentElement !== activeCard || trackedCard !== activeCard)) {
          activeCard.append(pixelWrap);
          bindStackObservers(activeCard);
        } else if (activeCard) {
          scheduleLiftUpdate();
        }
      }

      let syncRaf = 0;
      const scheduleSync = () => {
        if (syncRaf) return;
        syncRaf = requestAnimationFrame(() => {
          syncRaf = 0;
          syncIconsAndComposer();
        });
      };

      // Observe only childList under #root (or body), skipping text streaming churn
      const rootTarget = document.getElementById('root') ?? document.body ?? document.documentElement;
      const observer = new MutationObserver((records) => {
        // Fast-path: only react when element nodes are added/removed
        for (const rec of records) {
          if (rec.addedNodes.length > 0 || rec.removedNodes.length > 0) {
            for (const node of rec.addedNodes) {
              if (node.nodeType === 1) {
                scheduleSync();
                return;
              }
            }
            for (const node of rec.removedNodes) {
              if (node.nodeType === 1) {
                scheduleSync();
                return;
              }
            }
          }
        }
      });
      observer.observe(rootTarget, { childList: true, subtree: true });

      window.addEventListener('resize', scheduleLiftUpdate);
      syncIconsAndComposer();

      return {
        resync: syncIconsAndComposer,
        dispose: () => {
          observer.disconnect();
          if (stackResizeObserver) stackResizeObserver.disconnect();
          if (stackMutationObserver) stackMutationObserver.disconnect();
          if (syncRaf) cancelAnimationFrame(syncRaf);
          if (liftRaf) cancelAnimationFrame(liftRaf);
          window.removeEventListener('resize', scheduleLiftUpdate);
          restoreReplacedIcons();
          stage.dispose();
        },
      };
    }

    const inject = ['slots', 'theme'];

    function mountAll() {
      installStyle();
      if (typeof document === 'undefined') return;
      if (window[GLOBAL_KEY]) {
        window[GLOBAL_KEY].dispose();
      }
      const cosmos = createCosmosController();
      const enhancer = installDomEnhancer(cosmos);
      window[GLOBAL_KEY] = {
        resync: () => {
          installStyle();
          enhancer.resync();
        },
        dispose: () => {
          enhancer.dispose();
          cosmos.dispose();
          delete window[GLOBAL_KEY];
        },
      };
    }

    function teardownAll() {
      if (typeof window !== 'undefined' && window[GLOBAL_KEY]) {
        window[GLOBAL_KEY].dispose();
      }
      removeStyle();
    }

    function apply(ctx) {
      let active = true;
      const safeMount = () => {
        if (!active) return;
        mountAll();
      };

      installStyle();
      if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', safeMount, { once: true });
        } else {
          safeMount();
        }
      }
      ctx.on?.('ready', () => {
        if (!active) return;
        if (typeof window !== 'undefined' && window[GLOBAL_KEY]) {
          window[GLOBAL_KEY].resync();
        } else {
          safeMount();
        }
      });

      const cleanup = () => {
        active = false;
        if (typeof document !== 'undefined') {
          document.removeEventListener('DOMContentLoaded', safeMount);
        }
        teardownAll();
      };

      if (typeof ctx.effect === 'function') {
        ctx.effect(() => cleanup);
      } else {
        ctx.on?.('dispose', cleanup);
      }
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  },
});

/* CliniPortal 2.0 — Clinical Cheatsheets Standalone Engine (Auto-synced via tools/scripts/sync-cheatsheets-standalone.mjs) */
(() => {
  // src/data/clinical-cheatsheets-data.ts
  var CLINICAL_CHEATSHEETS_DATA = [
    // ══════════════════════════════════════════════════════════
    // NHÓM 0: LÝ THUYẾT NHANH (SƠ ĐỒ & KIẾN THỨC CỐT LÕI 15 GIÂY)
    // ══════════════════════════════════════════════════════════
    {
      id: "theory-crp-pct-kinetics",
      title: "\u0110\u1ED9ng H\u1ECDc & Gi\xE1 Tr\u1ECB L\xE2m S\xE0ng CRP, PCT (v\xE0 IG%)",
      category: "L\xFD thuy\u1EBFt nhanh",
      badge: "THEORY \u2022 BIOMARKER",
      badgeClass: "badge-primary",
      icon: "fa-chart-line",
      summary: "M\u1ED1c th\u1EDDi gian t\u0103ng/\u0111\u1EC9nh/T\xBD c\u1EE7a IG% \u2192 PCT \u2192 CRP, ng\u01B0\u1EE1ng c\u1EAFt nhi\u1EC5m khu\u1EA9n v\xE0 quy t\u1EAFc ng\u1EEBng kh\xE1ng sinh SSC 2021.",
      diagramCaption: "\u0110\u1ED9ng h\u1ECDc t\u01B0\u01A1ng \u0111\u1ED1i IG% \u2022 PCT \u2022 CRP theo th\u1EDDi gian t\u1EEB k\xEDch th\xEDch vi\xEAm (\u221224h \u0111\u1EBFn >48h)",
      diagramSvg: `<svg class="cs-diagram-svg" viewBox="0 0 920 356" xmlns="http://www.w3.org/2000/svg" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <defs>
        <linearGradient id="csIgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.02" />
        </linearGradient>
        <linearGradient id="csPctGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0.02" />
        </linearGradient>
        <linearGradient id="csCrpGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <rect x="70" y="28" width="810" height="256" rx="10" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />
      <line x1="70" y1="92" x2="880" y2="92" stroke="var(--color-border, #cbd5e1)" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55" />
      <line x1="70" y1="156" x2="880" y2="156" stroke="var(--color-border, #cbd5e1)" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55" />
      <line x1="70" y1="220" x2="880" y2="220" stroke="var(--color-border, #cbd5e1)" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55" />
      <line x1="210" y1="28" x2="210" y2="284" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="6 4" />
      <rect x="148" y="36" width="124" height="22" rx="11" fill="rgba(239, 68, 68, 0.14)" stroke="#ef4444" stroke-width="1" />
      <text x="210" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">0h: K\xEDch th\xEDch / sepsis</text>
      <line x1="330" y1="64" x2="330" y2="284" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6" />
      <line x1="450" y1="64" x2="450" y2="284" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6" />
      <line x1="710" y1="64" x2="710" y2="284" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6" />
      <path d="M 95 272 C 125 262, 155 149, 200 126 C 250 102, 300 114, 390 159 C 480 204, 620 244, 860 266 L 860 284 L 95 284 Z" fill="url(#csIgGrad)" />
      <path d="M 95 272 C 125 262, 155 149, 200 126 C 250 102, 300 114, 390 159 C 480 204, 620 244, 860 266" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round" />
      <path d="M 210 278 C 255 276, 295 252, 330 192 C 365 132, 405 78, 465 76 C 535 74, 610 106, 685 176 C 745 232, 805 258, 860 268 L 860 284 L 210 284 Z" fill="url(#csPctGrad)" />
      <path d="M 210 278 C 255 276, 295 252, 330 192 C 365 132, 405 78, 465 76 C 535 74, 610 106, 685 176 C 745 232, 805 258, 860 268" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round" />
      <path d="M 210 281 C 320 280, 400 274, 450 242 C 520 196, 595 88, 710 80 C 785 75, 825 129, 865 184 L 865 284 L 210 284 Z" fill="url(#csCrpGrad)" />
      <path d="M 210 281 C 320 280, 400 274, 450 242 C 520 196, 595 88, 710 80 C 785 75, 825 129, 865 184" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="155" cy="176" r="5" fill="#8b5cf6" stroke="#ffffff" stroke-width="2" />
      <circle cx="330" cy="192" r="5.5" fill="#0284c7" stroke="#ffffff" stroke-width="2" />
      <circle cx="465" cy="76" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="2" />
      <circle cx="450" cy="242" r="5.5" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
      <circle cx="710" cy="80" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
      <rect x="82" y="96" width="118" height="44" rx="7" fill="var(--color-surface, #ffffff)" stroke="#8b5cf6" stroke-width="1.3" />
      <text x="141" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">IG% s\u1EDBm \u221224h</text>
      <text x="141" y="130" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--color-text-muted, #64748b)">AUC 0.818 tr\u01B0\u1EDBc LS</text>
      <rect x="378" y="32" width="184" height="36" rx="7" fill="var(--color-surface, #ffffff)" stroke="#0284c7" stroke-width="1.4" />
      <text x="470" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">\u0110\u1EC9nh PCT: 6\u201312 gi\u1EDD</text>
      <text x="470" y="61" text-anchor="middle" font-size="10" font-weight="600" fill="var(--color-text-muted, #64748b)">Duy tr\xEC 8\u201324h \u2022 T\xBD: 18\u201324h</text>
      <rect x="612" y="32" width="214" height="36" rx="7" fill="var(--color-surface, #ffffff)" stroke="#f59e0b" stroke-width="1.4" />
      <text x="719" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">\u0110\u1EC9nh CRP: 24\u201348 gi\u1EDD</text>
      <text x="719" y="61" text-anchor="middle" font-size="10" font-weight="600" fill="var(--color-text-muted, #64748b)">B\xE1n th\u1EA3i huy\u1EBFt thanh ~19 gi\u1EDD</text>
      <rect x="238" y="176" width="136" height="34" rx="6" fill="var(--color-surface, #ffffff)" stroke="#0284c7" stroke-width="1.1" />
      <text x="306" y="190" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">PCT b\u1EAFt \u0111\u1EA7u t\u0103ng</text>
      <text x="306" y="204" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--color-text-muted, #64748b)">2\u20134h (t\u0103ng nhanh 2\u20136h)</text>
      <rect x="462" y="226" width="142" height="34" rx="6" fill="var(--color-surface, #ffffff)" stroke="#f59e0b" stroke-width="1.1" />
      <text x="533" y="240" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">CRP b\u1EAFt \u0111\u1EA7u t\u0103ng</text>
      <text x="533" y="254" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--color-text-muted, #64748b)">6\u20138h (ho\u1EB7c 12\u201324h)</text>
      <text x="34" y="159" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)" transform="rotate(-90 34 159)">M\u1EE9c \u0111\u1ED9 t\u0103ng t\u01B0\u01A1ng \u0111\u1ED1i</text>
      <line x1="70" y1="284" x2="880" y2="284" stroke="var(--color-text, #0f172a)" stroke-width="1.4" opacity="0.6" />
      <text x="118" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">\u221224h</text>
      <text x="210" y="308" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">0h</text>
      <text x="330" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">2\u20134h</text>
      <text x="450" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">6\u20138h</text>
      <text x="580" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)">12\u201324h</text>
      <text x="710" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">24\u201348h</text>
      <text x="840" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)">&gt; 48h</text>
      <text x="475" y="338" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Th\u1EDDi gian t\u1EEB khi k\xEDch th\xEDch vi\xEAm / ch\u1EA9n \u0111o\xE1n l\xE2m s\xE0ng (gi\u1EDD)</text>
    </svg>`,
      details: {
        firstLine: "M\u1ED1c \u0111\u1ED9ng h\u1ECDc & ng\u01B0\u1EE1ng c\u1EAFt d\u1EC5 qu\xEAn:",
        dosing: [
          "**IG% (CTM s\u1EDBm):** T\u0103ng s\u1EDBm **\u221224h** tr\u01B0\u1EDBc Sepsis-3 (cut-off **> 0.45\u20131.0%**); **NLR \u2265 6** c\u1EA3nh b\xE1o t\u1EED vong 72h.",
          "**PCT** (b\u1ECB \u1EE9c ch\u1EBF b\u1EDFi IFN-\u03B3 trong virus): T\u0103ng **2\u20134h** \u2022 \u0110\u1EC9nh **6\u201312h** \u2022 T\xBD **18\u201324h**. Cut-off **> 0.5 ng/mL** g\u1EE3i \xFD vi khu\u1EA9n (Sp ~90%).",
          "**CRP** (gan t\u1ED5ng h\u1EE3p qua IL-6): T\u0103ng **6\u20138h** \u2022 \u0110\u1EC9nh **24\u201348h** \u2022 T\xBD **~19h**. Nh\u1EA1y cao, \u0111\u1EB7c hi\u1EC7u th\u1EA5p (~65%); **> 50 mg/L** (~90% nhi\u1EC5m khu\u1EA9n).",
          "**Ph\u1ED1i h\u1EE3p CRP + PCT:** \u0110\u1EA9y hi\u1EC7u su\u1EA5t ch\u1EA9n \u0111o\xE1n l\xEAn **AUC 0.91** (Sn 92%, Sp 93%)."
        ],
        secondary: [
          "**SSC 2021:** **KH\xD4NG** d\xF9ng \u0111\u01A1n \u0111\u1ED9c PCT \u0111\u1EC3 tr\xEC ho\xE3n kh\u1EDFi tr\u1ECB KS; **D\xD9NG** PCT \u0111\u1EC3 **NG\u1EEANG KS** khi gi\u1EA3m **\u2265 80\u201390%** so v\u1EDBi \u0111\u1EC9nh ho\u1EB7c **< 0.5 ng/mL**.",
          "**C\u1EA1m b\u1EABy \u0111\u01A1n v\u1ECB 10x:** **5.0 mg/dL = 50 mg/L** (B\xECnh th\u01B0\u1EDDng < 3 mg/L; Nh\u1EB9 3\u201310; V\u1EEBa 10\u2013100; R\xF5 r\u1EC7t **> 100 mg/L**).",
          "**B\u1EA5t t\u01B0\u01A1ng h\u1EE3p (CRP r\u1EA5t cao + PCT th\u1EA5p):** Ngh\u0129 2 nh\xF3m \u2014 **vi\xEAm kh\xF4ng nhi\u1EC5m tr\xF9ng** (SLE, vi\xEAm t\u1EE5y, NMCT) HO\u1EB6C **\u1ED5 \xE1p xe khu tr\xFA k\xEDn**."
        ]
      },
      tags: ["CRP", "PCT", "Procalcitonin", "IG%", "NLR", "Marker vi\xEAm", "Sepsis", "SSC 2021"],
      synonyms: ["dong hoc crp", "dong hoc pct", "marker viem", "nhiem khuan", "viem nhiem", "presepsin", "mdw", "ly thuyet"],
      actionUrl: "#/clinical-handbook/truyen-nhiem/sot-crnn/fuo-04-gia-tri-dong-hoc-marker-viem-nhiem",
      actionText: "\u0110\u1ECDc b\xE0i \u0111\u1EA7y \u0111\u1EE7"
    },
    {
      id: "theory-antibiotic-moa",
      title: "Ph\xE2n Lo\u1EA1i Kh\xE1ng Sinh Theo C\u01A1 Ch\u1EBF T\xE1c \u0110\u1ED9ng",
      category: "L\xFD thuy\u1EBFt nhanh",
      badge: "THEORY \u2022 KH\xC1NG SINH",
      badgeClass: "badge-purple",
      icon: "fa-capsules",
      summary: "5 \u0111\xEDch t\xE1c \u0111\u1ED9ng ph\xE2n t\u1EED tr\xEAn t\u1EBF b\xE0o vi khu\u1EA9n, ph\xE2n bi\u1EC7t Di\u1EC7t khu\u1EA9n vs K\xECm khu\u1EA9n v\xE0 c\xE1c ngo\u1EA1i l\u1EC7 kinh \u0111i\u1EC3n d\u1EC5 nh\u1EA7m.",
      diagramCaption: "B\u1EA3n \u0111\u1ED3 5 \u0111\xEDch t\xE1c \u0111\u1ED9ng ph\xE2n t\u1EED c\u1EE7a kh\xE1ng sinh tr\xEAn t\u1EBF b\xE0o vi khu\u1EA9n",
      diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <rect x="6" y="6" width="988" height="458" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />
      <text x="500" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="var(--color-text, #0f172a)">5 \u0110\xCDCH T\xC1C \u0110\u1ED8NG PH\xC2N T\u1EEC C\u1EE6A KH\xC1NG SINH</text>
      <text x="500" y="56" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-text-muted, #64748b)">Xanh l\xE1: Di\u1EC7t khu\u1EA9n (Bactericidal)  \u2022  V\xE0ng cam: K\xECm khu\u1EA9n (Bacteriostatic)</text>

      <g transform="translate(24, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(2, 132, 199, 0.08)" stroke="#0284c7" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#0284c7" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">1. \u1EE8C CH\u1EBE V\xC1CH T\u1EBE B\xC0O</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">\u0110\xEDch: PBP (Transpeptidase) &amp; D-Ala-D-Ala</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#0284c7">\u2022 Beta-lactam:</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Penicillin, Cepha, Carbapenem, Aztreonam</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#0284c7">\u2022 Glycopeptide:</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Vancomycin, Teicoplanin</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">\u2713 Di\u1EC7t khu\u1EA9n (Vanco k\xECm khu\u1EA9n Enterococcus)</text>
      </g>

      <g transform="translate(349, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(139, 92, 246, 0.08)" stroke="#8b5cf6" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#8b5cf6" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">2. \u1EE8C CH\u1EBE PROTEIN (RIBOSOME)</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">\u0110\xEDch: Ti\u1EC3u ph\u1EA7n 30S ho\u1EB7c 50S (70S)</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#7c3aed">\u2022 30S ("AT"):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Aminoglycoside (di\u1EC7t), Tetracycline (k\xECm)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#7c3aed">\u2022 50S ("CELL"):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Cloramphenicol, Macrolide, Linezolid, Clinda</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#d97706">\u2713 \u0110a s\u1ED1 k\xECm khu\u1EA9n (Tr\u1EEB Aminoglycoside)</text>
      </g>

      <g transform="translate(674, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#ef4444" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">3. \u1EE8C CH\u1EBE ACID NUCLEIC</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">\u0110\xEDch: DNA Gyrase / Topo IV \u2022 RNA Pol</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#dc2626">\u2022 Fluoroquinolone:</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Cipro, Levo, Moxifloxacin (DNA Gyrase/IV)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#dc2626">\u2022 Rifampin &amp; Metronidazole:</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">RNA Polymerase \u2022 Ph\xE1 xo\u1EAFn DNA k\u1EF5 kh\xED</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">\u2713 Di\u1EC7t khu\u1EA9n (ph\u1EE5 thu\u1ED9c n\u1ED3ng \u0111\u1ED9)</text>
      </g>

      <g transform="translate(150, 270)">
        <rect x="0" y="0" width="335" height="176" rx="10" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" stroke-width="1.4" />
        <rect x="10" y="10" width="315" height="28" rx="6" fill="#f59e0b" />
        <text x="167" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">4. \u1EE8C CH\u1EBE CHUY\u1EC2N H\xD3A FOLIC ACID</text>
        <text x="167" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">\u0110\xEDch: Dihydropteroate Synthase &amp; DHFR</text>
        <line x1="16" y1="68" x2="319" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#d97706">\u2022 Sulfamethoxazole (SMX):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">C\u1EA1nh tranh PABA (b\u01B0\u1EDBc 1 t\u1ED5ng h\u1EE3p DHF)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#d97706">\u2022 Trimethoprim (TMP):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u1EE8c ch\u1EBF DHFR (b\u01B0\u1EDBc 2 t\u1EA1o THF ho\u1EA1t t\xEDnh)</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">\u2713 \u0110\u01A1n \u0111\u1ED9c: K\xECm khu\u1EA9n \u2022 Ph\u1ED1i h\u1EE3p (1:5): Di\u1EC7t khu\u1EA9n</text>
      </g>

      <g transform="translate(515, 270)">
        <rect x="0" y="0" width="335" height="176" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.4" />
        <rect x="10" y="10" width="315" height="28" rx="6" fill="#10b981" />
        <text x="167" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">5. PH\xC1 H\u1EE6Y M\xC0NG T\u1EBE B\xC0O CH\u1EA4T</text>
        <text x="167" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">\u0110\xEDch: LPS m\xE0ng ngo\xE0i Gram (\u2212) \u2022 Kh\u1EED c\u1EF1c Gram (+)</text>
        <line x1="16" y1="68" x2="319" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#059669">\u2022 Polymyxin (Colistin, Polymyxin B):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Ph\xE1 m\xE0ng ngo\xE0i Gram (\u2212) \u0111a kh\xE1ng (CRE, CRAB)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#059669">\u2022 Lipopeptide (Daptomycin):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">R\xF2 r\u1EC9 K\u207A kh\u1EED c\u1EF1c m\xE0ng Gram (+) (MRSA, VRE)</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#dc2626">\u2713 Di\u1EC7t khu\u1EA9n nhanh \u2022 KH\xD4NG d\xF9ng Dapto cho vi\xEAm ph\u1ED5i</text>
      </g>
    </svg>`,
      details: {
        firstLine: "5 \u0111\xEDch t\xE1c \u0111\u1ED9ng c\u1ED1t l\xF5i (C\u01A1 ch\u1EBF \u2192 Nh\xF3m thu\u1ED1c \u2192 Di\u1EC7t/K\xECm khu\u1EA9n):",
        dosing: [
          "**1. V\xE1ch t\u1EBF b\xE0o** (PBP / D-Ala-D-Ala) \u2014 **DI\u1EC6T KHU\u1EA8N:** **Beta-lactam** (Penicillin, Cepha, Carbapenem, Aztreonam), **Glycopeptide** (Vancomycin, Teicoplanin).",
          "**2. Ribosome 30S:** **Aminoglycoside** (Gentamicin, Amikacin \u2014 **DI\u1EC6T KHU\u1EA8N**); **Tetracycline/Glycylcycline** (Doxycycline, Tigecycline \u2014 **K\xCCM KHU\u1EA8N**).",
          "**3. Ribosome 50S** \u2014 **K\xCCM KHU\u1EA8N:** **Macrolide** (Azithro, Clarithro), **Lincosamide** (Clindamycin), **Oxazolidinone** (Linezolid), **Cloramphenicol**.",
          "**4. Acid Nucleic** \u2014 **DI\u1EC6T KHU\u1EA8N:** **Fluoroquinolone** (Cipro, Levo, Moxi \u2014 DNA Gyrase/Topo IV), **Rifampin** (RNA Pol), **Metronidazole** (ph\xE1 xo\u1EAFn DNA k\u1EF5 kh\xED).",
          "**5. Acid Folic & M\xE0ng t\u1EBF b\xE0o** \u2014 **DI\u1EC6T KHU\u1EA8N:** **TMP-SMX** (ch\u1EB7n 2 b\u01B0\u1EDBc PABA & DHFR); **Colistin/Polymyxin B** (m\xE0ng LPS Gram \u2212); **Daptomycin** (kh\u1EED c\u1EF1c m\xE0ng Gram +)."
        ],
        secondary: [
          '**M\u1EB9o nh\u1EDB 30S vs 50S:** "Mua **AT** \u1EDF 30, **CELL** \u1EDF 50" \u2014 **A**minoglycoside, **T**etracycline (**30S**); **C**loramphenicol, **E**rythro/Macrolide, **L**inezolid, c**L**indamycin (**50S**).',
          "**3 ngo\u1EA1i l\u1EC7 d\u1EC5 nh\u1EA7m:** (1) **Aminoglycoside** \u1EE9c ch\u1EBF 30S nh\u01B0ng **DI\u1EC6T KHU\u1EA8N**; (2) **TMP + SMX** \u0111\u01A1n \u0111\u1ED9c k\xECm khu\u1EA9n nh\u01B0ng ph\u1ED1i h\u1EE3p 1:5 **DI\u1EC6T KHU\u1EA8N hi\u1EC7p \u0111\u1ED3ng**; (3) **Vancomycin** ch\u1EC9 **K\xCCM KHU\u1EA8N** tr\xEAn Enterococcus.",
          "**C\u1EA1m b\u1EABy kinh \u0111i\u1EC3n:** **KH\xD4NG d\xF9ng Daptomycin** \u0111i\u1EC1u tr\u1ECB **vi\xEAm ph\u1ED5i** v\xEC b\u1ECB surfactant ph\u1EBF nang b\u1EA5t ho\u1EA1t ho\xE0n to\xE0n."
        ]
      },
      tags: ["Kh\xE1ng sinh", "C\u01A1 ch\u1EBF t\xE1c \u0111\u1ED9ng", "Beta-lactam", "Ribosome 30S/50S", "Di\u1EC7t khu\u1EA9n", "K\xECm khu\u1EA9n", "AWaRe"],
      synonyms: [
        "khang sinh",
        "co che tac dong",
        "phan loai khang sinh",
        "diet khuan",
        "kim khuan",
        "beta lactam",
        "aminoglycoside",
        "quinolone",
        "macrolide",
        "tetracycline",
        "vancomycin",
        "daptomycin",
        "colistin",
        "linezolid",
        "moa"
      ],
      actionUrl: "#/basic-medical/antibiotics/module2-phan-loai-aware/ks-2-1-co-che-tac-dung-cau-truc-hoa-hoc",
      actionText: "\u0110\u1ECDc b\xE0i \u0111\u1EA7y \u0111\u1EE7"
    },
    {
      id: "theory-hbv-paraclinical",
      title: "C\u1EADn L\xE2m S\xE0ng Cho HBV (BYT 2026 / EASL / APASL)",
      category: "L\xFD thuy\u1EBFt nhanh",
      badge: "THEORY \u2022 HBV",
      badgeClass: "badge-success",
      icon: "fa-virus",
      summary: "L\u01B0u \u0111\u1ED3 4 b\u01B0\u1EDBc c\u1EADn l\xE2m s\xE0ng HBV: S\xE0ng l\u1ECDc \u0111\u1EA7u tay \u2192 4 tr\u1EE5 c\u1ED9t khi HBsAg (+) \u2192 Ng\u01B0\u1EE1ng kh\u1EDFi tr\u1ECB NAs \u2192 L\u1ECBch theo d\xF5i \u0111\u1ECBnh k\u1EF3.",
      diagramCaption: "L\u01B0u \u0111\u1ED3 t\u1ED5ng qu\xE1t ti\u1EBFp c\u1EADn c\u1EADn l\xE2m s\xE0ng HBV (Q\u0110 1740/Q\u0110-BYT 2026 \u2022 EASL 2025 \u2022 APASL 2026)",
      diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <defs>
        <marker id="hbvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-muted, #64748b)" />
        </marker>
      </defs>
      <rect x="6" y="6" width="948" height="508" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />

      <!-- Step 1 -->
      <rect x="240" y="20" width="480" height="44" rx="8" fill="rgba(2, 132, 199, 0.12)" stroke="#0284c7" stroke-width="1.5" />
      <text x="480" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">B\u01AF\u1EDAC 1: S\xC0NG L\u1ECCC \u0110\u1EA6U TAY</text>
      <text x="480" y="55" text-anchor="middle" font-size="11" font-weight="600" fill="var(--color-text, #0f172a)">HBsAg (\u0111\u1ECBnh t\xEDnh) &amp; anti-HBc Total</text>

      <!-- Branch lines Step 1 -> HBsAg(-) / HBsAg(+) -->
      <path d="M 480 64 L 480 82 M 210 82 L 700 82 M 210 82 L 210 98 M 700 82 L 700 98" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hbvArr)" />

      <!-- Left: HBsAg (-) -->
      <rect x="115" y="100" width="190" height="32" rx="7" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.4" />
      <text x="210" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">HBsAg (\u2212) \u2192 XN anti-HBs</text>

      <path d="M 210 132 L 210 148 M 110 148 L 310 148 M 110 148 L 110 164 M 310 148 L 310 164" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hbvArr)" />

      <rect x="24" y="166" width="172" height="58" rx="8" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" stroke-width="1.2" />
      <text x="110" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">anti-HBs &lt; 10 IU/L</text>
      <text x="110" y="203" text-anchor="middle" font-size="10.2" fill="var(--color-text-muted, #64748b)">Ch\u01B0a c\xF3 mi\u1EC5n d\u1ECBch</text>
      <text x="110" y="217" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">\u2192 Ti\xEAm v\u1EAFc-xin HBV</text>

      <rect x="214" y="166" width="192" height="58" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.2" />
      <text x="310" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">anti-HBs \u2265 10 IU/L</text>
      <text x="310" y="203" text-anchor="middle" font-size="10.2" fill="var(--color-text-muted, #64748b)">\u0110\xE3 c\xF3 mi\u1EC5n d\u1ECBch b\u1EA3o v\u1EC7</text>
      <text x="310" y="217" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">(anti-HBc + nhi\u1EC5m c\u0169 / \u2212 ti\xEAm)</text>

      <!-- Right: HBsAg (+) -->
      <rect x="460" y="100" width="476" height="124" rx="9" fill="rgba(239, 68, 68, 0.07)" stroke="#ef4444" stroke-width="1.5" />
      <rect x="470" y="109" width="456" height="26" rx="5" fill="#dc2626" />
      <text x="698" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">HBsAg (+) \u2192 B\u01AF\u1EDAC 2: \u0110\xC1NH GI\xC1 TO\xC0N DI\u1EC6N (4 TR\u1EE4 C\u1ED8T)</text>
      <text x="476" y="154" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">1. Vi r\xFAt: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">HBV DNA (RT-PCR), HBeAg/anti-HBe, qHBsAg / HBcrAg</tspan></text>
      <text x="476" y="173" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">2. Gan &amp; m\xE1u: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">ALT/AST (ULN 30 nam / 19 n\u1EEF), Bili, Alb, PT/INR, CTM (PLT)</tspan></text>
      <text x="476" y="192" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">3. X\u01A1 h\xF3a gan: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">APRI, FIB-4, FibroScan (\u2265F2: &gt;7 kPa; F4: &gt;11\u201314 kPa)</tspan></text>
      <text x="476" y="211" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">4. \u0110\u1ED3ng nhi\u1EC5m &amp; Th\u1EADn: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">anti-HCV/HDV/HIV, Cre/eGFR, Phosphat, n\u01B0\u1EDBc ti\u1EC3u, lipid</tspan></text>

      <!-- Step 2 -> Step 3 -->
      <path d="M 698 224 L 698 244 M 248 244 L 712 244 M 248 244 L 248 260 M 712 244 L 712 260" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hbvArr)" />

      <!-- Step 3 Left: Treat NAs -->
      <rect x="24" y="262" width="448" height="236" rx="10" fill="rgba(2, 132, 199, 0.06)" stroke="#0284c7" stroke-width="1.5" />
      <rect x="34" y="272" width="428" height="26" rx="6" fill="#0284c7" />
      <text x="248" y="289" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">C\xD3 CH\u1EC8 \u0110\u1ECANH NAs (TDF / TAF / ETV) \u2192 THEO D\xD5I \u0110ANG \u0110I\u1EC0U TR\u1ECA</text>
      <text x="40" y="317" font-size="10.8" font-weight="800" fill="#0284c7">Ch\u1EC9 \u0111\u1ECBnh khi c\xF3 \u2265 1 ti\xEAu ch\xED:</text>
      <text x="40" y="334" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 X\u01A1 gan (F4) ho\u1EB7c \u2265F2 (APRI &gt; 0,5 / FibroScan &gt; 7 kPa)</text>
      <text x="40" y="350" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 HBV DNA &gt; 2.000 IU/mL + ALT &gt; ULN</text>
      <text x="40" y="366" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 HBV DNA (+) + Y\u1EBFu t\u1ED1 nguy c\u01A1 cao (HCC, \u0111\u1ED3ng nhi\u1EC5m, UCMD, \u0110T\u0110...)</text>
      <line x1="38" y1="378" x2="458" y2="378" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="40" y="396" font-size="10.8" font-weight="800" fill="#059669">L\u1ECBch theo d\xF5i \u0111ang \u0111i\u1EC1u tr\u1ECB:</text>
      <text x="40" y="414" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 CTM, ALT, AST, Creatinin/eGFR: m\u1ED7i 12\u201324 tu\u1EA7n (+ Bili/Alb/INR n\u1EBFu x\u01A1 gan)</text>
      <text x="40" y="432" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 \u0110\u1ECBnh l\u01B0\u1EE3ng HBV DNA: tu\u1EA7n 12, 24, 48 \u2192 sau \u0111\xF3 m\u1ED7i 24\u201348 tu\u1EA7n</text>
      <text x="40" y="450" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 T\u1EA7m so\xE1t HCC: Si\xEAu \xE2m + AFP / AFP-L3 / PIVKA-II m\u1ED7i 24 tu\u1EA7n</text>
      <text x="40" y="468" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 \u0110\xE1nh gi\xE1 x\u01A1 h\xF3a gan: m\u1ED7i 24\u201348 tu\u1EA7n \u2022 HBeAg/anti-HBe: m\u1ED7i 48 tu\u1EA7n</text>
      <text x="40" y="486" font-size="10.2" font-weight="700" fill="#dc2626">\u2605 T\xE1i kh\xE1m tu\xE2n th\u1EE7: m\u1ED7i 12 tu\u1EA7n n\u0103m \u0111\u1EA7u / x\u01A1 gan</text>

      <!-- Step 3 Right: Untreated -->
      <rect x="488" y="262" width="448" height="236" rx="10" fill="rgba(139, 92, 246, 0.06)" stroke="#8b5cf6" stroke-width="1.5" />
      <rect x="498" y="272" width="428" height="26" rx="6" fill="#7c3aed" />
      <text x="712" y="289" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">CH\u01AFA CH\u1EC8 \u0110\u1ECANH NAs \u2192 THEO D\xD5I \u0110\u1ECANH K\u1EF2</text>
      <text x="504" y="317" font-size="10.8" font-weight="800" fill="#7c3aed">\u0110i\u1EC1u ki\u1EC7n ch\u01B0a kh\u1EDFi tr\u1ECB:</text>
      <text x="504" y="334" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 HBV DNA &lt; 2.000 IU/mL</text>
      <text x="504" y="350" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 ALT b\xECnh th\u01B0\u1EDDng li\xEAn t\u1EE5c &amp; kh\xF4ng x\u01A1 h\xF3a \u0111\xE1ng k\u1EC3</text>
      <text x="504" y="366" font-size="10.5" fill="var(--color-text, #0f172a)">\u2022 Kh\xF4ng c\xF3 y\u1EBFu t\u1ED1 nguy c\u01A1 cao k\xE8m theo</text>
      <line x1="502" y1="378" x2="922" y2="378" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="396" font-size="10.8" font-weight="800" fill="#059669">L\u1ECBch theo d\xF5i ch\u01B0a \u0111i\u1EC1u tr\u1ECB:</text>
      <text x="504" y="414" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 L\xE2m s\xE0ng, CTM/Ti\u1EC3u c\u1EA7u, ALT, AST: m\u1ED7i 3\u20136 th\xE1ng n\u0103m \u0111\u1EA7u \u2192 6\u201312 th\xE1ng</text>
      <text x="504" y="432" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 \u0110\u1ECBnh l\u01B0\u1EE3ng HBV DNA &amp; HBeAg: m\u1ED7i 24\u201348 tu\u1EA7n</text>
      <text x="504" y="450" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 R\xFAt ng\u1EAFn 3\u20136 th\xE1ng n\u1EBFu HBV DNA dao \u0111\u1ED9ng 2.000\u201320.000 IU/mL</text>
      <text x="504" y="468" font-size="10.5" fill="var(--color-text-muted, #64748b)">\u2022 T\u1EA7m so\xE1t HCC: Si\xEAu \xE2m + AFP m\u1ED7i 24\u201348 tu\u1EA7n (m\u1ED7i 24 tu\u1EA7n n\u1EBFu nguy c\u01A1)</text>
    </svg>`,
      details: {
        firstLine: "Tr\xECnh t\u1EF1 4 b\u01B0\u1EDBc c\u1EADn l\xE2m s\xE0ng & ng\u01B0\u1EE1ng quy\u1EBFt \u0111\u1ECBnh (Q\u0110 1740/Q\u0110-BYT 2026):",
        dosing: [
          "**B\u01B0\u1EDBc 1 \u2014 S\xE0ng l\u1ECDc (HBsAg & anti-HBc Total):** **HBsAg (+) > 6 th\xE1ng** = Vi\xEAm gan B m\u1EA1n. **HBsAg (\u2212)** ki\u1EC3m tra **anti-HBs**: **< 10 IU/L** \u2192 ti\xEAm v\u1EAFc-xin; **\u2265 10 IU/L** \u2192 \u0111\xE3 mi\u1EC5n d\u1ECBch (**anti-HBc +** nhi\u1EC5m c\u0169; **anti-HBc \u2212** sau ti\xEAm).",
          "**B\u01B0\u1EDBc 2 \u2014 4 tr\u1EE5 c\u1ED9t khi HBsAg (+):** (1) **Vi r\xFAt:** HBV DNA (RT-PCR), HBeAg/anti-HBe, qHBsAg/HBcrAg; (2) **Gan & m\xE1u:** ALT/AST (ULN **30 U/L nam**, **19 U/L n\u1EEF**), Bilirubin, Albumin, PT/INR, CTM/Ti\u1EC3u c\u1EA7u; (3) **X\u01A1 h\xF3a:** **APRI**, FIB-4, **FibroScan** (\u2265F2 **> 7 kPa**; F4 **> 11\u201314 kPa**); (4) **\u0110\u1ED3ng nhi\u1EC5m & Th\u1EADn:** anti-HCV/HDV/HIV, Creatinin/eGFR, Phosphat, n\u01B0\u1EDBc ti\u1EC3u, \u0111\u01B0\u1EDDng/lipid.",
          "**B\u01B0\u1EDBc 3 \u2014 Ch\u1EC9 \u0111\u1ECBnh NAs ngay (TDF/TAF/ETV) khi c\xF3 \u2265 1 ti\xEAu ch\xED:** (1) **X\u01A1 gan (F4)** ho\u1EB7c **\u2265F2** (**APRI > 0,5** / **FibroScan > 7 kPa**) b\u1EA5t k\u1EC3 ALT/DNA; (2) **HBV DNA > 2.000 IU/mL** + **ALT > ULN**; (3) **HBV DNA (+)** + **y\u1EBFu t\u1ED1 nguy c\u01A1 cao** (gia \u0111\xECnh HCC/x\u01A1 gan, \u0111\u1ED3ng nhi\u1EC5m HCV/HDV/HIV, \u1EE9c ch\u1EBF mi\u1EC5n d\u1ECBch/h\xF3a tr\u1ECB, \u0110T\u0110/MASLD, bi\u1EC3u hi\u1EC7n ngo\xE0i gan, t\xE1i ph\xE1t sau ng\u1EEBng NAs).",
          "**B\u01B0\u1EDBc 4A \u2014 Theo d\xF5i \u0110ANG \u0111i\u1EC1u tr\u1ECB NAs:** CTM, ALT, AST, Creatinin/eGFR m\u1ED7i **12\u201324 tu\u1EA7n** (+ Bili/Alb/INR n\u1EBFu x\u01A1 gan); **HBV DNA** tu\u1EA7n **12, 24, 48** r\u1ED3i m\u1ED7i **24\u201348 tu\u1EA7n**; **HBeAg/anti-HBe** m\u1ED7i **48 tu\u1EA7n**; **HCC** (Si\xEAu \xE2m + AFP/AFP-L3/PIVKA-II) m\u1ED7i **24 tu\u1EA7n**; **X\u01A1 h\xF3a** m\u1ED7i **24\u201348 tu\u1EA7n**.",
          "**B\u01B0\u1EDBc 4B \u2014 Theo d\xF5i CH\u01AFA \u0111i\u1EC1u tr\u1ECB NAs:** CTM/Ti\u1EC3u c\u1EA7u, ALT, AST m\u1ED7i **3\u20136 th\xE1ng** n\u0103m \u0111\u1EA7u r\u1ED3i **6\u201312 th\xE1ng**; **HBV DNA & HBeAg** m\u1ED7i **24\u201348 tu\u1EA7n** (r\xFAt c\xF2n **3\u20136 th\xE1ng** n\u1EBFu DNA **2.000\u201320.000 IU/mL**); **HCC** (Si\xEAu \xE2m + AFP) m\u1ED7i **24\u201348 tu\u1EA7n** (m\u1ED7i **24 tu\u1EA7n** n\u1EBFu c\xF3 nguy c\u01A1)."
        ],
        secondary: [
          "**Ng\u01B0\u1EE1ng ALT chu\u1EA9n h\xF3a d\u1EC5 qu\xEAn:** ULN l\xE0 **30 U/L (nam)** v\xE0 **19 U/L (n\u1EEF)** \u2014 th\u1EA5p h\u01A1n ng\u01B0\u1EE1ng m\xE1y x\xE9t nghi\u1EC7m (~40 U/L), tr\xE1nh b\u1ECF s\xF3t ch\u1EC9 \u0111\u1ECBnh NAs.",
          "**Kh\xF4ng ch\u1EDD ALT t\u0103ng \u1EDF ca x\u01A1 h\xF3a:** C\xF3 **APRI > 0,5** ho\u1EB7c **FibroScan > 7 kPa** (\u2265F2) l\xE0 kh\u1EDFi tr\u1ECB **NAs ngay** b\u1EA5t k\u1EC3 ALT hay t\u1EA3i l\u01B0\u1EE3ng HBV DNA.",
          "**B\u1EABy ti\u1EC1n \u0111i\u1EC1u tr\u1ECB th\u1EADn:** Lu\xF4n \u0111o **Creatinin/eGFR + Phosphat m\xE1u + T\u1ED5ng ph\xE2n t\xEDch n\u01B0\u1EDBc ti\u1EC3u** tr\u01B0\u1EDBc khi ch\u1ECDn **TDF** vs **TAF/ETV**."
        ]
      },
      tags: ["HBV", "Vi\xEAm gan B", "HBsAg", "HBV DNA", "APRI", "FibroScan", "NAs", "HCC", "BYT 2026"],
      synonyms: [
        "viem gan b",
        "hbv",
        "can lam sang hbv",
        "hbsag",
        "anti hbc",
        "anti hbs",
        "hbv dna",
        "apri",
        "fibroscan",
        "pivka",
        "afp",
        "tdf",
        "taf",
        "etv",
        "xo gan"
      ],
      actionUrl: "#/clinical-handbook/truyen-nhiem/viem-gan-b/hbv-01-tieu-chuan-chan-doan-va-cam-bay",
      actionText: "\u0110\u1ECDc b\xE0i \u0111\u1EA7y \u0111\u1EE7"
    },
    {
      id: "theory-hcv-paraclinical",
      title: "C\u1EADn L\xE2m S\xE0ng Cho HCV (S\xE0ng L\u1ECDc \u2192 DAA \u2192 SVR12)",
      category: "L\xFD thuy\u1EBFt nhanh",
      badge: "THEORY \u2022 HCV",
      badgeClass: "badge-warning",
      icon: "fa-microscope",
      summary: "L\u01B0u \u0111\u1ED3 4 b\u01B0\u1EDBc c\u1EADn l\xE2m s\xE0ng HCV: S\xE0ng l\u1ECDc Anti-HCV \u2192 Kh\u1EB3ng \u0111\u1ECBnh HCV RNA/HCVcAg \u2192 \u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc DAA \u2192 Theo d\xF5i & SVR12.",
      diagramCaption: "L\u01B0u \u0111\u1ED3 t\u1ED5ng qu\xE1t ti\u1EBFp c\u1EADn c\u1EADn l\xE2m s\xE0ng HCV (S\xE0ng l\u1ECDc \u2192 Kh\u1EB3ng \u0111\u1ECBnh \u2192 Tr\u01B0\u1EDBc DAA \u2192 SVR12)",
      diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <defs>
        <marker id="hcvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-muted, #64748b)" />
        </marker>
      </defs>
      <rect x="6" y="6" width="948" height="508" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />

      <!-- Step 1 -->
      <rect x="240" y="20" width="480" height="44" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" stroke-width="1.5" />
      <text x="480" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">B\u01AF\u1EDAC 1: S\xC0NG L\u1ECCC HUY\u1EBET THANH H\u1ECCC</text>
      <text x="480" y="55" text-anchor="middle" font-size="11" font-weight="600" fill="var(--color-text, #0f172a)">Anti-HCV (Test nhanh RDT ho\u1EB7c ELISA / CLIA)</text>

      <!-- Step 1 branches -->
      <path d="M 480 64 L 480 82 M 210 82 L 700 82 M 210 82 L 210 98 M 700 82 L 700 98" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hcvArr)" />

      <!-- Left: Anti-HCV (-) -->
      <rect x="115" y="100" width="190" height="30" rx="7" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.4" />
      <text x="210" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Anti-HCV (\u2212)</text>

      <path d="M 210 130 L 210 146 M 106 146 L 314 146 M 106 146 L 106 162 M 314 146 L 314 162" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hcvArr)" />

      <rect x="22" y="164" width="168" height="74" rx="8" fill="rgba(16, 185, 129, 0.07)" stroke="#10b981" stroke-width="1.2" />
      <text x="106" y="186" text-anchor="middle" font-size="11.2" font-weight="800" fill="#059669">Mi\u1EC5n d\u1ECBch b\xECnh th\u01B0\u1EDDng</text>
      <text x="106" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--color-text, #0f172a)">Kh\xF4ng nhi\u1EC5m HCV</text>
      <text x="106" y="224" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">K\u1EBFt th\xFAc s\xE0ng l\u1ECDc</text>

      <rect x="206" y="164" width="216" height="74" rx="8" fill="rgba(239, 68, 68, 0.07)" stroke="#ef4444" stroke-width="1.2" />
      <text x="314" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">Ngo\u1EA1i l\u1EC7 \xE2m t\xEDnh gi\u1EA3</text>
      <text x="314" y="198" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">L\u1ECDc m\xE1u \u2022 Suy gi\u1EA3m MD n\u1EB7ng</text>
      <text x="314" y="212" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">Ph\u01A1i nhi\u1EC5m c\u1EEDa s\u1ED5 &lt; 8\u201312 tu\u1EA7n</text>
      <text x="314" y="228" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0284c7">\u2192 L\xE0m th\u1EB3ng HCV RNA / HCVcAg</text>

      <!-- Right: Anti-HCV (+) -> Step 2 -->
      <rect x="462" y="100" width="474" height="52" rx="8" fill="rgba(2, 132, 199, 0.1)" stroke="#0284c7" stroke-width="1.5" />
      <text x="699" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">Anti-HCV (+) \u2192 B\u01AF\u1EDAC 2: KH\u1EB2NG \u0110\u1ECANH HI\u1EC6N NHI\u1EC4M</text>
      <text x="699" y="139" text-anchor="middle" font-size="10.8" font-weight="600" fill="var(--color-text, #0f172a)">HCV RNA (RT-PCR \u0111\u1ECBnh l\u01B0\u1EE3ng/\u0111\u1ECBnh t\xEDnh) HO\u1EB6C HCVcAg</text>

      <path d="M 699 152 L 699 168 M 565 168 L 810 168 M 565 168 L 565 184 M 810 168 L 810 184" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hcvArr)" />

      <rect x="462" y="186" width="206" height="52" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.2" />
      <text x="565" y="206" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">HCV RNA (\u2212) / HCVcAg (\u2212)</text>
      <text x="565" y="224" text-anchor="middle" font-size="10" fill="var(--color-text-muted, #64748b)">Kh\xF4ng nhi\u1EC5m hi\u1EC7n t\u1EA1i (\u0111\xE3 kh\u1ECFi)</text>

      <rect x="684" y="186" width="252" height="52" rx="8" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" stroke-width="1.4" />
      <text x="810" y="206" text-anchor="middle" font-size="11.2" font-weight="800" fill="#dc2626">HCV RNA (+) / HCVcAg (+)</text>
      <text x="810" y="224" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">X\xE1c \u0111\u1ECBnh nhi\u1EC5m HCV (&gt;6th = M\u1EA1n)</text>

      <!-- Step 2 -> Step 3 & Step 4 -->
      <path d="M 810 238 L 810 256 M 248 256 L 810 256 M 248 256 L 248 272 M 712 256 L 712 272" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hcvArr)" />

      <!-- Step 3: Pre-treatment DAA -->
      <rect x="24" y="274" width="448" height="224" rx="10" fill="rgba(2, 132, 199, 0.06)" stroke="#0284c7" stroke-width="1.5" />
      <rect x="34" y="284" width="428" height="26" rx="6" fill="#0284c7" />
      <text x="248" y="301" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">B\u01AF\u1EDAC 3: \u0110\xC1NH GI\xC1 TR\u01AF\u1EDAC \u0110I\u1EC0U TR\u1ECA DAA</text>
      <text x="40" y="330" font-size="10.8" font-weight="800" fill="#0284c7">1. Ph\xE2n giai \u0111o\u1EA1n x\u01A1 h\xF3a gan (F0\u2013F4):</text>
      <text x="40" y="347" font-size="10.3" fill="var(--color-text, #0f172a)">\u2022 APRI: &lt;0,5 (F0\u20131) \u2022 0,5\u20131,0 (F2\u20133) \u2022 &gt;1,0 (F4)</text>
      <text x="40" y="363" font-size="10.3" fill="var(--color-text, #0f172a)">\u2022 FIB-4: &lt;1,45 (F0\u20131) \u2022 1,45\u20133,25 (F2\u20133) \u2022 &gt;3,25 (F4)</text>
      <text x="40" y="379" font-size="10.3" fill="var(--color-text, #0f172a)">\u2022 FibroScan: &lt;7,1 \u2022 7,1\u20139,4 (F2) \u2022 9,5\u201312,4 (F3) \u2022 \u226512,5 kPa (F4)</text>
      <text x="40" y="396" font-size="10.3" font-weight="700" fill="#dc2626">\u2022 N\u1EBFu F4 \u2192 t\xEDnh Child-Pugh (B/C c\u1EA5m \u1EE9c ch\u1EBF protease NS3/4A)</text>
      <line x1="38" y1="408" x2="458" y2="408" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="40" y="426" font-size="10.8" font-weight="800" fill="#0284c7">2. X\xE9t nghi\u1EC7m n\u1EC1n &amp; \u0110\u1ED3ng nhi\u1EC5m:</text>
      <text x="40" y="443" font-size="10.3" fill="var(--color-text-muted, #64748b)">\u2022 CBC (PLT, Hb), AST/ALT/GGT/Bili/Alb/INR, Creatinin/eGFR, Lipid</text>
      <text x="40" y="460" font-size="10.3" fill="var(--color-text-muted, #64748b)">\u2022 \u0110\u1ED3ng nhi\u1EC5m: HBsAg, anti-HBc, anti-HBs (b\u1EAFt bu\u1ED9c!), anti-HIV</text>
      <text x="40" y="477" font-size="10.3" fill="var(--color-text-muted, #64748b)">\u2022 Si\xEAu \xE2m b\u1EE5ng + AFP \u2022 Test thai (hCG) \u2022 Genotype (n\u1EBFu non-pan)</text>

      <!-- Step 4: Monitoring & SVR12 -->
      <rect x="488" y="274" width="448" height="224" rx="10" fill="rgba(16, 185, 129, 0.06)" stroke="#10b981" stroke-width="1.5" />
      <rect x="498" y="284" width="428" height="26" rx="6" fill="#059669" />
      <text x="712" y="301" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">B\u01AF\u1EDAC 4: THEO D\xD5I TRONG &amp; SAU DAA (SVR12)</text>
      <text x="504" y="330" font-size="10.8" font-weight="800" fill="#059669">\u2022 Tu\u1EA7n 4 trong li\u1EC7u tr\xECnh DAA:</text>
      <text x="514" y="348" font-size="10.3" fill="var(--color-text, #0f172a)">CBC (b\u1EAFt bu\u1ED9c n\u1EBFu d\xF9ng RBV / x\u01A1 gan m\u1EA5t b\xF9)</text>
      <text x="514" y="364" font-size="10.3" fill="var(--color-text, #0f172a)">AST/ALT (n\u1EBFu t\u0103ng tr\u01B0\u1EDBc \u0111\xF3) \u2022 Creatinin (n\u1EBFu nghi th\u1EADn/RBV)</text>
      <line x1="502" y1="376" x2="922" y2="376" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="395" font-size="10.8" font-weight="800" fill="#0284c7">\u2022 Tu\u1EA7n 12 sau ng\u1EEBng DAA (\u0110\xE1nh gi\xE1 kh\u1ECFi b\u1EC7nh):</text>
      <text x="514" y="413" font-size="10.5" font-weight="700" fill="var(--color-text, #0f172a)">HCV RNA (\u2212) ho\u1EB7c HCVcAg (\u2212) = \u0110\u1EA1t SVR12 (Ch\u1EEFa kh\u1ECFi)</text>
      <line x1="502" y1="426" x2="922" y2="426" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="445" font-size="10.8" font-weight="800" fill="#dc2626">\u2022 Theo d\xF5i d\xE0i h\u1EA1n sau SVR12:</text>
      <text x="514" y="463" font-size="10.3" fill="var(--color-text-muted, #64748b)">F0\u2013F2: Kh\xF4ng c\u1EA7n theo d\xF5i vi r\xFAt hay t\u1EA7m so\xE1t HCC</text>
      <text x="514" y="480" font-size="10.3" font-weight="700" fill="var(--color-text, #0f172a)">F3\u2013F4: Si\xEAu \xE2m + AFP / PIVKA-II m\u1ED7i 6 th\xE1ng SU\u1ED0T \u0110\u1EDCI</text>
    </svg>`,
      details: {
        firstLine: "Tr\xECnh t\u1EF1 4 b\u01B0\u1EDBc c\u1EADn l\xE2m s\xE0ng HCV (S\xE0ng l\u1ECDc \u2192 Kh\u1EB3ng \u0111\u1ECBnh \u2192 Tr\u01B0\u1EDBc DAA \u2192 SVR12):",
        dosing: [
          "**B\u01B0\u1EDBc 1 \u2014 S\xE0ng l\u1ECDc (Anti-HCV):** Test nhanh/ELISA. **Anti-HCV (\u2212)** = kh\xF4ng nhi\u1EC5m \u1EDF ng\u01B0\u1EDDi b\xECnh th\u01B0\u1EDDng. **Ngo\u1EA1i l\u1EC7 \xE2m t\xEDnh gi\u1EA3** (l\u1ECDc m\xE1u chu k\u1EF3, suy gi\u1EA3m MD n\u1EB7ng/HIV, ph\u01A1i nhi\u1EC5m c\u1EEDa s\u1ED5 **< 8\u201312 tu\u1EA7n**) \u2192 l\xE0m th\u1EB3ng **HCV RNA** ho\u1EB7c **HCVcAg**.",
          "**B\u01B0\u1EDBc 2 \u2014 Kh\u1EB3ng \u0111\u1ECBnh hi\u1EC7n nhi\u1EC5m (khi Anti-HCV +):** L\xE0m **HCV RNA** (RT-PCR \u0111\u1ECBnh l\u01B0\u1EE3ng/\u0111\u1ECBnh t\xEDnh) ho\u1EB7c **HCVcAg**. **\xC2m t\xEDnh** = \u0111\xE3 kh\u1ECFi t\u1EF1 nhi\xEAn/\u0111i\u1EC1u tr\u1ECB; **D\u01B0\u01A1ng t\xEDnh** = \u0111ang nhi\u1EC5m HCV (**> 6 th\xE1ng** = m\u1EA1n t\xEDnh).",
          "**B\u01B0\u1EDBc 3A \u2014 Ph\xE2n giai \u0111o\u1EA1n x\u01A1 h\xF3a tr\u01B0\u1EDBc DAA:** **APRI** (<0,5: F0\u2013F1; 0,5\u20131,0: F2\u2013F3; **>1,0: F4**); **FIB-4** (<1,45: F0\u2013F1; 1,45\u20133,25: F2\u2013F3; **>3,25: F4**, th\u1EADn tr\u1ECDng <35/>65 tu\u1ED5i); **FibroScan** (<7,1: F0\u2013F1; 7,1\u20139,4: F2; 9,5\u201312,4: F3; **\u226512,5 kPa: F4**). N\u1EBFu F4 \u2192 t\xEDnh **Child-Pugh**.",
          "**B\u01B0\u1EDBc 3B \u2014 B\u1ED9 x\xE9t nghi\u1EC7m n\u1EC1n tr\u01B0\u1EDBc DAA:** **CBC** (PLT, Hb), **sinh h\xF3a gan** (AST/ALT/GGT/Bili/Alb/INR), **Creatinin/eGFR**, \u0111\u01B0\u1EDDng/lipid; **\u0111\u1ED3ng nhi\u1EC5m** (**HBsAg, anti-HBc, anti-HBs, anti-HIV**); **Si\xEAu \xE2m + AFP**; **test th\u1EED thai (hCG)**. **Genotype** kh\xF4ng b\u1EAFt bu\u1ED9c n\u1EBFu d\xF9ng **pangenotypic** (SOF/VEL, G/P) ch\u01B0a t\u1EEBng \u0111i\u1EC1u tr\u1ECB.",
          "**B\u01B0\u1EDBc 4 \u2014 Theo d\xF5i trong & sau DAA:** **Tu\u1EA7n 4:** CBC (b\u1EAFt bu\u1ED9c n\u1EBFu d\xF9ng RBV/x\u01A1 gan m\u1EA5t b\xF9), AST/ALT, Creatinin. **Tu\u1EA7n 12 sau ng\u1EEBng thu\u1ED1c:** **HCV RNA** (ho\u1EB7c HCVcAg) \xE2m t\xEDnh = **SVR12 (kh\u1ECFi ho\xE0n to\xE0n)**. **Sau SVR12:** F0\u2013F2 ng\u1EEBng theo d\xF5i; **F3\u2013F4** b\u1EAFt bu\u1ED9c **Si\xEAu \xE2m + AFP/PIVKA-II m\u1ED7i 6 th\xE1ng su\u1ED1t \u0111\u1EDDi**."
        ],
        secondary: [
          "**B\u1EABy t\xE1i ho\u1EA1t HBV khi u\u1ED1ng DAA:** B\u1EAFt bu\u1ED9c l\xE0m \u0111\u1EE7 **HBsAg + anti-HBc + anti-HBs** tr\u01B0\u1EDBc \u0111i\u1EC1u tr\u1ECB DAA \u0111\u1EC3 d\u1EF1 ph\xF2ng b\xF9ng ph\xE1t vi\xEAm gan B.",
          "**X\u01A1 gan m\u1EA5t b\xF9 (Child-Pugh B/C):** **CH\u1ED0NG CH\u1EC8 \u0110\u1ECANH** nh\xF3m \u1EE9c ch\u1EBF protease **NS3/4A** (\u0111u\xF4i -previr nh\u01B0 Glecaprevir).",
          "**\u0110\u1EA1t SVR12 \u2260 h\u1EBFt nguy c\u01A1 HCC \u1EDF F3\u2013F4:** B\u1EC7nh nh\xE2n x\u01A1 h\xF3a ti\u1EBFn tri\u1EC3n (**F3**) ho\u1EB7c x\u01A1 gan (**F4**) v\u1EABn ph\u1EA3i t\u1EA7m so\xE1t HCC (**Si\xEAu \xE2m + AFP m\u1ED7i 6 th\xE1ng**) su\u1ED1t \u0111\u1EDDi."
        ]
      },
      tags: ["HCV", "Vi\xEAm gan C", "Anti-HCV", "HCV RNA", "HCVcAg", "DAA", "SVR12", "APRI", "FIB-4", "FibroScan"],
      synonyms: [
        "viem gan c",
        "hcv",
        "can lam sang hcv",
        "anti hcv",
        "hcv rna",
        "hcvcag",
        "svr12",
        "daa",
        "apri",
        "fib4",
        "fibroscan",
        "sofosbuvir",
        "velpatasvir"
      ],
      actionUrl: "#/clinical-handbook/truyen-nhiem/viem-gan-c/hcv-01-tieu-chuan-chan-doan-va-cam-bay",
      actionText: "\u0110\u1ECDc b\xE0i \u0111\u1EA7y \u0111\u1EE7"
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 1: PHÁC ĐỒ NHANH (10 PHÁC ĐỒ CẤP CỨU CỐT LÕI)
    // ══════════════════════════════════════════════════════════
    {
      id: "anaphylaxis-protocol-byt",
      title: "Ph\xE1c \u0111\u1ED3 C\u1EA5p c\u1EE9u Ph\u1EA3n v\u1EC7 (Th\xF4ng t\u01B0 51/2017/TT-BYT)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "EMERGENCY \u2022 BYT",
      badgeClass: "badge-danger",
      icon: "fa-triangle-exclamation",
      summary: "X\u1EED tr\xED kh\u1EA9n c\u1EA5p ph\u1EA3n v\u1EC7 t\u1EEB \u0111\u1ED9 II tr\u1EDF l\xEAn. Adrenaline 1mg/1ml (1:1000) ti\xEAm b\u1EAFp ngay l\u1EADp t\u1EE9c l\xE0 thu\u1ED1c thi\u1EBFt y\u1EBFu s\u1ED1ng c\xF2n h\xE0ng \u0111\u1EA7u.",
      details: {
        firstLine: "Adrenaline 1mg/1ml (1:1000) Ti\xEAm b\u1EAFp ngay l\u1EADp t\u1EE9c (M\u1EB7t tr\u01B0\u1EDBc ngo\xE0i gi\u1EEFa \u0111\xF9i):",
        dosing: [
          "Ng\u01B0\u1EDDi l\u1EDBn: 1/2 \u2013 1 \u1ED1ng (0.5 \u2013 1 ml) IM. Nh\u1EAFc l\u1EA1i m\u1ED7i 3 \u2013 5 ph\xFAt n\u1EBFu ch\u01B0a \u0111\xE1p \u1EE9ng.",
          "Tr\u1EBB em: 0.01 mg/kg (t\u1ED1i \u0111a 0.3 \u2013 0.5 ml/l\u1EA7n). Quy \u0111\u1ED5i: < 10kg: 1/5 \u2013 1/4 \u1ED1ng; 10\u201320kg: 1/3 \u1ED1ng; 20\u201330kg: 1/2 \u1ED1ng; > 30kg: 1/2 \u2013 1 \u1ED1ng.",
          "T\u01B0 th\u1EBF: N\u1EB1m \u0111\u1EA7u b\u1EB1ng, k\xEA cao ch\xE2n. N\u1EBFu kh\xF3 th\u1EDF: ng\u1ED3i d\u1EADy; N\u1EBFu n\xF4n: n\u1EB1m nghi\xEAng an to\xE0n. Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng ng\u1ED3i d\u1EADy \u0111\u1ED9t ng\u1ED9t!"
        ],
        secondary: [
          "Th\u1EDF Oxy mask 6 \u2013 10 L/ph\xFAt; Thi\u1EBFt l\u1EADp ngay 2 \u0111\u01B0\u1EDDng truy\u1EC1n t\u0129nh m\u1EA1ch kim l\u1EDBn (16\u201318G).",
          "X\u1EA3 d\u1ECBch NaCl 0.9% nhanh: Ng\u01B0\u1EDDi l\u1EDBn 1 \u2013 2 l\xEDt; Tr\u1EBB em 10 \u2013 20 ml/kg truy\u1EC1n trong 10 \u2013 20 ph\xFAt.",
          "Thu\u1ED1c ph\u1ED1i h\u1EE3p sau h\u1ED3i s\u1EE9c: Diphenhydramine 10\u201325mg IV/IM + Methylprednisolone 1\u20132mg/kg (ho\u1EB7c Hydrocortisone 100\u2013200mg) IV."
        ]
      },
      tags: ["Ph\u1EA3n v\u1EC7", "S\u1ED1c", "Adrenaline", "BYT", "Th\xF4ng t\u01B0 51", "C\u1EA5p c\u1EE9u", "D\u1ECB \u1EE9ng"],
      synonyms: ["soc phan ve", "anaphylaxis", "tt51", "epinephrine", "di ung thuoc"],
      actionUrl: "#/calculators/ql-bu-dich-studio",
      actionText: "Ph\xE1c \u0111\u1ED3 b\xF9 d\u1ECBch",
      calcType: "weight-bolus",
      calcConfig: {
        mode: "anaphylaxis",
        title: "T\xEDnh nhanh li\u1EC1u Adrenaline IM & D\u1ECBch truy\u1EC1n ph\u1EA3n v\u1EC7"
      },
      timerPresets: [
        { label: "3 ph\xFAt (Adrenaline)", seconds: 180, eventLabel: "Nh\u1EAFc l\u1EA1i Adrenaline IM (3 ph\xFAt)" },
        { label: "5 ph\xFAt (Adrenaline)", seconds: 300, eventLabel: "Nh\u1EAFc l\u1EA1i Adrenaline IM (5 ph\xFAt)" }
      ]
    },
    {
      id: "stemi-reperfusion-protocol",
      title: "STEMI \u2014 T\xE1i T\u01B0\u1EDBi M\xE1u M\u1EA1ch V\xE0nh C\u1EA5p C\u1EE9u (Time is Muscle)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "TIME IS MUSCLE",
      badgeClass: "badge-danger",
      icon: "fa-bolt",
      summary: "Nh\u1ED3i m\xE1u c\u01A1 tim c\xF3 ST ch\xEAnh l\xEAn. C\u1EEDa s\u1ED5 t\xE1i t\u01B0\u1EDBi m\xE1u t\u1ED1i kh\u1EA9n: PCI th\xEC \u0111\u1EA7u Door-to-Balloon < 90 ph\xFAt ho\u1EB7c Ti\xEAu s\u1EE3i huy\u1EBFt < 30 ph\xFAt.",
      details: {
        firstLine: "Ph\xE1c \u0111\u1ED3 n\u1EA1p thu\u1ED1c c\u1EA5p c\u1EE9u tr\u01B0\u1EDBc can thi\u1EC7p (Door-to-ECG < 10 ph\xFAt):",
        dosing: [
          "Aspirin: 162 \u2013 325 mg nhai ngay l\u1EADp t\u1EE9c (lo\u1EA1i kh\xF4ng bao tan trong ru\u1ED9t).",
          "Kh\xE1ng P2Y12 c\u01B0\u1EDDng l\u1EF1c: Ticagrelor 180 mg n\u1EA1p HO\u1EB6C Prasugrel 60 mg n\u1EA1p (khi r\xF5 gi\u1EA3i ph\u1EABu PCI) HO\u1EB6C Clopidogrel 600 mg n\u1EA1p.",
          "Ch\u1ED1ng \u0111\xF4ng tr\u01B0\u1EDBc PCI: Heparin UFH 70 \u2013 100 UI/kg IV bolus (duy tr\xEC ACT 250\u2013300s)."
        ],
        secondary: [
          "Chi\u1EBFn l\u01B0\u1EE3c Ti\xEAu s\u1EE3i huy\u1EBFt (n\u1EBFu d\u1EF1 ki\u1EBFn chuy\u1EC3n PCI > 120 ph\xFAt): Tenecteplase (TNK-tPA) li\u1EC1u theo c\xE2n n\u1EB7ng (30\u201350mg) bolus 5\u201310s k\xE8m Enoxaparin 30mg IV + 1mg/kg SC v\xE0 Clopidogrel 300mg (n\u1EBFu \u2264 75 tu\u1ED5i).",
          "M\u1EAFc monitor theo d\xF5i nh\u1ECBp li\xEAn t\u1EE5c v\xE0 d\xE1n s\u1EB5n b\u1EA3n c\u1EF1c s\u1ED1c \u0111i\u1EC7n ph\xF2ng rung th\u1EA5t/nhanh th\u1EA5t v\xF4 m\u1EA1ch.",
          "Tr\xE1nh tuy\u1EC7t \u0111\u1ED1i Nitrat v\xE0 Morphin n\u1EBFu nghi ng\u1EDD nh\u1ED3i m\xE1u th\u1EA5t ph\u1EA3i (ST ch\xEAnh l\xEAn DII, DIII, aVF, V4R) ho\u1EB7c t\u1EE5t huy\u1EBFt \xE1p."
        ]
      },
      tags: ["STEMI", "T\xE1i t\u01B0\u1EDBi m\xE1u", "PCI", "Ti\xEAu s\u1EE3i huy\u1EBFt", "Door-to-Balloon", "Aspirin", "Ticagrelor"],
      synonyms: ["nmct", "nhoi mau co tim", "st chenh len", "acs", "vanh cap"],
      actionUrl: "#/calculators/timi-risk",
      actionText: "Thang \u0111i\u1EC3m TIMI"
    },
    {
      id: "nstemi-protocol",
      title: "NSTEMI & \u0110au Th\u1EAFt Ng\u1EF1c Kh\xF4ng \u1ED4n \u0110\u1ECBnh (ESC/AHA)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "ACUTE CARDIAC",
      badgeClass: "badge-warning",
      icon: "fa-heart-pulse",
      summary: "H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p kh\xF4ng ST ch\xEAnh l\xEAn. Kh\u1EDFi \u0111\u1ED9ng s\u1EDBm ch\u1ED1ng \u0111\xF4ng, kh\xE1ng k\u1EBFt t\u1EADp ti\u1EC3u c\u1EA7u k\xE9p (DAPT) v\xE0 ph\xE2n t\u1EA7ng nguy c\u01A1 TIMI / GRACE.",
      details: {
        firstLine: "Li\u1EC1u n\u1EA1p kh\xE1ng k\u1EBFt t\u1EADp ti\u1EC3u c\u1EA7u k\xE9p (DAPT) & Ch\u1ED1ng \u0111\xF4ng ngay t\u1EA1i ph\xF2ng c\u1EA5p c\u1EE9u:",
        dosing: [
          "Aspirin: 162 \u2013 325 mg nhai nu\u1ED1t ngay, duy tr\xEC 81 \u2013 100 mg/ng\xE0y.",
          "Kh\xE1ng P2Y12: Ticagrelor 180 mg n\u1EA1p (90mg x 2/ng\xE0y) HO\u1EB6C Clopidogrel 300 \u2013 600 mg n\u1EA1p (75mg/ng\xE0y).",
          "Ch\u1ED1ng \u0111\xF4ng n\u1EC1n: Enoxaparin 1 mg/kg SC m\u1ED7i 12h HO\u1EB6C Heparin UFH bolus 60 UI/kg (max 4000 UI) r\u1ED3i truy\u1EC1n 12 UI/kg/h (\u0111\xEDch aPTT 50\u201370s)."
        ],
        secondary: [
          "Gi\u1EA3m \u0111au/Gi\xE3n m\u1EA1ch: Nitroglycerin 0.4mg ng\u1EADm d\u01B0\u1EDBi l\u01B0\u1EE1i m\u1ED7i 5 ph\xFAt (t\u1ED1i \u0111a 3 l\u1EA7n) n\u1EBFu HATT > 90 mmHg v\xE0 kh\xF4ng d\xF9ng \u1EE9c ch\u1EBF PDE-5 trong 24\u201348h.",
          "Ch\u1EB9n Beta \u0111\u01B0\u1EDDng u\u1ED1ng trong 24h \u0111\u1EA7u n\u1EBFu kh\xF4ng suy tim c\u1EA5p, nh\u1ECBp ch\u1EADm < 60, t\u1EE5t HA ho\u1EB7c co th\u1EAFt ph\u1EBF qu\u1EA3n.",
          "Statin c\u01B0\u1EDDng \u0111\u1ED9 cao: Atorvastatin 80 mg ho\u1EB7c Rosuvastatin 40 mg u\u1ED1ng s\u1EDBm."
        ]
      },
      tags: ["NSTEMI", "V\xE0nh c\u1EA5p", "DAPT", "Aspirin", "Ticagrelor", "Enoxaparin", "Tim m\u1EA1ch"],
      synonyms: ["dau that nguc", "khong st chenh", "acs", "nmct", "hc vanh cap"],
      actionUrl: "#/calculators/timi-risk",
      actionText: "T\xEDnh \u0111i\u1EC3m TIMI"
    },
    {
      id: "sepsis-hour1-bundle",
      title: "S\u1ED1c Nhi\u1EC5m Khu\u1EA9n \u2014 G\xF3i 1 Gi\u1EDD (Surviving Sepsis 2021)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "HOUR-1 BUNDLE",
      badgeClass: "badge-danger",
      icon: "fa-bacteria",
      summary: "5 h\xE0nh \u0111\u1ED9ng b\u1EAFt bu\u1ED9c trong gi\u1EDD \u0111\u1EA7u ti\xEAn khi nghi ng\u1EDD Sepsis / S\u1ED1c nhi\u1EC5m khu\u1EA9n \u0111\u1EC3 gi\u1EA3m t\u1ED1i \u0111a t\u1EF7 l\u1EC7 t\u1EED vong.",
      details: {
        firstLine: "Ho\xE0n t\u1EA5t 5 tr\u1EE5 c\u1ED9t Hour-1 Bundle ngay khi nh\u1EADn di\u1EC7n (Time Zero):",
        dosing: [
          "1. \u0110\u1ECBnh l\u01B0\u1EE3ng Lactate m\xE1u: L\xE0m l\u1EA1i sau 2\u20134 gi\u1EDD n\u1EBFu Lactate ban \u0111\u1EA7u > 2 mmol/L.",
          "2. C\u1EA5y m\xE1u (\xEDt nh\u1EA5t 2 chai \xE1i kh\xED + k\u1EF5 kh\xED) TR\u01AF\u1EDAC khi d\xF9ng kh\xE1ng sinh (kh\xF4ng tr\xEC ho\xE3n KS > 45 ph\xFAt).",
          "3. Kh\xE1ng sinh ph\u1ED5 r\u1ED9ng \u0111\u01B0\u1EDDng t\u0129nh m\u1EA1ch ngay trong v\xF2ng 1 gi\u1EDD (n\u1EBFu c\xF3 s\u1ED1c) ho\u1EB7c 3 gi\u1EDD (n\u1EBFu nghi ng\u1EDD kh\xF4ng s\u1ED1c).",
          "4. B\xF9 d\u1ECBch tinh th\u1EC3 c\xE2n b\u1EB1ng (Ringer Lactate / NaCl 0.9%) nhanh 30 mL/kg n\u1EBFu t\u1EE5t HA ho\u1EB7c Lactate \u2265 4 mmol/L.",
          "5. V\u1EADn m\u1EA1ch (Noradrenaline \u0111\u1EA7u tay) n\u1EBFu HA trung b\xECnh MAP < 65 mmHg trong ho\u1EB7c sau khi b\xF9 d\u1ECBch."
        ],
        secondary: [
          "\u0110\xEDch h\u1ED3i s\u1EE9c: MAP \u2265 65 mmHg, n\u01B0\u1EDBc ti\u1EC3u \u2265 0.5 mL/kg/gi\u1EDD, th\u1EDDi gian \u0111\u1ED5 \u0111\u1EA7y mao m\u1EA1ch (CRT) < 3 gi\xE2y, Lactate gi\u1EA3m d\u1EA7n.",
          "S\u1ED1c tr\u01A1 v\u1EDBi Noradrenaline (\u2265 0.25\u20130.5 mcg/kg/p): Ph\u1ED1i h\u1EE3p th\xEAm Vasopressin (0.03 UI/ph\xFAt) v\xE0 Hydrocortisone 200 mg/ng\xE0y."
        ]
      },
      tags: ["Sepsis", "S\u1ED1c nhi\u1EC5m khu\u1EA9n", "Hour-1 Bundle", "Lactate", "Noradrenaline", "Kh\xE1ng sinh"],
      synonyms: ["nhiem khuan huyet", "nhiem trung huyet", "ssc 2021", "map 65"],
      calcType: "weight-bolus",
      calcConfig: {
        mode: "sepsis",
        mlPerKg: 30,
        title: "T\xEDnh nhanh l\u01B0\u1EE3ng d\u1ECBch h\u1ED3i s\u1EE9c 30 mL/kg (SSC 2021)"
      }
    },
    {
      id: "acute-ischemic-stroke",
      title: "\u0110\u1ED9t Qu\u1EF5 Thi\u1EBFu M\xE1u N\xE3o C\u1EA5p (rTPA & Ng\u01B0\u1EE1ng HA \u2014 AHA/ASA)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "STROKE \u2022 BRAIN",
      badgeClass: "badge-danger",
      icon: "fa-brain",
      summary: "C\u1EEDa s\u1ED5 v\xE0ng Ti\xEAu s\u1EE3i huy\u1EBFt (rTPA \u2264 4.5 gi\u1EDD) v\xE0 L\u1EA5y huy\u1EBFt kh\u1ED1i c\u01A1 h\u1ECDc (\u2264 6\u201324 gi\u1EDD). Ki\u1EC3m so\xE1t ch\u1EB7t ng\u01B0\u1EE1ng huy\u1EBFt \xE1p v\xE0 \u0111\u01B0\u1EDDng huy\u1EBFt.",
      details: {
        firstLine: "Quy tr\xECnh t\u1ED1i kh\u1EA9n (Door-to-CT < 20 ph\xFAt, Door-to-Needle < 60 ph\xFAt):",
        dosing: [
          "Lo\u1EA1i tr\u1EEB xu\u1EA5t huy\u1EBFt n\xE3o tr\xEAn CT kh\xF4ng c\u1EA3n quang & ki\u1EC3m tra \u0111\u01B0\u1EDDng huy\u1EBFt mao m\u1EA1ch ngay (lo\u1EA1i tr\u1EEB h\u1EA1 \u0111\u01B0\u1EDDng huy\u1EBFt gi\u1EA3 \u0111\u1ED9t qu\u1EF5).",
          "Alteplase (rTPA) 0.9 mg/kg (t\u1ED1i \u0111a 90 mg): Ti\xEAm IV bolus 10% t\u1ED5ng li\u1EC1u trong 1 ph\xFAt, truy\u1EC1n IV 90% c\xF2n l\u1EA1i trong 60 ph\xFAt.",
          "Ng\u01B0\u1EE1ng HA B\u1EAET BU\u1ED8C n\u1EBFu d\xF9ng rTPA: H\u1EA1 HA xu\u1ED1ng < 185/110 mmHg tr\u01B0\u1EDBc ti\xEAu s\u1EE3i huy\u1EBFt v\xE0 duy tr\xEC < 180/105 mmHg trong 24 gi\u1EDD sau."
        ],
        secondary: [
          "N\u1EBFu KH\xD4NG ti\xEAu s\u1EE3i huy\u1EBFt: Ch\u1EC9 h\u1EA1 HA khi \u2265 220/120 mmHg (gi\u1EA3m kh\xF4ng qu\xE1 15% trong 24h \u0111\u1EA7u) \u0111\u1EC3 b\u1EA3o v\u1EC7 v\xF9ng tranh t\u1ED1i tranh s\xE1ng.",
          "Thu\u1ED1c h\u1EA1 HA \u01B0u ti\xEAn: Nicardipine IV (5 mg/h ch\u1EC9nh m\u1ED7i 5\u201315p, max 15 mg/h) ho\u1EB7c Labetalol IV 10\u201320 mg.",
          "Kh\xF4ng d\xF9ng Aspirin/Ch\u1ED1ng \u0111\xF4ng trong v\xF2ng 24 gi\u1EDD sau ti\xEAu s\u1EE3i huy\u1EBFt cho \u0111\u1EBFn khi ch\u1EE5p CT ki\u1EC3m tra l\u1EA1i kh\xF4ng c\xF3 chuy\u1EC3n d\u1EA1ng xu\u1EA5t huy\u1EBFt."
        ]
      },
      tags: ["\u0110\u1ED9t qu\u1EF5", "Stroke", "rTPA", "Alteplase", "Ti\xEAu s\u1EE3i huy\u1EBFt", "Th\u1EA7n kinh", "NIHSS"],
      synonyms: ["tai bien", "nhoi mau nao", "dot quy", "tbmmn", "thrombolysis"],
      calcType: "rtpa"
    },
    {
      id: "hyperkalemia-emergency",
      title: "C\u1EA5p C\u1EE9u T\u0103ng Kali M\xE1u Nguy K\u1ECBch (K\u207A \u2265 6.0 / Bi\u1EBFn \u0111\u1ED5i ECG)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "ELECTROLYTE \u2022 STAT",
      badgeClass: "badge-danger",
      icon: "fa-wave-square",
      summary: "Ph\xE1c \u0111\u1ED3 3 b\u01B0\u1EDBc C-I-K b\u1EA3o v\u1EC7 m\xE0ng t\u1EBF b\xE0o c\u01A1 tim ngay l\u1EADp t\u1EE9c, \u0111\u1EA9y K\u207A v\xE0o n\u1ED9i b\xE0o v\xE0 th\u1EA3i K\u207A ra kh\u1ECFi c\u01A1 th\u1EC3.",
      details: {
        firstLine: "Th\u1EE9 t\u1EF1 h\xE0nh \u0111\u1ED9ng kh\u1EA9n c\u1EA5p khi K\u207A \u2265 6.5 mmol/L ho\u1EB7c c\xF3 s\xF3ng T cao nh\u1ECDn / QRS gi\xE3n r\u1ED9ng:",
        dosing: [
          "B\u01B0\u1EDBc 1 \u2014 \u1ED4n \u0111\u1ECBnh m\xE0ng t\u1EBF b\xE0o tim (t\xE1c d\u1EE5ng 1\u20133 ph\xFAt): Calci Gluconate 10% 10 mL (1g) ti\xEAm IV ch\u1EADm 2\u20135 ph\xFAt (nh\u1EAFc l\u1EA1i sau 5\u201310p n\u1EBFu ECG ch\u01B0a c\u1EA3i thi\u1EC7n).",
          "B\u01B0\u1EDBc 2 \u2014 \u0110\u1EA9y K\u207A v\xE0o n\u1ED9i b\xE0o (t\xE1c d\u1EE5ng 15\u201330 ph\xFAt): Insulin th\u01B0\u1EDDng 10 UI IV + Glucose 50% 50 mL (25g) IV (ho\u1EB7c Glucose 20% 125 mL); k\u1EBFt h\u1EE3p Salbutamol kh\xED dung 10\u201320 mg.",
          "B\u01B0\u1EDBc 3 \u2014 Th\u1EA3i K\u207A kh\u1ECFi c\u01A1 th\u1EC3: Furosemide 40\u201380 mg IV (n\u1EBFu c\xF2n n\u01B0\u1EDBc ti\u1EC3u), Natri Polystyrene Sulfonate / Patiromer, ho\u1EB7c L\u1ECDc m\xE1u c\u1EA5p c\u1EE9u (ch\u1EC9 \u0111\u1ECBnh tuy\u1EC7t \u0111\u1ED1i n\u1EBFu suy th\u1EADn v\xF4 ni\u1EC7u / K\u207A tr\u01A1)."
        ],
        secondary: [
          "Lu\xF4n ki\u1EC3m tra \u0111\u01B0\u1EDDng huy\u1EBFt mao m\u1EA1ch m\u1ED7i gi\u1EDD trong 4\u20136 gi\u1EDD sau ti\xEAm Insulin \u0111\u1EC3 tr\xE1nh h\u1EA1 \u0111\u01B0\u1EDDng huy\u1EBFt mu\u1ED9n (\u0111\u1EB7c bi\u1EC7t \u1EDF b\u1EC7nh nh\xE2n suy th\u1EADn).",
          "Natri Bicarbonate 8.4% (50 mEq IV) ch\u1EC9 c\xF3 hi\u1EC7u qu\u1EA3 h\u1ED7 tr\u1EE3 khi b\u1EC7nh nh\xE2n c\xF3 toan chuy\u1EC3n h\xF3a \u0111i k\xE8m."
        ]
      },
      tags: ["T\u0103ng Kali", "Hyperkalemia", "Calci Gluconate", "Insulin", "ECG", "C\u1EA5p c\u1EE9u", "\u0110i\u1EC7n gi\u1EA3i"],
      synonyms: ["tang kali", "kali mau cao", "k+", "t cao nhon", "qrs gian rong"]
    },
    {
      id: "hypertensive-emergency",
      title: "T\u0103ng Huy\u1EBFt \xC1p C\u1EA5p C\u1EE9u (Hypertensive Emergency \u2014 ESC/AHA)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "CARDIO \u2022 IV",
      badgeClass: "badge-warning",
      icon: "fa-gauge-high",
      summary: "HA \u2265 180/120 mmHg K\xC8M t\u1ED5n th\u01B0\u01A1ng c\u01A1 quan \u0111\xEDch c\u1EA5p (n\xE3o, tim, ph\u1ED5i, th\u1EADn, b\xF3c t\xE1ch \u0110MC). H\u1EA1 HA c\xF3 ki\u1EC3m so\xE1t b\u1EB1ng thu\u1ED1c \u0111\u01B0\u1EDDng t\u0129nh m\u1EA1ch.",
      details: {
        firstLine: "Nguy\xEAn t\u1EAFc h\u1EA1 HA an to\xE0n (Tr\xE1nh t\u1EE5t HA \u0111\u1ED9t ng\u1ED9t g\xE2y thi\u1EBFu m\xE1u n\xE3o/th\u1EADn):",
        dosing: [
          "\u0110a s\u1ED1 tr\u01B0\u1EDDng h\u1EE3p chung: Gi\u1EA3m KH\xD4NG QU\xC1 25% MAP trong gi\u1EDD \u0111\u1EA7u \u2192 \u0111\u01B0a v\u1EC1 ~160/100 mmHg trong 2\u20136 gi\u1EDD ti\u1EBFp theo.",
          "B\xF3c t\xE1ch \u0111\u1ED9ng m\u1EA1ch ch\u1EE7 c\u1EA5p: H\u1EA1 HATT nhanh xu\u1ED1ng < 120 mmHg v\xE0 nh\u1ECBp tim < 60 l\u1EA7n/ph\xFAt trong 20 ph\xFAt (Ch\u1EB9n beta IV tr\u01B0\u1EDBc, sau \u0111\xF3 Nicardipine).",
          "Ph\xF9 ph\u1ED5i c\u1EA5p do THA / H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p: H\u1EA1 HATT ngay xu\u1ED1ng < 140 mmHg (Nitroglycerin IV + Furosemide IV)."
        ],
        secondary: [
          "Ti\u1EC1n s\u1EA3n gi\u1EADt n\u1EB7ng / S\u1EA3n gi\u1EADt: H\u1EA1 HATT < 160 mmHg v\xE0 HATTr < 105 mmHg (Labetalol IV ho\u1EB7c Nicardipine IV + Magnesium Sulfate ng\u1EEBa co gi\u1EADt).",
          "Tuy\u1EC7t \u0111\u1ED1i KH\xD4NG d\xF9ng Nifedipine nh\u1ECF gi\u1ECDt d\u01B0\u1EDBi l\u01B0\u1EE1i v\xEC g\xE2y t\u1EE5t HA kh\xF4ng ki\u1EC3m so\xE1t d\u1EABn \u0111\u1EBFn nh\u1ED3i m\xE1u n\xE3o/c\u01A1 tim."
        ]
      },
      tags: ["T\u0103ng huy\u1EBFt \xE1p", "C\u1EA5p c\u1EE9u", "Nicardipine", "Labetalol", "B\xF3c t\xE1ch \u0110MC", "Ph\xF9 ph\u1ED5i c\u1EA5p"],
      synonyms: ["tha cap cuu", "huyet ap cao", "con tang huyet ap", "htn emergency"]
    },
    {
      id: "dka-hhs-protocol",
      title: "Nhi\u1EC5m Toan Ceton \u0110\xE1i Th\xE1o \u0110\u01B0\u1EDDng (DKA \u2014 ADA 2024)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "ENDOCRINE \u2022 ICU",
      badgeClass: "badge-warning",
      icon: "fa-droplet",
      summary: "Tam ch\u1EE9ng: T\u0103ng \u0111\u01B0\u1EDDng huy\u1EBFt (> 11.1 mmol/L), Nhi\u1EC5m toan chuy\u1EC3n h\xF3a (pH < 7.3, HCO\u2083\u207B < 18), Ceton m\xE1u/ni\u1EC7u d\u01B0\u01A1ng t\xEDnh. H\u1ED3i s\u1EE9c d\u1ECBch v\xE0 Kali tr\u01B0\u1EDBc Insulin.",
      details: {
        firstLine: "Tr\xECnh t\u1EF1 3 tr\u1EE5 c\u1ED9t s\u1ED1ng c\xF2n (D\u1ECBch \u2192 Kali \u2192 Insulin):",
        dosing: [
          "1. B\xF9 d\u1ECBch \u0111\u1EA7u ti\xEAn: NaCl 0.9% 15\u201320 mL/kg/gi\u1EDD (1\u20131.5 L) trong gi\u1EDD \u0111\u1EA7u. Sau \u0111\xF3 chuy\u1EC3n NaCl 0.45% ho\u1EB7c 0.9% (250\u2013500 mL/h) t\xF9y Na\u207A hi\u1EC7u ch\u1EC9nh.",
          "2. Ki\u1EC3m tra Kali TR\u01AF\u1EDAC khi truy\u1EC1n Insulin: N\u1EBFu K\u207A < 3.3 mmol/L \u2192 TR\xCC HO\xC3N Insulin, b\xF9 KCl 20\u201340 mEq/h tr\u01B0\u1EDBc! N\u1EBFu K\u207A 3.3\u20135.2 \u2192 b\xF9 20\u201330 mEq KCl trong m\u1ED7i l\xEDt d\u1ECBch.",
          "3. Insulin th\u01B0\u1EDDng IV (ch\u1EC9 kh\u1EDFi \u0111\u1ED9ng khi K\u207A \u2265 3.3): Truy\u1EC1n li\xEAn t\u1EE5c 0.1 UI/kg/gi\u1EDD (ho\u1EB7c bolus 0.1 UI/kg r\u1ED3i 0.1 UI/kg/h). Khi Glucose \u2264 11.1 mmol/L: th\xEAm Glucose 5% v\xE0 gi\u1EA3m Insulin c\xF2n 0.02\u20130.05 UI/kg/h."
        ],
        secondary: [
          "Ti\xEAu chu\u1EA9n tho\xE1t DKA: \u0110\u01B0\u1EDDng huy\u1EBFt < 11.1 mmol/L V\xC0 \xEDt nh\u1EA5t 2 ti\xEAu ch\xED: HCO\u2083\u207B \u2265 15 mEq/L, pH t\u0129nh m\u1EA1ch > 7.3, Anion Gap \u2264 12 mEq/L.",
          "Chuy\u1EC3n Insulin ti\xEAm d\u01B0\u1EDBi da (SC) ph\u1EA3i g\u1ED1i \u0111\u1EA7u 1\u20132 gi\u1EDD TR\u01AF\u1EDAC khi ng\u1EEBng b\u01A1m ti\xEAm \u0111i\u1EC7n Insulin IV \u0111\u1EC3 tr\xE1nh t\xE1i ph\xE1t toan ceton."
        ]
      },
      tags: ["DKA", "Toan ceton", "\u0110\xE1i th\xE1o \u0111\u01B0\u1EDDng", "Insulin", "Kali", "N\u1ED9i ti\u1EBFt", "C\u1EA5p c\u1EE9u"],
      synonyms: ["nhiem toan ceton", "hon me dt\u0111", "dai thao duong", "hhs", "ceton"],
      calcType: "insulin"
    },
    {
      id: "acute-severe-asthma",
      title: "C\u01A1n Hen Ph\u1EBF Qu\u1EA3n N\u1EB7ng & Nguy K\u1ECBch (GINA 2024)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "RESPIRATORY \u2022 ER",
      badgeClass: "badge-warning",
      icon: "fa-lungs",
      summary: "X\u1EED tr\xED c\u1EAFt c\u01A1n co th\u1EAFt ph\u1EBF qu\u1EA3n c\u1EA5p: Oxy \u0111\xEDch 93\u201395%, SABA + SAMA kh\xED dung li\xEAn t\u1EE5c, Corticoid to\xE0n th\xE2n s\u1EDBm v\xE0 Magnesium Sulfate IV.",
      details: {
        firstLine: "H\u1ED3i s\u1EE9c h\xF4 h\u1EA5p gi\u1EDD \u0111\u1EA7u ti\xEAn t\u1EA1i ph\xF2ng c\u1EA5p c\u1EE9u:",
        dosing: [
          "Oxy li\u1EC7u ph\xE1p: Gi\u1EEF SpO2 \u0111\xEDch 93\u201395% (Tr\u1EBB em 94\u201398%).",
          "Kh\xED dung gi\xE3n ph\u1EBF qu\u1EA3n: Salbutamol 5 mg + Ipratropium bromide 0.5 mg kh\xED dung m\u1ED7i 20 ph\xFAt \xD7 3 l\u1EA7n trong gi\u1EDD \u0111\u1EA7u.",
          "Corticoid to\xE0n th\xE2n trong v\xF2ng 1 gi\u1EDD: Prednisolone 40\u201350 mg u\u1ED1ng HO\u1EB6C Methylprednisolone 40\u201380 mg IV / Hydrocortisone 100\u2013200 mg IV."
        ],
        secondary: [
          "C\u01A1n n\u1EB7ng kh\xF4ng \u0111\xE1p \u1EE9ng sau 1 gi\u1EDD: Magnesium Sulfate 2g pha 50\u2013100 mL NaCl 0.9% truy\u1EC1n IV trong 20 ph\xFAt.",
          "D\u1EA5u hi\u1EC7u nguy k\u1ECBch c\u1EA7n chu\u1EA9n b\u1ECB \u0111\u1EB7t n\u1ED9i kh\xED qu\u1EA3n: Ph\u1ED5i c\xE2m (silent chest), l\u01A1 m\u01A1/ki\u1EC7t s\u1EE9c, PaCO\u2082 b\xECnh th\u01B0\u1EDDng ho\u1EB7c t\u0103ng (\u2265 45 mmHg), toan h\xF4 h\u1EA5p."
        ]
      },
      tags: ["Hen ph\u1EBF qu\u1EA3n", "Asthma", "Salbutamol", "Ipratropium", "Magnesium", "H\xF4 h\u1EA5p", "C\u1EA5p c\u1EE9u"],
      synonyms: ["con hen cap", "co that phe quan", "kho tho", "gina", "saba"]
    },
    {
      id: "acls-cardiac-arrest",
      title: "Ng\u1EEBng Tu\u1EA7n Ho\xE0n (ACLS \u2014 CPR Ch\u1EA5t L\u01B0\u1EE3ng Cao & S\u1ED1c \u0110i\u1EC7n)",
      category: "Ph\xE1c \u0111\u1ED3 nhanh",
      badge: "CODE BLUE \u2022 ACLS",
      badgeClass: "badge-danger",
      icon: "fa-heart-circle-bolt",
      summary: "\xC9p tim ngo\xE0i l\u1ED3ng ng\u1EF1c ngay l\u1EADp t\u1EE9c (100\u2013120 l\u1EA7n/ph\xFAt, s\xE2u 5\u20136 cm), ph\xE2n t\xE1ch nh\u1ECBp c\xF3 th\u1EC3 s\u1ED1c \u0111i\u1EC7n (VF/pVT) v\xE0 kh\xF4ng s\u1ED1c \u0111i\u1EC7n (Asystole/PEA).",
      details: {
        firstLine: "Chu k\u1EF3 h\u1ED3i sinh tim ph\u1ED5i chu\u1EA9n m\u1ED7i 2 ph\xFAt (\u0110\u1ED5i ng\u01B0\u1EDDi \xE9p tim m\u1ED7i 2 ph\xFAt):",
        dosing: [
          "CPR ch\u1EA5t l\u01B0\u1EE3ng cao: T\u1EA7n s\u1ED1 100\u2013120 l\u1EA7n/p, \u0111\u1ED9 s\xE2u 5\u20136 cm, \u0111\u1EC3 ng\u1EF1c n\u1EDF ho\xE0n to\xE0n, t\u1EF7 l\u1EC7 30:2 (ho\u1EB7c \xE9p li\xEAn t\u1EE5c + b\xF3p b\xF3ng 10 l\u1EA7n/p n\u1EBFu \u0111\xE3 \u0111\u1EB7t NKQ).",
          "Nh\u1ECBp S\u1ED0C \u0110I\u1EC6N \u0110\u01AF\u1EE2C (Rung th\u1EA5t VF / Nhanh th\u1EA5t v\xF4 m\u1EA1ch pVT): S\u1ED1c \u0111i\u1EC7n ngay 200J (hai pha) \u2192 \xE9p tim 2 ph\xFAt \u2192 Adrenaline 1 mg IV m\u1ED7i 3\u20135 ph\xFAt \u2192 Amiodarone 300 mg IV (sau s\u1ED1c l\u1EA7n 3, li\u1EC1u 2: 150 mg).",
          "Nh\u1ECBp KH\xD4NG S\u1ED0C \u0110I\u1EC6N (V\xF4 t\xE2m thu / PEA): Ti\xEAm Adrenaline 1 mg IV c\xE0ng s\u1EDBm c\xE0ng t\u1ED1t (nh\u1EAFc l\u1EA1i m\u1ED7i 3\u20135 ph\xFAt) + truy t\xECm nguy\xEAn nh\xE2n 5H-5T."
        ],
        secondary: [
          "5H: Hypovolemia (gi\u1EA3m th\u1EC3 t\xEDch), Hypoxia (thi\u1EBFu oxy), Hydrogen ion (toan h\xF3a), Hypo/Hyperkalemia (r\u1ED1i lo\u1EA1n K\u207A), Hypothermia (h\u1EA1 th\xE2n nhi\u1EC7t).",
          "5T: Tension pneumothorax (tr\xE0n kh\xED MP \xE1p l\u1EF1c), Tamponade (\xE9p tim c\u1EA5p), Toxins (ng\u1ED9 \u0111\u1ED9c), Thrombosis ph\u1ED5i (PE), Thrombosis v\xE0nh (NMCT)."
        ]
      },
      tags: ["ACLS", "CPR", "Ng\u1EEBng tim", "S\u1ED1c \u0111i\u1EC7n", "Adrenaline", "Amiodarone", "5H 5T"],
      synonyms: ["ngung tuan hoan", "ep tim", "code blue", "rung that", "vo tam thu", "pea"],
      timerPresets: [
        { label: "2 ph\xFAt (Chu k\u1EF3 CPR)", seconds: 120, eventLabel: "H\u1EBFt chu k\u1EF3 2 ph\xFAt \u2014 Ki\u1EC3m tra nh\u1ECBp & \u0110\u1ED5i ng\u01B0\u1EDDi \xE9p tim" },
        { label: "3 ph\xFAt (Adrenaline)", seconds: 180, eventLabel: "Ti\xEAm Adrenaline 1mg IV nh\u1EAFc l\u1EA1i" }
      ]
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 2: THUỐC & PHA BƠM TIÊM ĐIỆN (7 THẺ THỰC CHIẾN)
    // ══════════════════════════════════════════════════════════
    {
      id: "vasopressor-noradrenaline",
      title: "Noradrenaline (Norepinephrine) \u2014 Pha B\u01A1m Ti\xEAm \u0110i\u1EC7n",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "VASOPRESSOR \u2022 ICU",
      badgeClass: "badge-danger",
      icon: "fa-syringe",
      summary: "V\u1EADn m\u1EA1ch \u0111\u1EA7u tay trong s\u1ED1c nhi\u1EC5m khu\u1EA9n v\xE0 s\u1ED1c ph\xE2n b\u1ED1 (t\xE1c d\u1EE5ng \u03B11 m\u1EA1nh, \u03B21 nh\u1EB9). \u01AFu ti\xEAn truy\u1EC1n \u0111\u01B0\u1EDDng t\u0129nh m\u1EA1ch trung t\xE2m (CVC).",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n \u1ED1ng 4mg/4mL trong b\u01A1m ti\xEAm \u0111i\u1EC7n 50 mL (Glucose 5% ho\u1EB7c NaCl 0.9%):",
        dosing: [
          "Pha \u0111\u01A1n (1 \u1ED1ng 4 mg / 50 mL): N\u1ED3ng \u0111\u1ED9 = 80 mcg/mL (0.08 mg/mL).",
          "Pha \u0111\xF4i (2 \u1ED1ng 8 mg / 50 mL): N\u1ED3ng \u0111\u1ED9 = 160 mcg/mL (d\xF9ng khi c\u1EA7n li\u1EC1u cao, h\u1EA1n ch\u1EBF qu\xE1 t\u1EA3i d\u1ECBch).",
          "Kho\u1EA3ng li\u1EC1u l\xE2m s\xE0ng: 0.05 \u2013 1.0 mcg/kg/ph\xFAt (c\xF3 th\u1EC3 l\xEAn 2\u20133 mcg/kg/p trong s\u1ED1c n\u1EB7ng). Ch\u1EC9nh li\u1EC1u m\u1ED7i 2\u20135 ph\xFAt \u0111\u1EA1t MAP \u2265 65 mmHg."
        ],
        secondary: [
          "Tr\xE1nh tho\xE1t m\u1EA1ch ngo\u1EA1i bi\xEAn g\xE2y ho\u1EA1i t\u1EED m\xF4; n\u1EBFu truy\u1EC1n t\u1EA1m \u0111\u01B0\u1EDDng ngo\u1EA1i bi\xEAn c\u1EA7n kim l\u1EDBn \u2265 18G \u1EDF t\u0129nh m\u1EA1ch to g\u1EA7n g\u1ED1c chi v\xE0 ki\u1EC3m tra m\u1ED7i gi\u1EDD.",
          "Lu\xF4n \u0111\u1EA3m b\u1EA3o \u0111\xE3 b\xF9 \u0111\u1EE7 th\u1EC3 t\xEDch tu\u1EA7n ho\xE0n tr\u01B0\u1EDBc ho\u1EB7c song song khi t\u0103ng li\u1EC1u v\u1EADn m\u1EA1ch."
        ]
      },
      tags: ["Noradrenaline", "Norepinephrine", "B\u01A1m ti\xEAm \u0111i\u1EC7n", "V\u1EADn m\u1EA1ch", "S\u1ED1c", "ICU"],
      synonyms: ["norad", "pha btd", "bom tiem dien", "van mach", "levophed"],
      calcType: "vasopressor",
      calcConfig: {
        drugName: "Noradrenaline",
        unit: "mcg/kg/ph\xFAt",
        defaultMg: 4,
        defaultVol: 50,
        defaultDose: 0.1,
        presets: [
          { label: "1 \u1ED1ng (4mg/50mL)", mg: 4, vol: 50 },
          { label: "2 \u1ED1ng (8mg/50mL)", mg: 8, vol: 50 },
          { label: "4 \u1ED1ng (16mg/50mL)", mg: 16, vol: 50 }
        ]
      }
    },
    {
      id: "vasopressor-adrenaline",
      title: "Adrenaline (Epinephrine) \u2014 Pha BT\u0110 Truy\u1EC1n Li\xEAn T\u1EE5c",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "VASOPRESSOR \u2022 STAT",
      badgeClass: "badge-danger",
      icon: "fa-syringe",
      summary: "V\u1EADn m\u1EA1ch & tr\u1EE3 tim m\u1EA1nh (\u03B11, \u03B21, \u03B22). D\xF9ng trong s\u1ED1c ph\u1EA3n v\u1EC7 kh\xE1ng tr\u1ECB ti\xEAm b\u1EAFp, s\u1ED1c tim, nh\u1ECBp ch\u1EADm c\xF3 tri\u1EC7u ch\u1EE9ng kh\xE1ng Atropine.",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n \u1ED1ng 1mg/1mL trong b\u01A1m ti\xEAm \u0111i\u1EC7n 50 mL:",
        dosing: [
          "Pha chu\u1EA9n ng\u01B0\u1EDDi l\u1EDBn: 5 \u1ED1ng (5 mg) + NaCl 0.9% \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 100 mcg/mL.",
          "Pha lo\xE3ng (ph\u1EA3n v\u1EC7 / nh\u1ECBp ch\u1EADm): 1 \u1ED1ng (1 mg) + NaCl 0.9% \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 20 mcg/mL.",
          "Li\u1EC1u kh\u1EDFi \u0111\u1EA7u: 0.05 \u2013 0.5 mcg/kg/ph\xFAt (ho\u1EB7c 2 \u2013 10 mcg/ph\xFAt trong nh\u1ECBp ch\u1EADm c\xF3 tri\u1EC7u ch\u1EE9ng)."
        ],
        secondary: [
          "T\xE1c d\u1EE5ng ph\u1EE5 th\u01B0\u1EDDng g\u1EB7p: Nh\u1ECBp nhanh xoang/lo\u1EA1n nh\u1ECBp th\u1EA5t, t\u0103ng Lactate m\xE1u (do k\xEDch th\xEDch \u03B22, kh\xF4ng h\u1EB3n do thi\u1EBFu t\u01B0\u1EDBi m\xE1u), t\u0103ng \u0111\u01B0\u1EDDng huy\u1EBFt.",
          "Trong s\u1ED1c ph\u1EA3n v\u1EC7 kh\xF4ng \u0111\xE1p \u1EE9ng sau 2\u20133 m\u0169i IM: Truy\u1EC1n IV li\xEAn t\u1EE5c kh\u1EDFi \u0111\u1EA7u 0.1 mcg/kg/ph\xFAt v\xE0 ch\u1EC9nh theo huy\u1EBFt \xE1p."
        ]
      },
      tags: ["Adrenaline", "Epinephrine", "B\u01A1m ti\xEAm \u0111i\u1EC7n", "V\u1EADn m\u1EA1ch", "Ph\u1EA3n v\u1EC7", "Nh\u1ECBp ch\u1EADm"],
      synonyms: ["adre", "pha btd", "bom tiem dien", "van mach"],
      calcType: "vasopressor",
      calcConfig: {
        drugName: "Adrenaline",
        unit: "mcg/kg/ph\xFAt",
        defaultMg: 5,
        defaultVol: 50,
        defaultDose: 0.1,
        presets: [
          { label: "1 \u1ED1ng (1mg/50mL)", mg: 1, vol: 50 },
          { label: "5 \u1ED1ng (5mg/50mL)", mg: 5, vol: 50 },
          { label: "10 \u1ED1ng (10mg/50mL)", mg: 10, vol: 50 }
        ]
      }
    },
    {
      id: "inotrope-dobutamine",
      title: "Dobutamine \u2014 Tr\u1EE3 Tim S\u1ED1c Tim & Suy Tim C\u1EA5p Cung L\u01B0\u1EE3ng Th\u1EA5p",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "INOTROPE \u2022 CARDIAC",
      badgeClass: "badge-warning",
      icon: "fa-heart-pulse",
      summary: "Ch\u1EE7 v\u1EADn \u03B21 \u01B0u th\u1EBF gi\xFAp t\u0103ng s\u1EE9c co b\xF3p c\u01A1 tim v\xE0 cung l\u01B0\u1EE3ng tim. C\xF3 th\u1EC3 g\xE2y gi\xE3n m\u1EA1ch nh\u1EB9 (\u03B22), th\u01B0\u1EDDng ph\u1ED1i h\u1EE3p Noradrenaline n\u1EBFu t\u1EE5t HA.",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n l\u1ECD 250 mg trong b\u01A1m ti\xEAm \u0111i\u1EC7n 50 mL (NaCl 0.9% ho\u1EB7c Glucose 5%):",
        dosing: [
          "Pha chu\u1EA9n: 1 l\u1ECD 250 mg pha \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 5000 mcg/mL (5 mg/mL).",
          "Kho\u1EA3ng li\u1EC1u l\xE2m s\xE0ng: Kh\u1EDFi \u0111\u1EA7u 2.5 \u2013 5 mcg/kg/ph\xFAt, ch\u1EC9nh d\u1EA7n \u0111\u1EBFn 10 \u2013 20 mcg/kg/ph\xFAt t\xF9y \u0111\xE1p \u1EE9ng cung l\u01B0\u1EE3ng tim.",
          "Ng\u01B0ng ho\u1EB7c gi\u1EA3m li\u1EC1u n\u1EBFu nh\u1ECBp tim t\u0103ng qu\xE1 nhanh (> 120\u2013130 l\u1EA7n/ph\xFAt) ho\u1EB7c xu\u1EA5t hi\u1EC7n ngo\u1EA1i t\xE2m thu th\u1EA5t d\xE0y."
        ],
        secondary: [
          "Kh\xF4ng truy\u1EC1n chung \u0111\u01B0\u1EDDng truy\u1EC1n v\u1EDBi c\xE1c dung d\u1ECBch ki\u1EC1m (Natri Bicarbonate, Furosemide) v\xEC g\xE2y k\u1EBFt t\u1EE7a/m\u1EA5t ho\u1EA1t t\xEDnh.",
          "\u1EDE b\u1EC7nh nh\xE2n \u0111ang d\xF9ng ch\u1EB9n beta m\u1EA1n t\xEDnh: C\xF3 th\u1EC3 c\u1EA7n li\u1EC1u Dobutamine cao h\u01A1n ho\u1EB7c c\xE2n nh\u1EAFc Milrinone."
        ]
      },
      tags: ["Dobutamine", "Tr\u1EE3 tim", "Inotrope", "S\u1ED1c tim", "Suy tim c\u1EA5p", "B\u01A1m ti\xEAm \u0111i\u1EC7n"],
      synonyms: ["dobu", "pha btd", "bom tiem dien", "soc tim"],
      calcType: "vasopressor",
      calcConfig: {
        drugName: "Dobutamine",
        unit: "mcg/kg/ph\xFAt",
        defaultMg: 250,
        defaultVol: 50,
        defaultDose: 5,
        presets: [
          { label: "1 l\u1ECD (250mg/50mL)", mg: 250, vol: 50 },
          { label: "1/2 l\u1ECD (125mg/50mL)", mg: 125, vol: 50 }
        ]
      }
    },
    {
      id: "iv-nicardipine",
      title: "Nicardipine IV \u2014 H\u1EA1 Huy\u1EBFt \xC1p C\u1EA5p C\u1EE9u Ch\xEDnh X\xE1c",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "ANTI-HTN \u2022 IV",
      badgeClass: "badge-info",
      icon: "fa-prescription-bottle-medical",
      summary: "Ch\u1EB9n k\xEAnh Calci nh\xF3m Dihydropyridine \u0111\u01B0\u1EDDng t\u0129nh m\u1EA1ch t\xE1c d\u1EE5ng nhanh (5\u201310 ph\xFAt), d\u1EC5 ch\u1EC9nh li\u1EC1u, an to\xE0n cho \u0111\u1ED9t qu\u1EF5 v\xE0 t\u0103ng HA c\u1EA5p c\u1EE9u.",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n \u1ED1ng 10 mg/10 mL trong b\u01A1m ti\xEAm \u0111i\u1EC7n 50 mL:",
        dosing: [
          "Pha chu\u1EA9n: 5 \u1ED1ng (50 mg) pha \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 1 mg/mL (1 mL/gi\u1EDD = 1 mg/gi\u1EDD). Ho\u1EB7c 2 \u1ED1ng (20 mg) \u0111\u1EE7 50 mL (0.4 mg/mL).",
          "Li\u1EC1u kh\u1EDFi \u0111\u1EA7u: 5 mg/gi\u1EDD (5 mL/gi\u1EDD v\u1EDBi c\xE1ch pha 1 mg/mL).",
          "Ch\u1EC9nh li\u1EC1u: T\u0103ng th\xEAm 2.5 mg/gi\u1EDD m\u1ED7i 5 \u2013 15 ph\xFAt cho \u0111\u1EBFn khi \u0111\u1EA1t HA m\u1EE5c ti\xEAu (li\u1EC1u t\u1ED1i \u0111a 15 mg/gi\u1EDD). Khi \u1ED5n \u0111\u1ECBnh gi\u1EA3m xu\u1ED1ng duy tr\xEC 3 mg/gi\u1EDD."
        ],
        secondary: [
          "Thay v\u1ECB tr\xED kim truy\u1EC1n ngo\u1EA1i bi\xEAn m\u1ED7i 12 gi\u1EDD n\u1EBFu truy\u1EC1n n\u1ED3ng \u0111\u1ED9 cao \u0111\u1EC3 tr\xE1nh vi\xEAm t\u0129nh m\u1EA1ch.",
          "Th\u1EADn tr\u1ECDng trong h\u1EB9p van \u0111\u1ED9ng m\u1EA1ch ch\u1EE7 kh\xEDt ho\u1EB7c suy tim m\u1EA5t b\xF9 c\u1EA5p k\xE8m t\u1EE5t huy\u1EBFt \xE1p."
        ]
      },
      tags: ["Nicardipine", "Loxen", "T\u0103ng huy\u1EBFt \xE1p", "B\u01A1m ti\xEAm \u0111i\u1EC7n", "\u0110\u1ED9t qu\u1EF5"],
      synonyms: ["loxen", "ha huyet ap iv", "pha btd", "bom tiem dien"]
    },
    {
      id: "iv-nitroglycerin",
      title: "Nitroglycerin (Trinitrin) IV \u2014 Ph\xF9 Ph\u1ED5i C\u1EA5p & \u0110au Ng\u1EF1c V\xE0nh",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "VASODILATOR \u2022 IV",
      badgeClass: "badge-info",
      icon: "fa-heart",
      summary: "Gi\xE3n t\u0129nh m\u1EA1ch m\u1EA1nh (gi\u1EA3m ti\u1EC1n g\xE1nh) \u1EDF li\u1EC1u th\u1EA5p v\xE0 gi\xE3n \u0111\u1ED9ng m\u1EA1ch v\xE0nh/h\u1EC7 th\u1ED1ng \u1EDF li\u1EC1u cao. Thu\u1ED1c h\xE0ng \u0111\u1EA7u trong ph\xF9 ph\u1ED5i c\u1EA5p huy\u1EBFt \u0111\u1ED9ng.",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n \u1ED1ng 10 mg/10 mL trong b\u01A1m ti\xEAm \u0111i\u1EC7n 50 mL:",
        dosing: [
          "Pha chu\u1EA9n: 1 \u1ED1ng (10 mg) + NaCl 0.9% \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 200 mcg/mL (3 mL/gi\u1EDD = 10 mcg/ph\xFAt).",
          "Li\u1EC1u kh\u1EDFi \u0111\u1EA7u: 5 \u2013 10 mcg/ph\xFAt (1.5 \u2013 3 mL/gi\u1EDD), t\u0103ng th\xEAm 5 \u2013 10 mcg/p m\u1ED7i 3\u20135 ph\xFAt \u0111\u1EBFn khi h\u1EBFt \u0111au ng\u1EF1c/kh\xF3 th\u1EDF ho\u1EB7c \u0111\u1EA1t \u0111\xEDch HA (max 200 mcg/ph\xFAt).",
          "Ph\xF9 ph\u1ED5i c\u1EA5p t\u0103ng HA (SCAPE): C\xF3 th\u1EC3 d\xF9ng li\u1EC1u cao h\u01A1n (50\u2013100 mcg/ph\xFAt) d\u01B0\u1EDBi theo d\xF5i s\xE1t HA m\u1ED7i 2\u20133 ph\xFAt."
        ],
        secondary: [
          "CH\u1ED0NG CH\u1EC8 \u0110\u1ECANH TUY\u1EC6T \u0110\u1ED0I: HATT < 90 mmHg, nh\u1ED3i m\xE1u th\u1EA5t ph\u1EA3i, d\xF9ng Sildenafil/Vardenafil trong 24h ho\u1EB7c Tadalafil trong 48h.",
          "D\u1EC5 xu\u1EA5t hi\u1EC7n dung n\u1EA1p thu\u1ED1c (tachyphylaxis) n\u1EBFu truy\u1EC1n li\xEAn t\u1EE5c > 24\u201348 gi\u1EDD."
        ]
      },
      tags: ["Nitroglycerin", "Trinitrin", "Ph\xF9 ph\u1ED5i c\u1EA5p", "V\xE0nh c\u1EA5p", "B\u01A1m ti\xEAm \u0111i\u1EC7n"],
      synonyms: ["lenitral", "nitrat iv", "scape", "pha btd"]
    },
    {
      id: "iv-regular-insulin",
      title: "Insulin Th\u01B0\u1EDDng (Actrapid) IV \u2014 Pha BT\u0110 Cho DKA & ICU",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "INSULIN \u2022 ICU",
      badgeClass: "badge-primary",
      icon: "fa-vial",
      summary: "Quy chu\u1EA9n pha 1 UI/mL gi\xFAp ch\u1EC9nh t\u1ED1c \u0111\u1ED9 b\u01A1m ti\xEAm \u0111i\u1EC7n tr\u1EF1c quan kh\xF4ng nh\u1EA7m l\u1EABn trong \u0111i\u1EC1u tr\u1ECB DKA, HHS v\xE0 ki\u1EC3m so\xE1t \u0111\u01B0\u1EDDng huy\u1EBFt ICU.",
      details: {
        firstLine: "C\xE1ch pha chu\u1EA9n 1 UI/mL (T\u1EF7 l\u1EC7 1:1 tr\xE1nh sai s\xF3t y l\u1EC7nh):",
        dosing: [
          "Pha chu\u1EA9n: 50 UI Insulin th\u01B0\u1EDDng (Regular/Actrapid) + NaCl 0.9% \u0111\u1EE7 50 mL \u2192 N\u1ED3ng \u0111\u1ED9 = 1 UI/mL (1 mL/gi\u1EDD = 1 UI/gi\u1EDD).",
          "X\u1EA3 b\u1ECF 10\u201320 mL \u0111\u1EA7u ti\xEAn qua d\xE2y truy\u1EC1n \u0111\u1EC3 b\xE3o h\xF2a v\u1ECB tr\xED b\xE1m d\xEDnh Insulin tr\xEAn nh\u1EF1a \u1ED1ng d\xE2y.",
          "Li\u1EC1u DKA chu\u1EA9n: 0.1 UI/kg/gi\u1EDD (m\u1EE5c ti\xEAu h\u1EA1 \u0111\u01B0\u1EDDng huy\u1EBFt 3\u20134 mmol/L m\u1ED7i gi\u1EDD). Ki\u1EC3m tra \u0111\u01B0\u1EDDng huy\u1EBFt mao m\u1EA1ch m\u1ED7i 1 gi\u1EDD."
        ],
        secondary: [
          "TUY\u1EC6T \u0110\u1ED0I KH\xD4NG kh\u1EDFi \u0111\u1ED9ng Insulin IV khi Kali m\xE1u < 3.3 mmol/L.",
          "M\u1EE5c ti\xEAu \u0111\u01B0\u1EDDng huy\u1EBFt chung t\u1EA1i ICU (kh\xF4ng DKA): 7.8 \u2013 10.0 mmol/L (140 \u2013 180 mg/dL)."
        ]
      },
      tags: ["Insulin", "Actrapid", "DKA", "\u0110\u01B0\u1EDDng huy\u1EBFt", "B\u01A1m ti\xEAm \u0111i\u1EC7n", "ICU"],
      synonyms: ["pha insulin", "bom tiem dien insulin", "duong huyet icu"],
      calcType: "insulin"
    },
    {
      id: "pediatric-emergency-dosing",
      title: "Li\u1EC1u Thu\u1ED1c C\u1EA5p C\u1EE9u Nhi Khoa Theo C\xE2n N\u1EB7ng (PALS)",
      category: "Thu\u1ED1c & Pha BT\u0110",
      badge: "PEDIATRIC \u2022 PALS",
      badgeClass: "badge-purple",
      icon: "fa-child-reaching",
      summary: "B\u1EA3ng t\xEDnh nhanh li\u1EC1u c\u1EA5p c\u1EE9u chu\u1EA9n PALS/BYT theo c\xE2n n\u1EB7ng (kg) c\u1EE7a tr\u1EBB: Adrenaline, c\u1EAFt c\u01A1n gi\u1EADt, h\u1EA1 s\u1ED1t, b\xF9 d\u1ECBch ch\u1ED1ng s\u1ED1c v\xE0 s\u1ED1c \u0111i\u1EC7n.",
      details: {
        firstLine: "C\xE1c c\xF4ng th\u1EE9c li\u1EC1u t\u1ED1i kh\u1EA9n c\u1EA7n nh\u1EDB theo c\xE2n n\u1EB7ng (kg):",
        dosing: [
          "Adrenaline ph\u1EA3n v\u1EC7 (IM 1:1000): 0.01 mg/kg (= 0.01 mL/kg, t\u1ED1i \u0111a 0.5 mL). Ng\u1EEBng tim (IV 1:10.000): 0.01 mg/kg (= 0.1 mL/kg dung d\u1ECBch pha lo\xE3ng 1/10).",
          "C\u1EAFt c\u01A1n co gi\u1EADt: Diazepam IV 0.2\u20130.3 mg/kg (max 10 mg) ho\u1EB7c b\u01A1m h\u1EADu m\xF4n 0.5 mg/kg; HO\u1EB6C Midazolam IV/IM 0.1\u20130.2 mg/kg.",
          "B\xF9 d\u1ECBch ch\u1ED1ng s\u1ED1c (NaCl 0.9% / RL): 10 \u2013 20 mL/kg truy\u1EC1n nhanh trong 10 \u2013 20 ph\xFAt, \u0111\xE1nh gi\xE1 l\u1EA1i d\u1EA5u hi\u1EC7u qu\xE1 t\u1EA3i d\u1ECBch."
        ],
        secondary: [
          "H\u1EA1 s\u1ED1t Paracetamol: 10 \u2013 15 mg/kg/l\u1EA7n u\u1ED1ng ho\u1EB7c \u0111\u1EB7t h\u1EADu m\xF4n m\u1ED7i 4\u20136 gi\u1EDD (t\u1ED1i \u0111a 60\u201375 mg/kg/ng\xE0y).",
          "S\u1ED1c \u0111i\u1EC7n ph\xE1 rung (VF/pVT): L\u1EA7n 1 = 2 J/kg \u2192 L\u1EA7n 2 = 4 J/kg \u2192 C\xE1c l\u1EA7n sau \u2265 4 J/kg (t\u1ED1i \u0111a 10 J/kg ho\u1EB7c li\u1EC1u ng\u01B0\u1EDDi l\u1EDBn)."
        ]
      },
      tags: ["Nhi khoa", "PALS", "C\xE2n n\u1EB7ng", "C\u1EA5p c\u1EE9u nhi", "Co gi\u1EADt", "Adrenaline", "S\u1ED1c \u0111i\u1EC7n"],
      synonyms: ["lieu nhi", "tre em", "co giat tre em", "ha sot nhi", "peds"],
      calcType: "peds"
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 3: XÉT NGHIỆM & NGƯỠNG BÁO ĐỘNG ĐỎ (5 THẺ)
    // ══════════════════════════════════════════════════════════
    {
      id: "lab-panic-electrolytes",
      title: "\u0110i\u1EC7n Gi\u1EA3i \u0110\u1ED3 & Ng\u01B0\u1EE1ng B\xE1o \u0110\u1ED9ng \u0110\u1ECF (Panic Values)",
      category: "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng",
      badge: "LAB \u2022 PANIC",
      badgeClass: "badge-danger",
      icon: "fa-bolt-lightning",
      summary: "Kho\u1EA3ng b\xECnh th\u01B0\u1EDDng v\xE0 ng\u01B0\u1EE1ng b\xE1o \u0111\u1ED9ng \u0111\u1ECF \u0111e d\u1ECDa t\xEDnh m\u1EA1ng c\u1EE7a Kali, Natri, Calci, Magie c\u1EA7n x\u1EED tr\xED kh\u1EA9n c\u1EA5p.",
      details: {
        firstLine: "Ng\u01B0\u1EE1ng b\xE1o \u0111\u1ED9ng \u0111\u1ECF (C\u1EA7n b\xE1o b\xE1c s\u0129 tr\u1EF1c & x\u1EED tr\xED trong 15 ph\xFAt):",
        dosing: [
          "Kali (K\u207A) b\xECnh th\u01B0\u1EDDng 3.5 \u2013 5.0 mmol/L | B\xC1O \u0110\u1ED8NG: < 2.5 mmol/L (nguy c\u01A1 xo\u1EAFn \u0111\u1EC9nh/li\u1EC7t c\u01A1) ho\u1EB7c \u2265 6.0 \u2013 6.5 mmol/L (nguy c\u01A1 rung th\u1EA5t/v\xF4 t\xE2m thu).",
          "Natri (Na\u207A) b\xECnh th\u01B0\u1EDDng 135 \u2013 145 mmol/L | B\xC1O \u0110\u1ED8NG: < 120 mmol/L (co gi\u1EADt, ph\xF9 n\xE3o) ho\u1EB7c > 160 mmol/L (m\u1EA5t n\u01B0\u1EDBc t\u1EBF b\xE0o n\u1EB7ng).",
          "Calci to\xE0n ph\u1EA7n 2.1 \u2013 2.6 mmol/L (Ca\xB2\u207A ion h\xF3a 1.15 \u2013 1.32) | B\xC1O \u0110\u1ED8NG: Ca to\xE0n ph\u1EA7n < 1.5 ho\u1EB7c > 3.25 mmol/L (Ca\xB2\u207A < 0.8 ho\u1EB7c > 1.6)."
        ],
        secondary: [
          "T\u1ED1c \u0111\u1ED9 b\xF9 Natri an to\xE0n trong h\u1EA1 Na\u207A m\u1EA1n t\xEDnh: KH\xD4NG t\u0103ng qu\xE1 8 \u2013 10 mmol/L trong 24 gi\u1EDD \u0111\u1EC3 ph\xF2ng h\u1ED9i ch\u1EE9ng h\u1EE7y myelin c\u1EA7u n\xE3o (ODS).",
          "Magie (Mg\xB2\u207A) b\xECnh th\u01B0\u1EDDng 0.7 \u2013 1.0 mmol/L: N\u1EBFu h\u1EA1 K\u207A k\xE9o d\xE0i kh\xE1ng tr\u1ECB b\xF9 K\u207A, lu\xF4n ki\u1EC3m tra v\xE0 b\xF9 k\xE8m Mg\xB2\u207A!"
        ]
      },
      tags: ["\u0110i\u1EC7n gi\u1EA3i", "Kali", "Natri", "Calci", "B\xE1o \u0111\u1ED9ng \u0111\u1ECF", "Panic Values", "X\xE9t nghi\u1EC7m"],
      synonyms: ["ion do", "k+", "na+", "ca++", "mg++", "ha natri", "ha kali"]
    },
    {
      id: "lab-panic-abg-lactate",
      title: "Kh\xED M\xE1u \u0110\u1ED9ng M\u1EA1ch (ABG) & Lactate M\xE1u",
      category: "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng",
      badge: "LAB \u2022 ICU/ER",
      badgeClass: "badge-danger",
      icon: "fa-lungs-virus",
      summary: "Gi\xE1 tr\u1ECB tham chi\u1EBFu chu\u1EA9n v\xE0 ng\u01B0\u1EE1ng nguy k\u1ECBch c\u1EE7a pH, PaCO\u2082, PaO\u2082, HCO\u2083\u207B, Lactate v\xE0 t\u1EF7 s\u1ED1 PaO\u2082/FiO\u2082 (P/F).",
      details: {
        firstLine: "Ng\u01B0\u1EE1ng b\xE1o \u0111\u1ED9ng \u0111\u1ECF Kh\xED m\xE1u & Lactate:",
        dosing: [
          "pH m\xE1u: B\xECnh th\u01B0\u1EDDng 7.35 \u2013 7.45 | B\xC1O \u0110\u1ED8NG: < 7.20 (toan m\xE1u n\u1EB7ng) ho\u1EB7c > 7.60 (ki\u1EC1m m\xE1u n\u1EB7ng).",
          "PaCO\u2082: B\xECnh th\u01B0\u1EDDng 35 \u2013 45 mmHg | B\xC1O \u0110\u1ED8NG: < 20 mmHg ho\u1EB7c > 65 mmHg (suy h\xF4 h\u1EA5p t\u0103ng CO\u2082). PaO\u2082 < 50\u201360 mmHg (thi\u1EBFu oxy n\u1EB7ng).",
          "HCO\u2083\u207B: B\xECnh th\u01B0\u1EDDng 22 \u2013 26 mEq/L | B\xC1O \u0110\u1ED8NG: < 10 mEq/L ho\u1EB7c > 40 mEq/L. Lactate: B\xECnh th\u01B0\u1EDDng < 2.0 mmol/L | B\xC1O \u0110\u1ED8NG: \u2265 4.0 mmol/L (gi\u1EA3m t\u01B0\u1EDBi m\xE1u m\xF4 n\u1EB7ng)."
        ],
        secondary: [
          "Ph\xE2n \u0111\u1ED9 ARDS theo PaO\u2082/FiO\u2082 (P/F): Nh\u1EB9 200\u2013300; Trung b\xECnh 100\u2013200; N\u1EB7ng < 100 mmHg (v\u1EDBi PEEP \u2265 5 cmH\u2082O).",
          "C\xF4ng th\u1EE9c Winter ki\u1EC3m tra b\xF9 tr\u1EEB toan chuy\u1EC3n h\xF3a: PaCO\u2082 d\u1EF1 ki\u1EBFn = 1.5 \xD7 [HCO\u2083\u207B] + 8 (\xB1 2)."
        ]
      },
      tags: ["Kh\xED m\xE1u", "ABG", "Lactate", "pH", "PaCO2", "ARDS", "B\xE1o \u0111\u1ED9ng \u0111\u1ECF"],
      synonyms: ["khi mau dong mach", "toan chuyen hoa", "toan ho hap", "p/f", "hco3"]
    },
    {
      id: "lab-panic-hematology",
      title: "Huy\u1EBFt H\u1ECDc & \u0110\xF4ng M\xE1u C\u1EA7m M\xE1u \u2014 Ng\u01B0\u1EE1ng B\xE1o \u0110\u1ED9ng",
      category: "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng",
      badge: "LAB \u2022 HEME",
      badgeClass: "badge-warning",
      icon: "fa-droplet",
      summary: "Ng\u01B0\u1EE1ng ch\u1EC9 \u0111\u1ECBnh truy\u1EC1n m\xE1u, truy\u1EC1n ti\u1EC3u c\u1EA7u v\xE0 c\u1EA3nh b\xE1o nguy c\u01A1 xu\u1EA5t huy\u1EBFt / nhi\u1EC5m khu\u1EA9n n\u1EB7ng tr\xEAn c\xF4ng th\u1EE9c m\xE1u v\xE0 \u0111\xF4ng m\xE1u.",
      details: {
        firstLine: "Ng\u01B0\u1EE1ng b\xE1o \u0111\u1ED9ng \u0111\u1ECF Huy\u1EBFt h\u1ECDc & \u0110\xF4ng m\xE1u:",
        dosing: [
          "Hemoglobin (Hb): B\xECnh th\u01B0\u1EDDng 12\u201316 g/dL | B\xC1O \u0110\u1ED8NG: < 7.0 g/dL (ch\u1EC9 \u0111\u1ECBnh truy\u1EC1n kh\u1ED1i h\u1ED3ng c\u1EA7u \u1EDF \u0111a s\u1ED1 b\u1EC7nh nh\xE2n; < 8.0 g/dL n\u1EBFu b\u1EC7nh m\u1EA1ch v\xE0nh c\u1EA5p).",
          "Ti\u1EC3u c\u1EA7u (PLT): B\xECnh th\u01B0\u1EDDng 150\u2013400 G/L | B\xC1O \u0110\u1ED8NG: < 20 G/L (nguy c\u01A1 xu\u1EA5t huy\u1EBFt t\u1EF1 ph\xE1t; < 10 G/L ch\u1EC9 \u0111\u1ECBnh truy\u1EC1n d\u1EF1 ph\xF2ng; < 50 G/L tr\u01B0\u1EDBc th\u1EE7 thu\u1EADt x\xE2m l\u1EA5n).",
          "\u0110\xF4ng m\xE1u: INR > 4.5\u20135.0 (nguy c\u01A1 xu\u1EA5t huy\u1EBFt cao khi d\xF9ng kh\xE1ng Vitamin K); Fibrinogen < 1.0 g/L (nghi DIC, c\xE2n nh\u1EAFc t\u1EE7a l\u1EA1nh)."
        ],
        secondary: [
          "B\u1EA1ch c\u1EA7u (WBC): < 1.0 G/L ho\u1EB7c B\u1EA1ch c\u1EA7u h\u1EA1t trung t\xEDnh (ANC) < 0.5 G/L \u2192 C\u1EA3nh b\xE1o gi\u1EA3m b\u1EA1ch c\u1EA7u h\u1EA1t n\u1EB7ng (S\u1ED1t gi\u1EA3m b\u1EA1ch c\u1EA7u h\u1EA1t l\xE0 c\u1EA5p c\u1EE9u n\u1ED9i khoa!).",
          "D-Dimer t\u0103ng cao c\xF3 gi\xE1 tr\u1ECB lo\u1EA1i tr\u1EEB (\xE2m t\xEDnh gi\u1EA3 r\u1EA5t th\u1EA5p) khi x\xE1c su\u1EA5t l\xE2m s\xE0ng Wells th\u1EA5p, kh\xF4ng d\xF9ng \u0111\u01A1n \u0111\u1ED9c \u0111\u1EC3 ch\u1EA9n \u0111o\xE1n x\xE1c \u0111\u1ECBnh PE/DVT."
        ]
      },
      tags: ["Huy\u1EBFt h\u1ECDc", "Hemoglobin", "Ti\u1EC3u c\u1EA7u", "INR", "Fibrinogen", "DIC", "Truy\u1EC1n m\xE1u"],
      synonyms: ["cong thuc mau", "ctm", "dong mau", "plt", "hb", "wbc", "anc"]
    },
    {
      id: "lab-panic-biochemistry",
      title: "Sinh H\xF3a Tim \u2014 Th\u1EADn \u2014 Gan \u2014 \u0110\u01B0\u1EDDng Huy\u1EBFt Nguy K\u1ECBch",
      category: "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng",
      badge: "LAB \u2022 STAT",
      badgeClass: "badge-warning",
      icon: "fa-flask-vial",
      summary: "C\xE1c ch\u1EC9 s\u1ED1 sinh h\xF3a b\xE1o \u0111\u1ED9ng \u0111\u1ECF t\u1EA1i ph\xF2ng c\u1EA5p c\u1EE9u: \u0110\u01B0\u1EDDng huy\u1EBFt, Troponin, Creatinine, Men gan, Bilirubin, Amylase/Lipase.",
      details: {
        firstLine: "Ng\u01B0\u1EE1ng b\xE1o \u0111\u1ED9ng \u0111\u1ECF Sinh h\xF3a c\u1ED1t l\xF5i:",
        dosing: [
          "\u0110\u01B0\u1EDDng huy\u1EBFt (Glucose): B\xECnh th\u01B0\u1EDDng 3.9\u20135.6 mmol/L | B\xC1O \u0110\u1ED8NG: < 2.8 mmol/L (< 50 mg/dL \u2014 H\u1EA1 \u0111\u01B0\u1EDDng huy\u1EBFt n\u1EB7ng, b\u01A1m Glucose 30% ngay) ho\u1EB7c > 25 mmol/L (> 450 mg/dL \u2014 T\u1EA7m so\xE1t DKA/HHS).",
          "Men tim hs-Troponin I/T: T\u0103ng \u0111\u1ED9ng h\u1ECDc (> b\xE1ch ph\xE2n v\u1ECB 99 + bi\u1EBFn thi\xEAn \u2265 20% sau 1\u20133h) \u2192 H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p.",
          "Ch\u1EE9c n\u0103ng th\u1EADn & gan: Creatinine t\u0103ng c\u1EA5p \u2265 26.5 \xB5mol/L trong 48h (AKI KDIGO); AST/ALT > 1000 U/L (vi\xEAm gan c\u1EA5p/ng\u1ED9 \u0111\u1ED9c Paracetamol/s\u1ED1c gan)."
        ],
        secondary: [
          "Vi\xEAm t\u1EE5y c\u1EA5p: Amylase ho\u1EB7c Lipase t\u0103ng \u2265 3 l\u1EA7n gi\u1EDBi h\u1EA1n tr\xEAn b\xECnh th\u01B0\u1EDDng (Lipase \u0111\u1EB7c hi\u1EC7u v\xE0 t\u1ED3n t\u1EA1i l\xE2u h\u01A1n Amylase).",
          "Suy tim c\u1EA5p: NT-proBNP < 300 pg/mL (ho\u1EB7c BNP < 100 pg/mL) gi\xFAp lo\u1EA1i tr\u1EEB suy tim c\u1EA5p v\u1EDBi \u0111\u1ED9 nh\u1EA1y r\u1EA5t cao."
        ]
      },
      tags: ["Sinh h\xF3a", "Glucose", "Troponin", "Creatinine", "Men gan", "NT-proBNP", "Lipase"],
      synonyms: ["ha duong huyet", "men tim", "aki", "suy gan", "viem tuy cap"]
    },
    {
      id: "lab-unit-converter",
      title: "Quy \u0110\u1ED5i \u0110\u01A1n V\u1ECB X\xE9t Nghi\u1EC7m & Hi\u1EC7u Ch\u1EC9nh \u0110i\u1EC7n Gi\u1EA3i",
      category: "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng",
      badge: "TOOL \u2022 CONVERTER",
      badgeClass: "badge-primary",
      icon: "fa-right-left",
      summary: "C\xF4ng c\u1EE5 quy \u0111\u1ED5i t\u1EE9c th\xEC SI \u2194 th\xF4ng th\u01B0\u1EDDng (Creatinine, Glucose, Bilirubin) v\xE0 t\xEDnh nhanh Calci hi\u1EC7u ch\u1EC9nh theo Albumin, Natri hi\u1EC7u ch\u1EC9nh theo Glucose.",
      details: {
        firstLine: "H\u1EC7 s\u1ED1 quy \u0111\u1ED5i chu\u1EA9n qu\u1ED1c t\u1EBF (SI \u2194 Conventional):",
        dosing: [
          "Creatinine: mg/dL = \xB5mol/L \xF7 88.4  |  \xB5mol/L = mg/dL \xD7 88.4.",
          "Glucose: mg/dL = mmol/L \xD7 18.02  |  mmol/L = mg/dL \xF7 18.02.",
          "Bilirubin: mg/dL = \xB5mol/L \xF7 17.1  |  Cholesterol: mg/dL = mmol/L \xD7 38.67."
        ],
        secondary: [
          "Calci hi\u1EC7u ch\u1EC9nh (theo Albumin): Ca_hc (mmol/L) = Ca_\u0111o + 0.02 \xD7 (40 \u2212 Albumin [g/L]).",
          "Natri hi\u1EC7u ch\u1EC9nh (khi t\u0103ng \u0111\u01B0\u1EDDng huy\u1EBFt): Na_hc = Na_\u0111o + 0.288 \xD7 (Glucose [mmol/L] \u2212 5.5)  [ho\u1EB7c + 1.6 mEq/L cho m\u1ED7i 100 mg/dL Glucose t\u0103ng tr\xEAn 100]."
        ]
      },
      tags: ["Quy \u0111\u1ED5i \u0111\u01A1n v\u1ECB", "Creatinine", "Glucose", "Calci hi\u1EC7u ch\u1EC9nh", "Natri hi\u1EC7u ch\u1EC9nh", "SI"],
      synonyms: ["doi don vi", "umol", "mmol", "mg/dl", "ca hieu chinh", "na hieu chinh"],
      calcType: "unit"
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 4: CÔNG CỤ LÂM SÀNG (4 CÔNG CỤ TƯƠNG TÁC)
    // ══════════════════════════════════════════════════════════
    {
      id: "tool-bmi-calculator",
      title: "BMI \u2014 Ch\u1EC9 S\u1ED1 Kh\u1ED1i C\u01A1 Th\u1EC3, IBW & ABW (WPRO / WHO)",
      category: "C\xF4ng c\u1EE5",
      badge: "TOOL \u2022 DINH D\u01AF\u1EE0NG",
      badgeClass: "badge-primary",
      icon: "fa-calculator",
      summary: "T\xEDnh nhanh BMI chu\u1EA9n Ch\xE2u \xC1 - Th\xE1i B\xECnh D\u01B0\u01A1ng (IDI & WPRO) c\xF9ng C\xE2n n\u1EB7ng l\xFD t\u01B0\u1EDFng (IBW) v\xE0 C\xE2n n\u1EB7ng hi\u1EC7u ch\u1EC9nh (ABW) \u0111\u1EC3 t\xEDnh li\u1EC1u thu\u1ED1c.",
      details: {
        firstLine: "C\xF4ng th\u1EE9c: BMI = C\xE2n n\u1EB7ng (kg) / [Chi\u1EC1u cao (m)]\xB2",
        dosing: [
          "BMI < 18.5 kg/m\xB2: G\u1EA7y / Thi\u1EBFu n\u0103ng l\u01B0\u1EE3ng tr\u01B0\u1EDDng di\u1EC5n (CED).",
          "BMI 18.5 \u2013 22.9 kg/m\xB2: B\xECnh th\u01B0\u1EDDng (Th\u1EC3 tr\u1EA1ng chu\u1EA9n ng\u01B0\u1EDDi Vi\u1EC7t Nam).",
          "BMI 23.0 \u2013 24.9 kg/m\xB2: Ti\u1EC1n b\xE9o ph\xEC (Th\u1EEBa c\xE2n).",
          "BMI 25.0 \u2013 29.9 kg/m\xB2: B\xE9o ph\xEC \u0111\u1ED9 I | BMI \u2265 30.0 kg/m\xB2: B\xE9o ph\xEC \u0111\u1ED9 II."
        ],
        secondary: [
          "C\xE2n n\u1EB7ng l\xFD t\u01B0\u1EDFng (IBW): Nam = 50 + 0.91 \xD7 [Cao (cm) \u2212 152.4]; N\u1EEF = 45.5 + 0.91 \xD7 [Cao (cm) \u2212 152.4].",
          "C\xE2n n\u1EB7ng hi\u1EC7u ch\u1EC9nh (ABW): ABW = IBW + 0.4 \xD7 [C\xE2n n\u1EB7ng th\u1EF1c t\u1EBF \u2212 IBW] (d\xF9ng t\xEDnh li\u1EC1u Aminoglycoside, Vancomycin \u1EDF ng\u01B0\u1EDDi b\xE9o ph\xEC)."
        ]
      },
      tags: ["BMI", "B\xE9o ph\xEC", "WPRO", "Dinh d\u01B0\u1EE1ng", "IBW", "ABW", "C\xF4ng c\u1EE5"],
      synonyms: ["can nang ly tuong", "can nang hieu chinh", "beo phi", "the trang"],
      actionUrl: "#/calculators/bmi-calculator",
      actionText: "M\u1EDF m\xE1y t\xEDnh BMI",
      calcType: "bmi"
    },
    {
      id: "tool-crcl-cockcroft-gault",
      title: "CrCl \u2014 \u0110\u1ED9 Thanh Th\u1EA3i Creatinine (Cockcroft - Gault)",
      category: "C\xF4ng c\u1EE5",
      badge: "TOOL \u2022 D\u01AF\u1EE2C L\xDD",
      badgeClass: "badge-info",
      icon: "fa-flask",
      summary: "\u01AF\u1EDBc t\xEDnh \u0111\u1ED9 thanh th\u1EA3i Creatinine chu\u1EA9n FDA v\xE0 D\u01B0\u1EE3c th\u01B0 Qu\u1ED1c gia d\xF9ng \u0111\u1EC3 hi\u1EC7u ch\u1EC9nh li\u1EC1u kh\xE1ng sinh, DOAC, h\xF3a tr\u1ECB v\xE0 b\u1EA3o v\u1EC7 th\u1EADn.",
      details: {
        firstLine: "Ph\u01B0\u01A1ng tr\xECnh Cockcroft - Gault (Creatinine t\xEDnh theo mg/dL):",
        dosing: [
          "Nam gi\u1EDBi: CrCl (mL/ph\xFAt) = [(140 \u2212 Tu\u1ED5i) \xD7 C\xE2n n\u1EB7ng (kg)] / [72 \xD7 Creatinine HT (mg/dL)].",
          "N\u1EEF gi\u1EDBi: CrCl (mL/ph\xFAt) = CrCl (Nam) \xD7 0.85.",
          "Quy \u0111\u1ED5i Creatinine: \xB5mol/L \xF7 88.4 = mg/dL (ho\u1EB7c M\u1EABu s\u1ED1 = 0.814 \xD7 Creatinine \xB5mol/L)."
        ],
        secondary: [
          "Ch\u1ECDn c\xE2n n\u1EB7ng: D\xF9ng TBW n\u1EBFu nh\u1EB9 c\xE2n (TBW < IBW); d\xF9ng IBW n\u1EBFu c\xE2n n\u1EB7ng b\xECnh th\u01B0\u1EDDng; d\xF9ng ABW n\u1EBFu b\xE9o ph\xEC (BMI \u2265 30 ho\u1EB7c TBW > 120% IBW).",
          "Ph\xE2n t\u1EA7ng ch\u1EC9nh li\u1EC1u: > 80 (B\xECnh th\u01B0\u1EDDng); 50\u201380 (Nh\u1EB9); 30\u201350 (Trung b\xECnh); 10\u201330 (N\u1EB7ng); < 10 mL/p (Suy th\u1EADn giai \u0111o\u1EA1n cu\u1ED1i)."
        ]
      },
      tags: ["CrCl", "Cockcroft Gault", "\u0110\u1ED9 thanh th\u1EA3i", "Ch\u1EC9nh li\u1EC1u thu\u1ED1c", "Kh\xE1ng sinh", "Th\u1EADn"],
      synonyms: ["chinh lieu khang sinh", "thanh thai creatinin", "suy than", "doac"],
      actionUrl: "#/calculators/egfr-calculator",
      actionText: "M\u1EDF m\xE1y t\xEDnh CrCl",
      calcType: "crcl"
    },
    {
      id: "tool-egfr-ckd-epi",
      title: "eGFR \u2014 M\u1EE9c L\u1ECDc C\u1EA7u Th\u1EADn & Ph\xE2n \u0110\u1ED9 CKD (CKD-EPI 2021)",
      category: "C\xF4ng c\u1EE5",
      badge: "TOOL \u2022 TH\u1EACN H\u1ECCC",
      badgeClass: "badge-success",
      icon: "fa-vial-virus",
      summary: "\u0110\xE1nh gi\xE1 m\u1EE9c l\u1ECDc c\u1EA7u th\u1EADn \u01B0\u1EDBc t\xEDnh theo ph\u01B0\u01A1ng tr\xECnh CKD-EPI 2021 (kh\xF4ng ph\u1EE5 thu\u1ED9c ch\u1EE7ng t\u1ED9c) v\xE0 ph\xE2n t\u1EA7ng giai \u0111o\u1EA1n B\u1EC7nh th\u1EADn m\u1EA1n theo KDIGO.",
      details: {
        firstLine: "Ph\xE2n t\u1EA7ng B\u1EC7nh th\u1EADn m\u1EA1n KDIGO theo eGFR (mL/ph\xFAt/1.73 m\xB2):",
        dosing: [
          "G1 (\u2265 90): B\xECnh th\u01B0\u1EDDng/t\u0103ng (k\xE8m t\u1ED5n th\u01B0\u01A1ng th\u1EADn > 3 th\xE1ng) | G2 (60\u201389): Gi\u1EA3m nh\u1EB9.",
          "G3a (45\u201359): Gi\u1EA3m nh\u1EB9\u2013TB | G3b (30\u201344): Gi\u1EA3m TB\u2013n\u1EB7ng (Th\u1EADn tr\u1ECDng Metformin, c\u1EA3n quang, NSAIDs).",
          "G4 (15\u201329): Gi\u1EA3m n\u1EB7ng (Chu\u1EA9n b\u1ECB \u0111i\u1EC1u tr\u1ECB thay th\u1EBF th\u1EADn) | G5 (< 15): Suy th\u1EADn giai \u0111o\u1EA1n cu\u1ED1i."
        ],
        secondary: [
          "CKD-EPI 2021: eGFR = 142 \xD7 min(SCr/\u03BA, 1)^\u03B1 \xD7 max(SCr/\u03BA, 1)^-1.200 \xD7 0.9938^Tu\u1ED5i [\xD7 1.012 n\u1EBFu N\u1EEF]. (N\u1EEF: \u03BA=0.7, \u03B1=-0.241; Nam: \u03BA=0.9, \u03B1=-0.302).",
          "L\u01B0u \xFD: eGFR d\xF9ng ch\u1EA9n \u0111o\xE1n/theo d\xF5i CKD; CrCl (Cockcroft-Gault) v\u1EABn l\xE0 chu\u1EA9n ch\u1EC9nh li\u1EC1u ph\u1EA7n l\u1EDBn thu\u1ED1c."
        ]
      },
      tags: ["eGFR", "CKD-EPI", "KDIGO", "B\u1EC7nh th\u1EADn m\u1EA1n", "Suy th\u1EADn", "Creatinine"],
      synonyms: ["muc loc cau than", "benh than man", "ckd", "gfr"],
      actionUrl: "#/calculators/egfr-calculator",
      actionText: "M\u1EDF m\xE1y t\xEDnh eGFR",
      calcType: "egfr"
    },
    {
      id: "tool-fluid-maintenance",
      title: "D\u1ECBch Truy\u1EC1n Duy Tr\xEC (4-2-1) & B\xF9 D\u1ECBch B\u1ECFng (Parkland)",
      category: "C\xF4ng c\u1EE5",
      badge: "TOOL \u2022 D\u1ECACH TRUY\u1EC0N",
      badgeClass: "badge-info",
      icon: "fa-faucet-drip",
      summary: "T\xEDnh t\u1ED1c \u0111\u1ED9 d\u1ECBch truy\u1EC1n duy tr\xEC theo quy t\u1EAFc Holliday-Segar (4-2-1) cho c\u1EA3 Nhi & Ng\u01B0\u1EDDi l\u1EDBn, v\xE0 c\xF4ng th\u1EE9c Parkland cho b\u1EC7nh nh\xE2n b\u1ECFng n\u1EB7ng.",
      details: {
        firstLine: "Quy t\u1EAFc Holliday-Segar (4-2-1) t\xEDnh t\u1ED1c \u0111\u1ED9 truy\u1EC1n duy tr\xEC (mL/gi\u1EDD):",
        dosing: [
          "10 kg \u0111\u1EA7u ti\xEAn: 4 mL/kg/gi\u1EDD (100 mL/kg/24h).",
          "10 kg ti\u1EBFp theo (11\u201320 kg): + 2 mL/kg/gi\u1EDD (+ 50 mL/kg/24h).",
          "M\u1ED7i kg tr\xEAn 20 kg: + 1 mL/kg/gi\u1EDD (+ 20 mL/kg/24h)."
        ],
        secondary: [
          "C\xF4ng th\u1EE9c Parkland (B\u1ECFng \u2265 20% di\u1EC7n t\xEDch c\u01A1 th\u1EC3): T\u1ED5ng d\u1ECBch 24h \u0111\u1EA7u = 4 mL \xD7 C\xE2n n\u1EB7ng (kg) \xD7 %TBSA (Ringer Lactate).",
          "Ph\xE2n b\u1ED5 Parkland: Truy\u1EC1n 1/2 t\u1ED5ng l\u01B0\u1EE3ng d\u1ECBch trong 8 gi\u1EDD \u0111\u1EA7u (t\xEDnh t\u1EEB l\xFAc B\u1ECA B\u1ECENG) v\xE0 1/2 c\xF2n l\u1EA1i trong 16 gi\u1EDD ti\u1EBFp theo."
        ]
      },
      tags: ["D\u1ECBch truy\u1EC1n", "4-2-1", "Holliday-Segar", "Parkland", "B\u1ECFng", "B\xF9 d\u1ECBch"],
      synonyms: ["bu dich", "truyen dich", "dich duy tri", "bong", "tbsa"],
      actionUrl: "#/calculators/ql-bu-dich-studio",
      actionText: "Studio B\xF9 d\u1ECBch",
      calcType: "fluid"
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 5: THANG ĐIỂM LÂM SÀNG (8 THANG ĐIỂM)
    // ══════════════════════════════════════════════════════════
    {
      id: "score-news2",
      title: "NEWS2 \u2014 C\u1EA3nh B\xE1o S\u1EDBm Nguy K\u1ECBch (RCP)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 NGUY C\u01A0",
      badgeClass: "badge-purple",
      icon: "fa-bed-pulse",
      summary: "Thang \u0111i\u1EC3m c\u1EA3nh b\xE1o s\u1EDBm chu\u1EA9n Ho\xE0ng gia Anh (RCP). \u0110\xE1nh gi\xE1 nhanh nguy c\u01A1 t\u1EED vong, suy h\xF4 h\u1EA5p v\xE0 nhu c\u1EA7u chuy\u1EC3n ICU.",
      details: {
        firstLine: "L\u01B0\u1EE3ng gi\xE1 6 th\xF4ng s\u1ED1 sinh hi\u1EC7u (Nh\u1ECBp th\u1EDF, SpO2, Oxy, HATT, M\u1EA1ch, Tri gi\xE1c ACVPU, Nhi\u1EC7t \u0111\u1ED9):",
        dosing: [
          "0 \u2013 4 \u0111i\u1EC3m: NGUY C\u01A0 TH\u1EA4P \u2192 Theo d\xF5i m\u1ED7i 4 \u2013 6 gi\u1EDD.",
          "\u0110i\u1EC3m \u0111\u01A1n l\u1EBB = 3 (\u1EDF 1 th\xF4ng s\u1ED1 b\u1EA5t k\u1EF3): NGUY C\u01A0 TRUNG B\xCCNH \u0110\u01A0N L\u1EBA \u2192 B\xE1c s\u0129 kh\xE1m ngay trong 30 ph\xFAt.",
          "5 \u2013 6 \u0111i\u1EC3m: NGUY C\u01A0 TRUNG B\xCCNH \u2192 Theo d\xF5i m\u1ED7i 1 gi\u1EDD, h\u1ED9i ch\u1EA9n h\u1ED3i s\u1EE9c.",
          "\u2265 7 \u0111i\u1EC3m: NGUY C\u01A0 CAO (NGUY K\u1ECACH) \u2192 K\xEDch ho\u1EA1t \u0110\u1ED9i ph\u1EA3n \u1EE9ng nhanh (RRT), chuy\u1EC3n ICU."
        ],
        secondary: [
          "Thang SpO2 2 cho COPD t\u0103ng CO2 (\u0111\xEDch 88\u201392%): 88\u201392% = 0\u0111; 93\u201394% c\xF3 oxy = 1\u0111; 95\u201396% c\xF3 oxy = 2\u0111; \u2265 97% c\xF3 oxy = 3\u0111.",
          "ACVPU: Alert = 0\u0111; New Confusion / Voice / Pain / Unresponsive = 3\u0111."
        ]
      },
      tags: ["NEWS2", "C\u1EA3nh b\xE1o s\u1EDBm", "ICU", "Sinh hi\u1EC7u", "Triage", "Thang \u0111i\u1EC3m"],
      synonyms: ["canh bao som", "nguy kich", "sinh hieu", "acvpu"],
      actionUrl: "#/calculators/news2-score",
      actionText: "T\xEDnh NEWS2 \u0111\u1EA7y \u0111\u1EE7",
      calcType: "news2"
    },
    {
      id: "score-qsofa",
      title: "qSOFA \u2014 S\xE0ng L\u1ECDc Nhanh Nhi\u1EC5m Khu\u1EA9n Huy\u1EBFt (Sepsis-3)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 S\xC0NG L\u1ECCC",
      badgeClass: "badge-warning",
      icon: "fa-stopwatch",
      summary: "C\xF4ng c\u1EE5 s\xE0ng l\u1ECDc t\u1EA1i gi\u01B0\u1EDDng b\u1EC7nh (3 ti\xEAu ch\xED l\xE2m s\xE0ng, kh\xF4ng c\u1EA7n x\xE9t nghi\u1EC7m) gi\xFAp nh\u1EADn di\u1EC7n nhanh b\u1EC7nh nh\xE2n nhi\u1EC5m tr\xF9ng nguy c\u01A1 di\u1EC5n ti\u1EBFn x\u1EA5u.",
      details: {
        firstLine: "3 ti\xEAu ch\xED l\xE2m s\xE0ng t\u1EE9c th\xEC (m\u1ED7i ti\xEAu ch\xED = 1 \u0111i\u1EC3m):",
        dosing: [
          "1. Nh\u1ECBp th\u1EDF nhanh \u2265 22 l\u1EA7n/ph\xFAt (1 \u0111i\u1EC3m).",
          "2. Thay \u0111\u1ED5i tri gi\xE1c c\u1EA5p t\xEDnh \u2014 GCS < 15 \u0111i\u1EC3m (1 \u0111i\u1EC3m).",
          "3. Huy\u1EBFt \xE1p t\xE2m thu \u2264 100 mmHg (1 \u0111i\u1EC3m)."
        ],
        secondary: [
          "qSOFA \u2265 2 \u0111i\u1EC3m: Ti\xEAn l\u01B0\u1EE3ng x\u1EA5u (t\u0103ng nguy c\u01A1 t\u1EED vong 3\u201314 l\u1EA7n) \u2192 \u0110\xE1nh gi\xE1 ngay SOFA \u0111\u1EA7y \u0111\u1EE7, \u0111o Lactate, c\u1EA5y m\xE1u v\xE0 kh\u1EDFi \u0111\u1ED9ng Hour-1 Bundle.",
          "qSOFA \xE2m t\xEDnh (< 2) KH\xD4NG lo\u1EA1i tr\u1EEB Sepsis n\u1EBFu l\xE2m s\xE0ng c\xF2n nghi ng\u1EDD cao."
        ]
      },
      tags: ["qSOFA", "Sepsis", "S\xE0ng l\u1ECDc", "C\u1EA5p c\u1EE9u", "Tri gi\xE1c", "Thang \u0111i\u1EC3m"],
      synonyms: ["nhiem khuan huyet", "nhiem trung huyet", "sang loc sepsis"],
      actionUrl: "#/calculators/qsofa-score",
      actionText: "M\u1EDF trang qSOFA",
      calcType: "qsofa"
    },
    {
      id: "score-curb65",
      title: "CURB-65 \u2014 Ph\xE2n T\u1EA7ng M\u1EE9c \u0110\u1ED9 Vi\xEAm Ph\u1ED5i C\u1ED9ng \u0110\u1ED3ng (CAP)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 CAP",
      badgeClass: "badge-info",
      icon: "fa-lungs-virus",
      summary: "Thang \u0111i\u1EC3m BTS g\u1ECDn nh\u1EB9 gi\xFAp quy\u1EBFt \u0111\u1ECBnh nhanh n\u01A1i \u0111i\u1EC1u tr\u1ECB (Ngo\u1EA1i tr\xFA / N\u1ED9i tr\xFA / ICU) cho b\u1EC7nh nh\xE2n Vi\xEAm ph\u1ED5i m\u1EAFc ph\u1EA3i c\u1ED9ng \u0111\u1ED3ng.",
      details: {
        firstLine: "5 ti\xEAu ch\xED CURB-65 (m\u1ED7i ti\xEAu ch\xED = 1 \u0111i\u1EC3m):",
        dosing: [
          "C \u2014 Confusion (L\xFA l\u1EABn m\u1EDBi xu\u1EA5t hi\u1EC7n) | U \u2014 Urea > 7 mmol/L (BUN > 19 mg/dL).",
          "R \u2014 Respiratory rate \u2265 30 l\u1EA7n/ph\xFAt | B \u2014 Blood pressure (HATT < 90 ho\u1EB7c HATTr \u2264 60 mmHg).",
          "65 \u2014 Tu\u1ED5i \u2265 65."
        ],
        secondary: [
          "0 \u2013 1 \u0111i\u1EC3m (T\u1EED vong ~1.5%): \u0110i\u1EC1u tr\u1ECB ngo\u1EA1i tr\xFA.",
          "2 \u0111i\u1EC3m (T\u1EED vong ~9.2%): Nh\u1EADp vi\u1EC7n \u0111i\u1EC1u tr\u1ECB n\u1ED9i tr\xFA.",
          "3 \u2013 5 \u0111i\u1EC3m (T\u1EED vong 22\u201357%): Vi\xEAm ph\u1ED5i n\u1EB7ng \u2192 Nh\u1EADp vi\u1EC7n kh\u1EA9n, c\xE2n nh\u1EAFc ICU n\u1EBFu 4\u20135 \u0111i\u1EC3m."
        ]
      },
      tags: ["CURB-65", "Vi\xEAm ph\u1ED5i", "CAP", "H\xF4 h\u1EA5p", "Kh\xE1ng sinh", "Thang \u0111i\u1EC3m"],
      synonyms: ["curb65", "viem phoi cong dong", "cap"],
      actionUrl: "#/calculators/curb65-score",
      actionText: "M\u1EDF trang CURB-65",
      calcType: "curb65"
    },
    {
      id: "score-sirs",
      title: "SIRS \u2014 H\u1ED9i Ch\u1EE9ng \u0110\xE1p \u1EE8ng Vi\xEAm H\u1EC7 Th\u1ED1ng",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 VI\xCAM",
      badgeClass: "badge-warning",
      icon: "fa-temperature-arrow-up",
      summary: "\u0110\xE1nh gi\xE1 ph\u1EA3n \u1EE9ng vi\xEAm to\xE0n th\xE2n (do nhi\u1EC5m tr\xF9ng, vi\xEAm t\u1EE5y c\u1EA5p, ch\u1EA5n th\u01B0\u01A1ng, b\u1ECFng...). D\u01B0\u01A1ng t\xEDnh khi \u0111\u1EA1t \u2265 2/4 ti\xEAu ch\xED.",
      details: {
        firstLine: "4 ti\xEAu ch\xED ch\u1EA9n \u0111o\xE1n SIRS (\u0110\u1EA1t \u2265 2 ti\xEAu ch\xED = SIRS d\u01B0\u01A1ng t\xEDnh):",
        dosing: [
          "Th\xE2n nhi\u1EC7t > 38.0\xB0C ho\u1EB7c < 36.0\xB0C.",
          "Nh\u1ECBp tim > 90 l\u1EA7n/ph\xFAt.",
          "Nh\u1ECBp th\u1EDF > 20 l\u1EA7n/ph\xFAt HO\u1EB6C PaCO\u2082 < 32 mmHg.",
          "B\u1EA1ch c\u1EA7u > 12 G/L ho\u1EB7c < 4 G/L HO\u1EB6C > 10% b\u1EA1ch c\u1EA7u non (bands)."
        ],
        secondary: [
          "\u0110\u1ED9 nh\u1EA1y cao gi\xFAp s\xE0ng l\u1ECDc s\u1EDBm ph\u1EA3n \u1EE9ng vi\xEAm h\u1EC7 th\u1ED1ng v\xE0 ti\xEAn l\u01B0\u1EE3ng n\u1EB7ng trong Vi\xEAm t\u1EE5y c\u1EA5p (SIRS k\xE9o d\xE0i > 48h)."
        ]
      },
      tags: ["SIRS", "Vi\xEAm h\u1EC7 th\u1ED1ng", "S\u1ED1t", "B\u1EA1ch c\u1EA7u", "Vi\xEAm t\u1EE5y c\u1EA5p", "Thang \u0111i\u1EC3m"],
      synonyms: ["dap ung viem", "viem he thong", "sot", "bach cau"],
      calcType: "sirs"
    },
    {
      id: "score-cha2ds2-vasc",
      title: "CHA\u2082DS\u2082-VASc \u2014 Nguy C\u01A1 \u0110\u1ED9t Qu\u1EF5 Trong Rung Nh\u0129 (ESC)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 TIM M\u1EA0CH",
      badgeClass: "badge-primary",
      icon: "fa-heart-circle-exclamation",
      summary: "Ph\xE2n t\u1EA7ng nguy c\u01A1 \u0111\u1ED9t qu\u1EF5 thi\u1EBFu m\xE1u n\xE3o \u1EDF b\u1EC7nh nh\xE2n rung nh\u0129 kh\xF4ng do b\u1EC7nh van tim \u0111\u1EC3 quy\u1EBFt \u0111\u1ECBnh ch\u1EC9 \u0111\u1ECBnh thu\u1ED1c kh\xE1ng \u0111\xF4ng \u0111\u01B0\u1EDDng u\u1ED1ng (OAC).",
      details: {
        firstLine: "C\xE1c y\u1EBFu t\u1ED1 nguy c\u01A1 (T\u1ED5ng t\u1ED1i \u0111a 9 \u0111i\u1EC3m):",
        dosing: [
          "C: Suy tim sung huy\u1EBFt (+1) | H: T\u0103ng huy\u1EBFt \xE1p (+1) | A\u2082: Tu\u1ED5i \u2265 75 (+2) | D: \u0110\xE1i th\xE1o \u0111\u01B0\u1EDDng (+1).",
          "S\u2082: Ti\u1EC1n s\u1EED \u0110\u1ED9t qu\u1EF5 / TIA / Thuy\xEAn t\u1EAFc huy\u1EBFt kh\u1ED1i (+2).",
          "V: B\u1EC7nh m\u1EA1ch m\xE1u \u2014 NMCT c\u0169, PAD, m\u1EA3ng x\u01A1 v\u1EEFa \u0110MC (+1) | A: Tu\u1ED5i 65\u201374 (+1) | Sc: Gi\u1EDBi N\u1EEF (+1)."
        ],
        secondary: [
          "Nam \u2265 2 \u0111i\u1EC3m / N\u1EEF \u2265 3 \u0111i\u1EC3m: CH\u1EC8 \u0110\u1ECANH M\u1EA0NH (Class I) d\xF9ng thu\u1ED1c kh\xE1ng \u0111\xF4ng (\u01B0u ti\xEAn NOAC/DOAC).",
          "Nam = 1 \u0111i\u1EC3m / N\u1EEF = 2 \u0111i\u1EC3m: C\xE2n nh\u1EAFc d\xF9ng kh\xE1ng \u0111\xF4ng (Class IIa) d\u1EF1a tr\xEAn c\xE2n b\u1EB1ng nguy c\u01A1 xu\u1EA5t huy\u1EBFt (HAS-BLED)."
        ]
      },
      tags: ["CHA2DS2-VASc", "Rung nh\u0129", "Kh\xE1ng \u0111\xF4ng", "NOAC", "\u0110\u1ED9t qu\u1EF5", "Tim m\u1EA1ch"],
      synonyms: ["chadsvasc", "chads2", "rung nhi", "khang dong", "afib"],
      calcType: "cha2ds2"
    },
    {
      id: "score-gcs",
      title: "GCS \u2014 Thang \u0110i\u1EC3m H\xF4n M\xEA Glasgow (E + V + M)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 TH\u1EA6N KINH",
      badgeClass: "badge-purple",
      icon: "fa-eye",
      summary: "\u0110\xE1nh gi\xE1 nhanh v\xE0 chu\u1EA9n h\xF3a m\u1EE9c \u0111\u1ED9 \xFD th\u1EE9c / h\xF4n m\xEA (3 \u2013 15 \u0111i\u1EC3m). Ch\u1EC9 \u0111\u1ECBnh \u0111\u1EB7t n\u1ED9i kh\xED qu\u1EA3n b\u1EA3o v\u1EC7 \u0111\u01B0\u1EDDng th\u1EDF khi GCS \u2264 8.",
      details: {
        firstLine: "T\u1ED5ng \u0111i\u1EC3m = M\u1EAFt (E: 1\u20134) + L\u1EDDi n\xF3i (V: 1\u20135) + V\u1EADn \u0111\u1ED9ng (M: 1\u20136):",
        dosing: [
          "13 \u2013 15 \u0111i\u1EC3m: Ch\u1EA5n th\u01B0\u01A1ng s\u1ECD n\xE3o / R\u1ED1i lo\u1EA1n \xFD th\u1EE9c NH\u1EB8.",
          "9 \u2013 12 \u0111i\u1EC3m: M\u1EE9c \u0111\u1ED9 TRUNG B\xCCNH \u2014 C\u1EA7n theo d\xF5i s\xE1t th\u1EA7n kinh v\xE0 ch\u1EE5p CT s\u1ECD n\xE3o.",
          '\u2264 8 \u0111i\u1EC3m: H\xD4N M\xCA N\u1EB6NG ("GCS \u2264 8, Intubate!") \u2014 Ch\u1EC9 \u0111\u1ECBnh \u0111\u1EB7t n\u1ED9i kh\xED qu\u1EA3n b\u1EA3o v\u1EC7 \u0111\u01B0\u1EDDng th\u1EDF.'
        ],
        secondary: [
          "Lu\xF4n ghi t\xE1ch r\xF5 t\u1EEBng th\xE0nh ph\u1EA7n (VD: GCS 11\u0111 = E3V3M5) thay v\xEC ch\u1EC9 ghi t\u1ED5ng \u0111i\u1EC3m.",
          "N\u1EBFu b\u1EC7nh nh\xE2n \u0111\xE3 \u0111\u1EB7t NKQ, ghi th\xE0nh ph\u1EA7n l\u1EDDi n\xF3i l\xE0 VT (VD: E2VTM4)."
        ]
      },
      tags: ["GCS", "Glasgow", "H\xF4n m\xEA", "\xDD th\u1EE9c", "Th\u1EA7n kinh", "N\u1ED9i kh\xED qu\u1EA3n"],
      synonyms: ["glasgow", "hon me", "tri giac", "y thuc", "chan thuong so nao"],
      calcType: "gcs"
    },
    {
      id: "score-sofa",
      title: "SOFA \u2014 \u0110\xE1nh Gi\xE1 Suy \u0110a T\u1EA1ng (Sepsis-3)",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 ICU",
      badgeClass: "badge-danger",
      icon: "fa-heart-circle-exclamation",
      summary: "Ti\xEAu chu\u1EA9n v\xE0ng ch\u1EA9n \u0111o\xE1n Sepsis (t\u0103ng c\u1EA5p t\xEDnh \u2265 2 \u0111i\u1EC3m SOFA so v\u1EDBi n\u1EC1n) v\xE0 ti\xEAn l\u01B0\u1EE3ng t\u1EED vong t\u1EA1i khoa H\u1ED3i s\u1EE9c t\xEDch c\u1EF1c.",
      details: {
        firstLine: "Ch\u1EA5m \u0111i\u1EC3m 6 h\u1EC7 c\u01A1 quan (0 \u2013 4 \u0111i\u1EC3m/h\u1EC7, t\u1ED5ng t\u1ED1i \u0111a 24 \u0111i\u1EC3m):",
        dosing: [
          "H\xF4 h\u1EA5p (PaO\u2082/FiO\u2082): < 400 (1\u0111), < 300 (2\u0111), < 200 th\u1EDF m\xE1y (3\u0111), < 100 th\u1EDF m\xE1y (4\u0111).",
          "\u0110\xF4ng m\xE1u (Ti\u1EC3u c\u1EA7u G/L): < 150 (1\u0111), < 100 (2\u0111), < 50 (3\u0111), < 20 (4\u0111).",
          "Gan (Bilirubin \xB5mol/L): 20\u201332 (1\u0111), 33\u2013101 (2\u0111), 102\u2013204 (3\u0111), > 204 (4\u0111).",
          "Tim m\u1EA1ch: MAP < 70 (1\u0111), Dopamine \u2264 5/Dobutamine (2\u0111), Norad \u2264 0.1 (3\u0111), Norad > 0.1 mcg/kg/p (4\u0111).",
          "Th\u1EA7n kinh (GCS): 13\u201314 (1\u0111), 10\u201312 (2\u0111), 6\u20139 (3\u0111), < 6 (4\u0111) | Th\u1EADn (Creatinine \xB5mol/L): 110\u2013170 (1\u0111), 171\u2013299 (2\u0111), 300\u2013440 (3\u0111), > 440 ho\u1EB7c v\xF4 ni\u1EC7u (4\u0111)."
        ],
        secondary: [
          "T\u0103ng \u2265 2 \u0111i\u1EC3m SOFA tr\xEAn n\u1EC1n nghi ng\u1EDD nhi\u1EC5m tr\xF9ng = Ch\u1EA9n \u0111o\xE1n x\xE1c \u0111\u1ECBnh Sepsis (t\u1EED vong n\u1ED9i vi\u1EC7n > 10%)."
        ]
      },
      tags: ["SOFA", "Sepsis-3", "Suy \u0111a t\u1EA1ng", "ICU", "H\u1ED3i s\u1EE9c", "Thang \u0111i\u1EC3m"],
      synonyms: ["suy da tang", "sepsis 3", "hoi suc"],
      actionUrl: "#/calculators/sofa-score",
      actionText: "T\xEDnh \u0111i\u1EC3m SOFA"
    },
    {
      id: "score-psi",
      title: "PSI / PORT \u2014 Ti\xEAn L\u01B0\u1EE3ng M\u1EE9c \u0110\u1ED9 Vi\xEAm Ph\u1ED5i N\u1EB7ng",
      category: "Thang \u0111i\u1EC3m",
      badge: "SCORE \u2022 H\xD4 H\u1EA4P",
      badgeClass: "badge-info",
      icon: "fa-lungs",
      summary: "Thang \u0111i\u1EC3m chi ti\u1EBFt 20 bi\u1EBFn s\u1ED1 ph\xE2n t\u1EA7ng 5 l\u1EDBp nguy c\u01A1 (Class I \u2013 V) cho Vi\xEAm ph\u1ED5i c\u1ED9ng \u0111\u1ED3ng, nh\u1EA1y h\u01A1n CURB-65 trong nh\u1EADn di\u1EC7n nh\xF3m nguy c\u01A1 th\u1EA5p.",
      details: {
        firstLine: "Ph\xE2n t\u1EA7ng 5 nh\xF3m nguy c\u01A1 (Fine Score):",
        dosing: [
          "Class I (< 50 tu\u1ED5i, kh\xF4ng b\u1EC7nh n\u1EC1n) & Class II (\u2264 70\u0111): Nguy c\u01A1 r\u1EA5t th\u1EA5p (t\u1EED vong 0.1\u20130.6%) \u2192 Ngo\u1EA1i tr\xFA.",
          "Class III (71\u201390\u0111): Nguy c\u01A1 th\u1EA5p (t\u1EED vong ~2.8%) \u2192 Ngo\u1EA1i tr\xFA theo d\xF5i s\xE1t ho\u1EB7c nh\u1EADp vi\u1EC7n ng\u1EAFn h\u1EA1n.",
          "Class IV (91\u2013130\u0111): Nguy c\u01A1 trung b\xECnh (t\u1EED vong ~8.2%) \u2192 Nh\u1EADp vi\u1EC7n \u0111i\u1EC1u tr\u1ECB n\u1ED9i tr\xFA.",
          "Class V (> 130\u0111): Nguy c\u01A1 cao (t\u1EED vong ~29.2%) \u2192 Nh\u1EADp vi\u1EC7n kh\u1EA9n, \u0111\xE1nh gi\xE1 ch\u1EC9 \u0111\u1ECBnh ICU."
        ],
        secondary: [
          "C\u1ED9ng \u0111i\u1EC3m l\u1EDBn: Ung th\u01B0 (+30), B\u1EC7nh gan (+20), Suy tim/B\u1EC7nh m\u1EA1ch n\xE3o/B\u1EC7nh th\u1EADn (+10), L\xFA l\u1EABn (+20), pH < 7.35 (+30), HATT < 90 (+20)."
        ]
      },
      tags: ["PSI", "PORT", "Vi\xEAm ph\u1ED5i", "CAP", "H\xF4 h\u1EA5p", "Thang \u0111i\u1EC3m"],
      synonyms: ["fine score", "viem phoi cong dong", "port score"],
      actionUrl: "#/calculators/psi-score",
      actionText: "T\xEDnh \u0111i\u1EC3m PSI"
    },
    // ══════════════════════════════════════════════════════════
    // NHÓM 6: RED FLAGS (DẤU HIỆU CỜ ĐỎ LÂM SÀNG)
    // ══════════════════════════════════════════════════════════
    {
      id: "redflag-low-back-pain",
      title: "Red Flags \u2014 \u0110au L\u01B0ng / \u0110au C\u1ED9t S\u1ED1ng (Low Back Pain)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 C\u1ED8T S\u1ED0NG",
      badgeClass: "badge-danger",
      icon: "fa-bone",
      summary: "S\xE0ng l\u1ECDc c\u1EDD \u0111\u1ECF c\u1ED9t s\u1ED1ng \u0111\u1EC3 kh\xF4ng b\u1ECF s\xF3t H\u1ED9i ch\u1EE9ng ch\xF9m \u0111u\xF4i ng\u1EF1a, di c\u0103n/ch\xE8n \xE9p t\u1EE7y, nhi\u1EC5m tr\xF9ng c\u1ED9t s\u1ED1ng, g\xE3y \u0111\u1ED1t s\u1ED1ng v\xE0 ph\xECnh \u0110MC b\u1EE5ng.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Tu\u1ED5i kh\u1EDFi ph\xE1t:** **< 16 tu\u1ED5i** ho\u1EB7c **> 50 tu\u1ED5i**.",
          "**Ch\xE8n \xE9p ch\xF9m \u0111u\xF4i ng\u1EF1a:** **T\xEA v\xF9ng y\xEAn ng\u1EF1a** (Saddle anesthesia), **gi\u1EA3m tr\u01B0\u01A1ng l\u1EF1c c\u01A1 v\xF2ng h\u1EADu m\xF4n**, y\u1EBFu hai ch\xE2n, r\u1ED1i lo\u1EA1n ti\u1EC3u ti\u1EC7n (b\xED ti\u1EC3u/kh\xF3 ti\u1EC3u).",
          "**Nguy c\u01A1 \xE1c t\xEDnh:** **Ti\u1EC1n s\u1EED ung th\u01B0**, s\u1EE5t c\xE2n kh\xF4ng r\xF5 nguy\xEAn nh\xE2n.",
          "**Nguy c\u01A1 nhi\u1EC5m tr\xF9ng:** **S\u1ED1t, r\xE9t run**, ti\u1EC1n s\u1EED nghi\u1EC7n ma t\xFAy t\u0129nh m\u1EA1ch (IVDU), suy gi\u1EA3m mi\u1EC5n d\u1ECBch, th\u1EE7 thu\u1EADt c\u1ED9t s\u1ED1ng g\u1EA7n \u0111\xE2y.",
          "**\u0110au kh\xF4ng do c\u01A1 h\u1ECDc:** \u0110au t\u0103ng khi ngh\u1EC9 ho\u1EB7c \u0111au **v\u1EC1 \u0111\xEAm** (Non-mechanical / Night pain).",
          "**Nguy c\u01A1 g\xE3y x\u01B0\u01A1ng:** \u0110au d\u1EEF d\u1ED9i \u0111\u1ED9t ng\u1ED9t sau **ch\u1EA5n th\u01B0\u01A1ng**, d\xF9ng **corticoid k\xE9o d\xE0i** ho\u1EB7c lo\xE3ng x\u01B0\u01A1ng."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **H\u1ED9i ch\u1EE9ng ch\xF9m \u0111u\xF4i ng\u1EF1a (CES)**, **Ung th\u01B0 di c\u0103n c\u1ED9t s\u1ED1ng / Ch\xE8n \xE9p t\u1EE7y (MSCC)**, **Nhi\u1EC5m tr\xF9ng c\u1ED9t s\u1ED1ng / \xC1p xe ngo\xE0i m\xE0ng c\u1EE9ng**, **G\xE3y \u0111\u1ED1t s\u1ED1ng**, **Ph\xECnh b\xF3c t\xE1ch \u0110MC b\u1EE5ng (AAA)**.",
          "**\u0110\u1ECBnh h\u01B0\u1EDBng CLS m\u0169i nh\u1ECDn:** Ch\u1EC9 \u0111\u1ECBnh **MRI th\u1EAFt l\u01B0ng kh\u1EA9n** khi nghi H\u1ED9i ch\u1EE9ng ch\xF9m \u0111u\xF4i ng\u1EF1a ho\u1EB7c ch\xE8n \xE9p t\u1EE7y."
        ]
      },
      tags: ["Red flags", "\u0110au l\u01B0ng", "C\u1ED9t s\u1ED1ng", "Ch\xF9m \u0111u\xF4i ng\u1EF1a", "Ch\xE8n \xE9p t\u1EE7y", "G\xE3y \u0111\u1ED1t s\u1ED1ng"],
      synonyms: [
        "red flag",
        "co do",
        "dau lung",
        "dau cot song",
        "low back pain",
        "cauda equina",
        "chum duoi ngua",
        "te yen ngua",
        "bi tieu",
        "mscc",
        "ap xe ngoai mang cung",
        "gay dot song"
      ]
    },
    {
      id: "redflag-headache",
      title: "Red Flags \u2014 \u0110au \u0110\u1EA7u (Headache)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 TH\u1EA6N KINH",
      badgeClass: "badge-danger",
      icon: "fa-brain",
      summary: "Nh\u1EADn di\u1EC7n s\u1EDBm \u0111au \u0111\u1EA7u th\u1EE9 ph\xE1t nguy k\u1ECBch: Xu\u1EA5t huy\u1EBFt d\u01B0\u1EDBi nh\u1EC7n (SAH), Vi\xEAm m\xE0ng n\xE3o/Vi\xEAm n\xE3o, U n\xE3o, Vi\xEAm \u0110M t\u1EBF b\xE0o kh\u1ED5ng l\u1ED3 (GCA) v\xE0 T\u0103ng ALNS.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          '**\u0110au \u0111\u1EA7u "nh\u01B0 s\xE9t \u0111\xE1nh" (Thunderclap):** Kh\u1EDFi ph\xE1t \u0111\u1ED9t ng\u1ED9t, d\u1EEF d\u1ED9i nh\u1EA5t trong \u0111\u1EDDi.',
          "**Tu\u1ED5i kh\u1EDFi ph\xE1t:** \u0110au \u0111\u1EA7u m\u1EDBi xu\u1EA5t hi\u1EC7n \u1EDF ng\u01B0\u1EDDi **> 50 tu\u1ED5i**.",
          "**H\u1ED9i ch\u1EE9ng nhi\u1EC5m tr\xF9ng / m\xE0ng n\xE3o:** \u0110au \u0111\u1EA7u k\xE8m **s\u1ED1t**, **c\u1ED5 c\u1EE9ng** (Nuchal rigidity).",
          "**Th\u1EA7n kinh khu tr\xFA / Tri gi\xE1c:** **R\u1ED1i lo\u1EA1n tri gi\xE1c** (Altered mental status), d\u1EA5u th\u1EA7n kinh khu tr\xFA.",
          "**Th\u1ECB gi\xE1c / T\u0103ng ALNS:** **Ph\xF9 gai th\u1ECB** (Papilledema), gi\u1EA3m/m\u1EA5t th\u1ECB l\u1EF1c; \u0111au l\xE0m **th\u1EE9c gi\u1EA5c** ho\u1EB7c t\u0103ng khi **ho/r\u1EB7n/g\u1EAFng s\u1EE9c**.",
          "**C\u01A1 \u0111\u1ECBa nguy c\u01A1 cao:** Ung th\u01B0, suy gi\u1EA3m mi\u1EC5n d\u1ECBch, **c\xF3 thai** ho\u1EB7c \u0111ang d\xF9ng **thu\u1ED1c ch\u1ED1ng \u0111\xF4ng**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Xu\u1EA5t huy\u1EBFt d\u01B0\u1EDBi nh\u1EC7n (SAH)**, **Vi\xEAm m\xE0ng n\xE3o / Vi\xEAm n\xE3o**, **U n\xE3o / T\u1ED5n th\u01B0\u01A1ng cho\xE1n ch\u1ED7**, **Vi\xEAm \u0111\u1ED9ng m\u1EA1ch t\u1EBF b\xE0o kh\u1ED5ng l\u1ED3 (GCA)**, **T\u0103ng \xE1p l\u1EF1c n\u1ED9i s\u1ECD (ICP)**."
        ]
      },
      tags: ["Red flags", "\u0110au \u0111\u1EA7u", "Th\u1EA7n kinh", "SAH", "Vi\xEAm m\xE0ng n\xE3o", "GCA"],
      synonyms: [
        "red flag",
        "co do",
        "dau dau",
        "headache",
        "thunderclap",
        "set danh",
        "xuat huyet duoi nhen",
        "sah",
        "co cung",
        "viem mang nao",
        "phu gai thi",
        "u nao",
        "gca"
      ]
    },
    {
      id: "redflag-abdominal-pain",
      title: "Red Flags \u2014 \u0110au B\u1EE5ng M\u1EA1n & C\u1EA5p (Abdominal Pain)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 TI\xCAU H\xD3A",
      badgeClass: "badge-danger",
      icon: "fa-triangle-exclamation",
      summary: "Ph\xE2n \u0111\u1ECBnh \u0111au b\u1EE5ng ch\u1EE9c n\u0103ng l\xE0nh t\xEDnh v\u1EDBi Ung th\u01B0 ti\xEAu h\xF3a, IBD, V\u1EE1 ph\xECnh \u0110MC b\u1EE5ng, Thai ngo\xE0i t\u1EED cung v\u1EE1 v\xE0 V\u1EE1 t\u1EA1ng r\u1ED7ng/Vi\xEAm ph\xFAc m\u1EA1c.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Xu\u1EA5t huy\u1EBFt ti\xEAu h\xF3a:** Ti\xEAu ph\xE2n \u0111en (Melena), ti\xEAu m\xE1u t\u01B0\u01A1i (Hematochezia), m\xE1u \u1EA9n trong ph\xE2n (+).",
          "**S\u1EE5t c\xE2n kh\xF4ng \xFD mu\u1ED1n:** S\u1EE5t **> 10 lbs** (~4.5 kg) kh\xF4ng r\xF5 nguy\xEAn nh\xE2n.",
          "**Tu\u1ED5i kh\u1EDFi ph\xE1t:** Tri\u1EC7u ch\u1EE9ng m\u1EDBi xu\u1EA5t hi\u1EC7n \u1EDF tu\u1ED5i **\u2265 50\u201360 tu\u1ED5i**.",
          "**To\xE0n th\xE2n & ban \u0111\xEAm:** **Thi\u1EBFu m\xE1u**, **s\u1ED1t**, tri\u1EC7u ch\u1EE9ng **v\u1EC1 \u0111\xEAm** (Nocturnal symptoms).",
          "**Ti\u1EC1n s\u1EED gia \u0111\xECnh:** C\xF3 ng\u01B0\u1EDDi th\xE2n m\u1EAFc **ung th\u01B0 \u0111\u1EA1i tr\u1EF1c tr\xE0ng** ho\u1EB7c **b\u1EC7nh vi\xEAm ru\u1ED9t (IBD)**.",
          "**C\u1EA5p c\u1EE9u ngo\u1EA1i khoa / huy\u1EBFt \u0111\u1ED9ng:** C\u1EA3m gi\xE1c **bu\u1ED3n \u0111\u1EA1i ti\u1EC7n c\u1EA5p** k\xE8m \u0111au b\u1EE5ng c\u1EA5p \u1EDF ng\u01B0\u1EDDi l\u1EDBn tu\u1ED5i/ph\u1EE5 n\u1EEF tr\u1EBB; \u0111au b\u1EE5ng k\xE8m **t\u1EE5t huy\u1EBFt \xE1p / ng\u1EA5t**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Ung th\u01B0 \u0111\u01B0\u1EDDng ti\xEAu h\xF3a** (\u0111\u1EA1i tr\u1EF1c tr\xE0ng, d\u1EA1 d\xE0y), **B\u1EC7nh vi\xEAm ru\u1ED9t th\u1EF1c th\u1EC3 (IBD)**, **V\u1EE1 ph\xECnh \u0110MC b\u1EE5ng (Ruptured AAA)**, **Thai ngo\xE0i t\u1EED cung v\u1EE1**, **V\u1EE1 t\u1EA1ng r\u1ED7ng / Vi\xEAm ph\xFAc m\u1EA1c**."
        ]
      },
      tags: ["Red flags", "\u0110au b\u1EE5ng", "Ti\xEAu h\xF3a", "XHTH", "V\u1EE1 AAA", "Thai ngo\xE0i t\u1EED cung"],
      synonyms: [
        "red flag",
        "co do",
        "dau bung",
        "abdominal pain",
        "xuat huyet tieu hoa",
        "phan den",
        "melena",
        "sut can",
        "ibd",
        "vo phinh dmc bung",
        "thai ngoai tu cung",
        "viem phuc mac"
      ]
    },
    {
      id: "redflag-chest-pain",
      title: "Red Flags \u2014 \u0110au Ng\u1EF1c (Chest Pain)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 TIM M\u1EA0CH",
      badgeClass: "badge-danger",
      icon: "fa-heart-pulse",
      summary: "5 s\xE1t th\u1EE7 \u0111au ng\u1EF1c c\u1EA5p c\u1EA7n lo\u1EA1i tr\u1EEB t\u1EE9c th\xEC: H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p (ACS), B\xF3c t\xE1ch \u0110MC, Thuy\xEAn t\u1EAFc ph\u1ED5i (PE), TKMP \xE1p l\u1EF1c v\xE0 Ch\xE8n \xE9p tim c\u1EA5p.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Ki\u1EC3u m\u1EA1ch v\xE0nh:** \u0110au **\u0111\xE8 \xE9p / si\u1EBFt ch\u1EB7t** lan ra tay tr\xE1i, hai tay, vai, c\u1ED5 ho\u1EB7c h\xE0m; k\xE8m **v\xE3 m\u1ED3 h\xF4i**, kh\xF3 th\u1EDF, n\xF4n/bu\u1ED3n n\xF4n.",
          "**Ki\u1EC3u b\xF3c t\xE1ch \u0110MC:** \u0110au \u0111\u1ED9t ng\u1ED9t d\u1EEF d\u1ED9i ki\u1EC3u **x\xE9 r\xE1ch (Ripping/Tearing)** lan ra sau l\u01B0ng.",
          "**Ch\xEAnh l\u1EC7ch m\u1EA1ch / HA:** Ch\xEAnh l\u1EC7ch huy\u1EBFt \xE1p **> 20 mmHg** ho\u1EB7c b\u1EA5t \u0111\u1ED1i x\u1EE9ng m\u1EA1ch gi\u1EEFa hai tay.",
          "**Suy tim / S\u1ED1c tim:** **T\u1EE5t huy\u1EBFt \xE1p**, ti\u1EBFng **T3**, ran \u1EA9m \u1EDF ph\u1ED5i (Pulmonary crackles).",
          "**TKMP \xE1p l\u1EF1c:** \u0110au ng\u1EF1c k\xE8m **t\u1EE5t huy\u1EBFt \xE1p**, **l\u1EC7ch kh\xED qu\u1EA3n**, **m\u1EA5t r\xEC r\xE0o ph\u1EBF nang m\u1ED9t b\xEAn**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p (ACS)**, **B\xF3c t\xE1ch \u0111\u1ED9ng m\u1EA1ch ch\u1EE7 c\u1EA5p**, **Thuy\xEAn t\u1EAFc ph\u1ED5i (PE)**, **Tr\xE0n kh\xED m\xE0ng ph\u1ED5i \xE1p l\u1EF1c**, **Ch\xE8n \xE9p tim c\u1EA5p**.",
          "**\u0110\u1ECBnh h\u01B0\u1EDBng CLS m\u0169i nh\u1ECDn:** ECG 12 chuy\u1EC3n \u0111\u1EA1o + Troponin cho ACS; **CT m\u1EA1ch m\xE1u c\xF3 c\u1EA3n quang (CTA)** khi nghi b\xF3c t\xE1ch \u0110MC ho\u1EB7c PE."
        ]
      },
      tags: ["Red flags", "\u0110au ng\u1EF1c", "Tim m\u1EA1ch", "ACS", "B\xF3c t\xE1ch \u0110MC", "PE"],
      synonyms: [
        "red flag",
        "co do",
        "dau nguc",
        "chest pain",
        "acs",
        "nhoi mau co tim",
        "boc tach dong mach chu",
        "xe rach",
        "thuyen tac phoi",
        "tran khi mang phoi ap luc",
        "chen ep tim"
      ]
    },
    {
      id: "redflag-upper-limb-pain",
      title: "Red Flags \u2014 \u0110au Chi Tr\xEAn / \u0110au Vai (Upper Limb Pain)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 C\u01A0 X\u01AF\u01A0NG KH\u1EDAP",
      badgeClass: "badge-danger",
      icon: "fa-hand",
      summary: "C\u1EDD \u0111\u1ECF \u0111au vai/tay \u0111e d\u1ECDa t\xEDnh m\u1EA1ng ho\u1EB7c m\u1EA5t chi: ACS, Thi\u1EBFu m\xE1u chi c\u1EA5p, DVT chi tr\xEAn, Vi\xEAm kh\u1EDBp nhi\u1EC5m khu\u1EA9n, Vi\xEAm c\xE2n m\u1EA1c ho\u1EA1i t\u1EED, U Pancoast.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Quy chi\u1EBFu m\u1EA1ch v\xE0nh:** \u0110au vai/tay k\xE8m **\u0111au ng\u1EF1c, kh\xF3 th\u1EDF, v\xE3 m\u1ED3 h\xF4i**, \u0111au t\u0103ng khi g\u1EAFng s\u1EE9c.",
          "**Thi\u1EBFu m\xE1u chi c\u1EA5p:** Tay \u0111au \u0111\u1ED9t ng\u1ED9t, **l\u1EA1nh, t\xE1i nh\u1EE3t, m\u1EA5t m\u1EA1ch**, t\xEA b\xEC/y\u1EBFu chi.",
          "**T\u1EAFc t\u0129nh m\u1EA1ch s\xE2u:** **Ph\xF9 c\u1EA3 tay, t\xEDm**, n\u1ED5i tu\u1EA7n ho\xE0n b\xE0ng h\u1EC7 \u1EDF vai/ng\u1EF1c.",
          "**Nhi\u1EC5m tr\xF9ng t\u1ED1i kh\u1EA9n:** **S\u01B0ng n\xF3ng \u0111\u1ECF m\u1ED9t kh\u1EDBp c\u1EA5p k\xE8m s\u1ED1t**; ho\u1EB7c **\u0111au d\u1EEF d\u1ED9i kh\xF4ng t\u01B0\u01A1ng x\u1EE9ng t\u1ED5n th\u01B0\u01A1ng da**, ho\u1EA1i t\u1EED lan nhanh.",
          "**Ch\xE8n \xE9p t\u1EE7y c\u1ED5:** **Y\u1EBFu c\u01A1 ti\u1EBFn tri\u1EC3n**, \u0111i l\u1EA1i kh\xF4ng v\u1EEFng, r\u1ED1i lo\u1EA1n c\u01A1 v\xF2ng.",
          "**H\u1ED9i ch\u1EE9ng Pancoast:** Ng\u01B0\u1EDDi **h\xFAt thu\u1ED1c l\xE1** \u0111au vai/tay, **teo c\u01A1 b\xE0n tay**, **h\u1ED9i ch\u1EE9ng Horner**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **H\u1ED9i ch\u1EE9ng v\xE0nh c\u1EA5p (ACS)**, **Thi\u1EBFu m\xE1u chi c\u1EA5p**, **Huy\u1EBFt kh\u1ED1i t\u0129nh m\u1EA1ch s\xE2u chi tr\xEAn (DVT)**, **Vi\xEAm kh\u1EDBp nhi\u1EC5m khu\u1EA9n**, **Vi\xEAm c\xE2n m\u1EA1c ho\u1EA1i t\u1EED**, **B\u1EC7nh l\xFD t\u1EE7y c\u1ED5**, **U \u0111\u1EC9nh ph\u1ED5i (Pancoast)**.",
          "**\u0110\u1ECBnh h\u01B0\u1EDBng CLS m\u0169i nh\u1ECDn:** Si\xEAu \xE2m Doppler m\u1EA1ch m\xE1u chi tr\xEAn khi nghi DVT ho\u1EB7c thi\u1EBFu m\xE1u chi c\u1EA5p."
        ]
      },
      tags: ["Red flags", "\u0110au vai", "\u0110au chi tr\xEAn", "Thi\u1EBFu m\xE1u chi c\u1EA5p", "Pancoast", "Vi\xEAm kh\u1EDBp nhi\u1EC5m khu\u1EA9n"],
      synonyms: [
        "red flag",
        "co do",
        "dau vai",
        "dau chi tren",
        "dau tay",
        "upper limb pain",
        "thieu mau chi cap",
        "dvt chi tren",
        "viem khop nhiem khuan",
        "viem can mac hoai tu",
        "tuy co",
        "pancoast",
        "horner"
      ]
    },
    {
      id: "redflag-dyspnea",
      title: "Red Flags \u2014 Kh\xF3 Th\u1EDF (Dyspnea)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 H\xD4 H\u1EA4P",
      badgeClass: "badge-danger",
      icon: "fa-lungs",
      summary: "D\u1EA5u hi\u1EC7u suy h\xF4 h\u1EA5p \u0111e d\u1ECDa ng\u1EEBng th\u1EDF, t\u1EAFc ngh\u1EBDn \u0111\u01B0\u1EDDng th\u1EDF tr\xEAn, thuy\xEAn t\u1EAFc ph\u1ED5i (PE), hen/COPD nguy k\u1ECBch v\xE0 ph\xF9 ph\u1ED5i c\u1EA5p.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Suy h\xF4 h\u1EA5p n\u1EB7ng:** Kh\xF3 th\u1EDF **l\xFAc ngh\u1EC9 m\u1EDBi xu\u1EA5t hi\u1EC7n**, **kh\xF4ng th\u1EC3 n\xF3i tr\u1ECDn c\xE2u**.",
          "**G\u1EAFng s\u1EE9c h\xF4 h\u1EA5p:** **Nh\u1ECBp th\u1EDF > 30 l\u1EA7n/ph\xFAt**, co k\xE9o c\u01A1 h\xF4 h\u1EA5p ph\u1EE5.",
          "**Thi\u1EBFu oxy / T\u0103ng CO\u2082:** **Gi\u1EA3m SpO\u2082 so v\u1EDBi n\u1EC1n**, **t\xEDm t\xE1i** (Cyanosis), **l\u01A1 m\u01A1 / l\xFA l\u1EABn** (Altered mental status).",
          "**Hen/COPD nguy k\u1ECBch:** **Ph\u1ED5i im l\u1EB7ng** (Silent chest), **m\u1EA1ch ngh\u1ECBch th\u01B0\u1EDDng** (Pulsus paradoxus).",
          "**T\u1EAFc \u0111\u01B0\u1EDDng th\u1EDF tr\xEAn:** **Th\u1EDF r\xEDt (Stridor)**, kh\xE0n ti\u1EBFng ti\u1EBFn tri\u1EC3n.",
          "**Nghi Thuy\xEAn t\u1EAFc ph\u1ED5i:** Kh\xF3 th\u1EDF n\u1EB7ng \u0111\u1ED9t ng\u1ED9t k\xE8m **\u0111au ng\u1EF1c ki\u1EC3u m\xE0ng ph\u1ED5i**, **ho ra m\xE1u**, **s\u01B0ng \u0111au m\u1ED9t ch\xE2n**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Suy h\xF4 h\u1EA5p c\u1EA5p**, **Thuy\xEAn t\u1EAFc ph\u1ED5i (PE)**, **T\u1EAFc ngh\u1EBDn \u0111\u01B0\u1EDDng th\u1EDF tr\xEAn**, **C\u01A1n hen / COPD \u0111\u1EE3t c\u1EA5p n\u1EB7ng**, **Suy tim c\u1EA5p / Ph\xF9 ph\u1ED5i c\u1EA5p**."
        ]
      },
      tags: ["Red flags", "Kh\xF3 th\u1EDF", "H\xF4 h\u1EA5p", "Suy h\xF4 h\u1EA5p", "PE", "Stridor", "Silent chest"],
      synonyms: [
        "red flag",
        "co do",
        "kho tho",
        "dyspnea",
        "suy ho hap",
        "phoi im lang",
        "silent chest",
        "stridor",
        "tho rit",
        "mach nghich thuong",
        "phu phoi cap",
        "thuyen tac phoi"
      ]
    },
    {
      id: "redflag-hemoptysis",
      title: "Red Flags \u2014 Ho Ra M\xE1u (Hemoptysis)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 H\xD4 H\u1EA4P",
      badgeClass: "badge-danger",
      icon: "fa-lungs-virus",
      summary: "Nh\u1EADn di\u1EC7n ho ra m\xE1u \u0111e d\u1ECDa t\xEDnh m\u1EA1ng, nguy c\u01A1 t\u1EAFc \u0111\u01B0\u1EDDng th\u1EDF do c\u1EE5c m\xE1u \u0111\xF4ng, ung th\u01B0 ph\u1ED5i, t\u1ED5n th\u01B0\u01A1ng \u0110M ph\u1ED5i v\xE0 h\u1ED9i ch\u1EE9ng ph\u1ED5i \u2013 th\u1EADn.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Nguy c\u01A1 \u0111\u01B0\u1EDDng th\u1EDF / h\xF4 h\u1EA5p:** **C\u1EA7n th\u1EDF m\xE1y** ngay khi nh\u1EADp vi\u1EC7n; **m\xE1u/c\u1EE5c m\xE1u \u0111\xF4ng g\xE2y t\u1EAFc ngh\u1EBDn \u0111\u01B0\u1EDDng th\u1EDF**.",
          "**R\u1ED1i lo\u1EA1n huy\u1EBFt \u0111\u1ED9ng:** Ho ra m\xE1u k\xE8m **t\u1EE5t huy\u1EBFt \xE1p, nh\u1ECBp nhanh, gi\u1EA3m t\u01B0\u1EDBi m\xE1u**.",
          "**T\u1ED5n th\u01B0\u01A1ng ph\u1ED5i lan r\u1ED9ng:** X-quang t\u1ED5n th\u01B0\u01A1ng **> 1 v\xF9ng ph\u1EA7n t\u01B0 ph\u1ED5i**; **xu\u1EA5t huy\u1EBFt ph\u1EBF nang lan t\u1ECFa (DAH)**.",
          "**C\u01A1 \u0111\u1ECBa ti\xEAn l\u01B0\u1EE3ng x\u1EA5u:** Ti\u1EC1n s\u1EED **ung th\u01B0 ph\u1ED5i**, nhi\u1EC5m n\u1EA5m **Aspergillosis ph\u1ED5i**, r\u1ED1i lo\u1EA1n s\u1EED d\u1EE5ng **r\u01B0\u1EE3u m\u1EA1n t\xEDnh**.",
          "**T\u1ED5n th\u01B0\u01A1ng \u0111a c\u01A1 quan:** Ho ra m\xE1u ph\u1ED1i h\u1EE3p **suy th\u1EADn, ti\u1EC3u m\xE1u**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Ho ra m\xE1u \u0111e d\u1ECDa t\xEDnh m\u1EA1ng**, **Ung th\u01B0 ph\u1ED5i**, **T\u1ED5n th\u01B0\u01A1ng \u0111\u1ED9ng m\u1EA1ch ph\u1ED5i (Pulmonary artery erosion)**, **H\u1ED9i ch\u1EE9ng ph\u1ED5i \u2013 th\u1EADn** (GPA, Anti-GBM)."
        ]
      },
      tags: ["Red flags", "Ho ra m\xE1u", "H\xF4 h\u1EA5p", "DAH", "Ung th\u01B0 ph\u1ED5i", "Ph\u1ED5i - th\u1EADn"],
      synonyms: [
        "red flag",
        "co do",
        "ho ra mau",
        "hemoptysis",
        "xuat huyet phe nang",
        "dah",
        "aspergillosis",
        "ung thu phoi",
        "hoi chung phoi than",
        "anti gbm",
        "gpa"
      ]
    },
    {
      id: "redflag-syncope",
      title: "Red Flags \u2014 Ng\u1EA5t (Syncope)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 TIM M\u1EA0CH",
      badgeClass: "badge-danger",
      icon: "fa-heart-circle-bolt",
      summary: "Ph\xE2n bi\u1EC7t ng\u1EA5t ph\u1EA3n x\u1EA1 l\xE0nh t\xEDnh v\u1EDBi ng\u1EA5t do tim m\u1EA1ch nguy c\u01A1 \u0111\u1ED9t t\u1EED, thuy\xEAn t\u1EAFc ph\u1ED5i v\xE0 b\xF3c t\xE1ch \u0111\u1ED9ng m\u1EA1ch ch\u1EE7.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**Ho\xE0n c\u1EA3nh b\xE1o \u0111\u1ED9ng:** Ng\u1EA5t x\u1EA3y ra **trong l\xFAc \u0111ang g\u1EAFng s\u1EE9c** ho\u1EB7c **\u1EDF t\u01B0 th\u1EBF n\u1EB1m** (Supine syncope).",
          "**Tri\u1EC7u ch\u1EE9ng tim ph\u1ED5i \u0111i k\xE8m:** Ng\u1EA5t k\xE8m **\u0111au ng\u1EF1c, kh\xF3 th\u1EDF** ho\u1EB7c **h\u1ED3i h\u1ED9p \u0111\xE1nh tr\u1ED1ng ng\u1EF1c**.",
          "**Ti\u1EC1n s\u1EED nguy c\u01A1 cao:** Ti\u1EC1n s\u1EED **b\u1EC7nh tim th\u1EF1c th\u1EC3** ho\u1EB7c **gia \u0111\xECnh c\xF3 ng\u01B0\u1EDDi \u0111\u1ED9t t\u1EED** (SCD).",
          "**C\u1EADn l\xE2m s\xE0ng b\xE1o \u0111\u1ED9ng:** **B\u1EA5t th\u01B0\u1EDDng tr\xEAn \u0111i\u1EC7n t\xE2m \u0111\u1ED3 (Abnormal ECG)**."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Ng\u1EA5t do nguy\xEAn nh\xE2n tim m\u1EA1ch** (lo\u1EA1n nh\u1ECBp tim nguy hi\u1EC3m, h\u1EB9p van \u0110MC, b\u1EC7nh c\u01A1 tim ph\xEC \u0111\u1EA1i), **Thuy\xEAn t\u1EAFc ph\u1ED5i (PE)**, **B\xF3c t\xE1ch \u0111\u1ED9ng m\u1EA1ch ch\u1EE7**."
        ]
      },
      tags: ["Red flags", "Ng\u1EA5t", "Tim m\u1EA1ch", "Lo\u1EA1n nh\u1ECBp", "\u0110\u1ED9t t\u1EED", "ECG"],
      synonyms: [
        "red flag",
        "co do",
        "ngat",
        "syncope",
        "ngat gang suc",
        "tu the nam",
        "dot tu",
        "loan nhip",
        "hep van dmc",
        "benh co tim phi dai"
      ]
    },
    {
      id: "redflag-weight-changes",
      title: "Red Flags \u2014 Thay \u0110\u1ED5i C\xE2n N\u1EB7ng / Th\u1EEBa C\xE2n (Weight Changes)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 N\u1ED8I TI\u1EBET & CHUY\u1EC2N H\xD3A",
      badgeClass: "badge-danger",
      icon: "fa-weight-scale",
      summary: "C\u1EDD \u0111\u1ECF t\u0103ng c\xE2n nhanh do \u1EE9 d\u1ECBch/Cushing/tuy\u1EBFn y\xEAn v\xE0 s\u1EE5t c\xE2n nhanh do b\u1EC7nh \xE1c t\xEDnh ti\u1EC1m \u1EA9n ho\u1EB7c lao/nhi\u1EC5m tr\xF9ng h\u1EC7 th\u1ED1ng.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**\u1EE8 d\u1ECBch c\u1EA5p:** **T\u0103ng c\xE2n nhanh** k\xE8m **ph\xF9, kh\xF3 th\u1EDF, b\xE1ng b\u1EE5ng, ti\u1EC3u \xEDt**.",
          "**Nghi Cushing:** **R\u1EA1n da t\xEDm r\u1ED9ng (> 1 cm)**, d\u1EC5 b\u1EA7m t\xEDm, y\u1EBFu c\u01A1 g\u1ED1c chi, THA & t\u0103ng \u0111\u01B0\u1EDDng huy\u1EBFt m\u1EDBi xu\u1EA5t hi\u1EC7n.",
          "**T\u1ED5n th\u01B0\u01A1ng h\u1EA1 \u0111\u1ED3i \u2013 tuy\u1EBFn y\xEAn:** Nh\u1EE9c \u0111\u1EA7u, **gi\u1EA3m th\u1ECB tr\u01B0\u1EDDng**, **ti\u1EBFt s\u1EEFa**, \u0103n kh\xF4ng ki\u1EC3m so\xE1t m\u1EDBi xu\u1EA5t hi\u1EC7n.",
          "**S\u1EE5t c\xE2n b\xE1o \u0111\u1ED9ng:** S\u1EE5t **> 10% trong 6 th\xE1ng** ho\u1EB7c **> 5% trong 1 th\xE1ng**, ho\u1EB7c **BMI < 16 kg/m\xB2**.",
          "**H\u1ED9i ch\u1EE9ng B / \xC1c t\xEDnh / Lao:** **S\u1ED1t k\xE9o d\xE0i**, \u0111\u1ED5 m\u1ED3 h\xF4i \u0111\xEAm, ho k\xE9o d\xE0i, ho ra m\xE1u.",
          "**B\xE1o \u0111\u1ED9ng ti\xEAu h\xF3a:** **Nu\u1ED1t kh\xF3 ti\u1EBFn tri\u1EC3n**, n\xF4n k\xE9o d\xE0i, xu\u1EA5t huy\u1EBFt ti\xEAu h\xF3a, thi\u1EBFu m\xE1u thi\u1EBFu s\u1EAFt."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **\u1EE8 d\u1ECBch c\u1EA5p** (suy tim/suy th\u1EADn/x\u01A1 gan), **H\u1ED9i ch\u1EE9ng Cushing**, **T\u1ED5n th\u01B0\u01A1ng v\xF9ng d\u01B0\u1EDBi \u0111\u1ED3i \u2013 tuy\u1EBFn y\xEAn**, **B\u1EC7nh l\xFD \xE1c t\xEDnh ti\u1EC1m \u1EA9n**, **Lao / Nhi\u1EC5m tr\xF9ng h\u1EC7 th\u1ED1ng**."
        ]
      },
      tags: ["Red flags", "C\xE2n n\u1EB7ng", "S\u1EE5t c\xE2n", "Cushing", "\u1EE8 d\u1ECBch", "\xC1c t\xEDnh"],
      synonyms: [
        "red flag",
        "co do",
        "thay doi can nang",
        "sut can",
        "tang can",
        "thua can",
        "cushing",
        "ran da tim",
        "u dich",
        "tuyen yen",
        "ac tinh",
        "lao"
      ]
    },
    {
      id: "redflag-kidney-proteinuria",
      title: "Red Flags \u2014 B\u1EC7nh L\xFD Th\u1EADn / \u0110\u1EA1m Ni\u1EC7u (Proteinuria / Kidney)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 TH\u1EACN \u2013 TI\u1EBET NI\u1EC6U",
      badgeClass: "badge-danger",
      icon: "fa-vial-virus",
      summary: "C\u1EDD \u0111\u1ECF \u0111\u1EA1m ni\u1EC7u c\u1EA7n sinh thi\u1EBFt/x\u1EED tr\xED chuy\xEAn khoa kh\u1EA9n: Vi\xEAm c\u1EA7u th\u1EADn ti\u1EBFn tri\u1EC3n nhanh (RPGN), \u0110a u t\u1EE7y x\u01B0\u01A1ng v\xE0 Ti\u1EC1n s\u1EA3n gi\u1EADt.",
      details: {
        firstLine: "\u{1F6A9} D\u1EA5u hi\u1EC7u C\u1EDD \u0111\u1ECF (Alarm Features):",
        dosing: [
          "**T\u1ED5n th\u01B0\u01A1ng th\u1EADn ti\u1EBFn tri\u1EC3n:** **Protein ni\u1EC7u nhi\u1EC1u** k\xE8m **t\u1ED5n th\u01B0\u01A1ng th\u1EADn c\u1EA5p (AKI)** ho\u1EB7c **eGFR gi\u1EA3m nhanh**.",
          "**C\u1EB7n l\u1EAFng ho\u1EA1t \u0111\u1ED9ng:** Protein ni\u1EC7u k\xE8m **tr\u1EE5 h\u1ED3ng c\u1EA7u (RBC casts)**, c\u1EB7n l\u1EAFng n\u01B0\u1EDBc ti\u1EC3u ho\u1EA1t \u0111\u1ED9ng.",
          "**Th\u1EADn h\u01B0 ng\u01B0\u1EDDi l\u1EDBn:** **H\u1ED9i ch\u1EE9ng th\u1EADn h\u01B0 m\u1EDBi xu\u1EA5t hi\u1EC7n** \u1EDF ng\u01B0\u1EDDi l\u1EDBn.",
          "**Bi\u1EBFn ch\u1EE9ng n\u1EB7ng:** Protein ni\u1EC7u k\xE8m **t\u0103ng huy\u1EBFt \xE1p n\u1EB7ng**, **ph\xF9 ph\u1ED5i** ho\u1EB7c **huy\u1EBFt kh\u1ED1i**.",
          "**B\u1EA5t t\u01B0\u01A1ng x\u1EE9ng \u0111\u1EA1m/albumin (CRAB):** **Protein ni\u1EC7u to\xE0n ph\u1EA7n cao kh\xF4ng t\u01B0\u01A1ng x\u1EE9ng albumin ni\u1EC7u**, k\xE8m thi\u1EBFu m\xE1u, t\u0103ng calci m\xE1u, \u0111au x\u01B0\u01A1ng ho\u1EB7c suy th\u1EADn."
        ],
        secondary: [
          "**B\u1EC7nh l\xFD c\u1EA7n lo\u1EA1i tr\u1EEB:** **Vi\xEAm c\u1EA7u th\u1EADn ti\u1EBFn tri\u1EC3n nhanh (RPGN)**, **\u0110a u t\u1EE7y x\u01B0\u01A1ng / B\u1EC7nh l\xFD t\u01B0\u01A1ng b\xE0o**, **Ti\u1EC1n s\u1EA3n gi\u1EADt \u1EDF thai ph\u1EE5**."
        ]
      },
      tags: ["Red flags", "Th\u1EADn", "\u0110\u1EA1m ni\u1EC7u", "Protein ni\u1EC7u", "RPGN", "\u0110a u t\u1EE7y x\u01B0\u01A1ng"],
      synonyms: [
        "red flag",
        "co do",
        "benh ly than",
        "dam nieu",
        "protein nieu",
        "proteinuria",
        "rpgn",
        "tru hong cau",
        "than hu",
        "da u tuy xuong",
        "tien san giat",
        "aki"
      ]
    },
    {
      id: "redflag-clinical-reasoning",
      title: "3 Nguy\xEAn T\u1EAFc Bi\u1EC7n Lu\u1EADn L\xE2m S\xE0ng V\u1EDBi C\u1EDD \u0110\u1ECF (Red Flags)",
      category: "Red flags",
      badge: "RED FLAGS \u2022 T\u01AF DUY L\xC2M S\xC0NG",
      badgeClass: "badge-warning",
      icon: "fa-lightbulb",
      summary: "Khung t\u01B0 duy \u1EE9ng d\u1EE5ng C\u1EDD \u0111\u1ECF t\u1EA1i gi\u01B0\u1EDDng b\u1EC7nh: \u0110i\u1EC3m r\u1EBD quy\u1EBFt \u0111\u1ECBnh, t\xEDch h\u1EE3p t\u1ED5 h\u1EE3p tri\u1EC7u ch\u1EE9ng v\xE0 tr\xE1nh b\u1EABy ch\u1EE5p chi\u1EBFu tr\xE0n lan.",
      details: {
        firstLine: "3 nguy\xEAn t\u1EAFc c\u1ED1t l\xF5i khi ph\xE1t hi\u1EC7n C\u1EDD \u0111\u1ECF:",
        dosing: [
          "**1. \u0110i\u1EC3m r\u1EBD quy\u1EBFt \u0111\u1ECBnh (Decision Point):** Ch\u1EC9 c\u1EA7n **1 c\u1EDD \u0111\u1ECF** \u0111\xE3 l\xE0m thay \u0111\u1ED5i x\xE1c su\u1EA5t ti\u1EC1n nghi\u1EC7m (pre-test probability) \u2192 chuy\u1EC3n ngay t\u1EEB \u0111i\u1EC1u tr\u1ECB tri\u1EC7u ch\u1EE9ng sang t\u1EA7m so\xE1t t\u1ED5n th\u01B0\u01A1ng th\u1EF1c th\u1EC3 kh\u1EA9n c\u1EA5p.",
          "**2. Gi\xE1 tr\u1ECB t\xEDch h\u1EE3p t\u1ED5 h\u1EE3p tri\u1EC7u ch\u1EE9ng:** M\u1ED9t s\u1ED1 d\u1EA5u \u0111\u01A1n \u0111\u1ED9c (nh\u01B0 ti\u1EC1n s\u1EED ung th\u01B0) c\xF3 gi\xE1 tr\u1ECB d\u1EF1 b\xE1o r\u1EA5t cao; nh\u01B0ng v\u1EDBi g\xE3y \u0111\u1ED1t s\u1ED1ng/nhi\u1EC5m tr\xF9ng c\u1ED9t s\u1ED1ng c\u1EA7n ph\u1ED1i h\u1EE3p **tu\u1ED5i + corticoid/c\u01A1 \u0111\u1ECBa + tri\u1EC7u ch\u1EE9ng to\xE0n th\xE2n** \u0111\u1EC3 t\u1ED1i \u01B0u \u0111\u1ED9 nh\u1EA1y v\xE0 \u0111\u1ED9 \u0111\u1EB7c hi\u1EC7u.",
          '**3. Tr\xE1nh b\u1EABy "Ch\u1EE5p chi\u1EBFu tr\xE0n lan":** Ph\xE1t hi\u1EC7n c\u1EDD \u0111\u1ECF ph\u1EA3i \u0111\u1ECBnh h\u01B0\u1EDBng ch\xEDnh x\xE1c **b\u1EC7nh l\xFD m\u1EE5c ti\xEAu** \u0111\u1EC3 ch\u1ECDn CLS m\u0169i nh\u1ECDn \u2014 tr\xE1nh l\u1EA1m d\u1EE5ng h\xECnh \u1EA3nh h\u1ECDc kh\xF4ng \u0111\u1ECBnh h\u01B0\u1EDBng l\xE0m m\u1EA5t "th\u1EDDi gian v\xE0ng".'
        ],
        secondary: [
          "**V\xED d\u1EE5 ch\u1ECDn CLS m\u0169i nh\u1ECDn:** **MRI th\u1EAFt l\u01B0ng kh\u1EA9n** cho H\u1ED9i ch\u1EE9ng ch\xF9m \u0111u\xF4i ng\u1EF1a \u2022 **CT m\u1EA1ch m\xE1u c\u1EA3n quang (CTA)** cho B\xF3c t\xE1ch \u0110MC \u2022 **Si\xEAu \xE2m Doppler** cho Huy\u1EBFt kh\u1ED1i t\u0129nh m\u1EA1ch."
        ]
      },
      tags: ["Red flags", "Bi\u1EC7n lu\u1EADn l\xE2m s\xE0ng", "Decision point", "T\u01B0 duy l\xE2m s\xE0ng", "CLS m\u0169i nh\u1ECDn"],
      synonyms: [
        "red flag",
        "co do",
        "nguyen tac",
        "bien luan lam sang",
        "decision point",
        "diem re quyet dinh",
        "chup chieu tran lan"
      ]
    }
  ];

  // src/components/clinical-cheatsheets-engine.ts
  function normalizeVi(str) {
    return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9+/.%\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function escapeHtml(str) {
    return (str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function applyInlineBold(html) {
    return html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function stripInlineBold(text) {
    return (text || "").replace(/\*\*/g, "");
  }
  function highlightMatch(text, rawQuery) {
    const safe = escapeHtml(text);
    const q = rawQuery.trim();
    if (!q || q.length < 2) return applyInlineBold(safe);
    const normText = normalizeVi(text);
    const normQ = normalizeVi(q);
    if (!normQ) return applyInlineBold(safe);
    try {
      const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escapedQ})`, "gi");
      if (re.test(safe)) {
        return applyInlineBold(safe.replace(re, '<mark class="cs-hl">$1</mark>'));
      }
    } catch (e) {
    }
    if (normText.includes(normQ)) {
      const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
      let out = safe;
      tokens.forEach((tok) => {
        try {
          const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          out = out.replace(new RegExp(`(${esc})`, "gi"), '<mark class="cs-hl">$1</mark>');
        } catch (e) {
        }
      });
      return applyInlineBold(out);
    }
    return applyInlineBold(safe);
  }
  function copyToClipboard(text, btn, doneLabel = "\u0110\xE3 ch\xE9p") {
    const finish = () => {
      if (!btn) return;
      const orig = btn.innerHTML;
      btn.classList.add("copied");
      btn.innerHTML = `<i class="fa-solid fa-check"></i> <span>${doneLabel}</span>`;
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = orig;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(() => {
        fallbackCopy(text);
        finish();
      });
    } else {
      fallbackCopy(text);
      finish();
    }
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {
    }
    document.body.removeChild(ta);
  }
  var timerStates = /* @__PURE__ */ new Map();
  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }
  function nowTimeStr() {
    const d = /* @__PURE__ */ new Date();
    return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  }
  function renderTimerHtml(item) {
    if (!item.timerPresets || item.timerPresets.length === 0) return "";
    let st = timerStates.get(item.id);
    if (!st) {
      st = {
        remaining: item.timerPresets[0].seconds,
        duration: item.timerPresets[0].seconds,
        running: false,
        label: item.timerPresets[0].eventLabel || item.timerPresets[0].label,
        intervalId: null,
        logs: []
      };
      timerStates.set(item.id, st);
    }
    const presetsHtml = item.timerPresets.map(
      (p, idx) => `<button type="button" class="cs-timer-preset ${st.duration === p.seconds ? "active" : ""}" data-timer-id="${item.id}" data-preset-idx="${idx}">${p.label}</button>`
    ).join("");
    const logsHtml = st.logs.length ? `<div class="cs-timer-logs">${st.logs.map((l) => `<div class="cs-timer-log-line">${escapeHtml(l)}</div>`).join("")}</div>` : "";
    return `
    <div class="cs-timer-box ${st.running ? "running" : ""} ${st.remaining === 0 ? "expired" : ""}" data-timer-box="${item.id}">
      <div class="cs-timer-top">
        <span class="cs-timer-title"><i class="fa-solid fa-stopwatch"></i> \u0110\u1ED3ng h\u1ED3 C\u1EA5p c\u1EE9u</span>
        <div class="cs-timer-presets">${presetsHtml}</div>
      </div>
      <div class="cs-timer-main">
        <span class="cs-timer-display" data-timer-display="${item.id}">${formatMMSS(st.remaining)}</span>
        <div class="cs-timer-actions">
          <button type="button" class="cs-tbtn cs-tbtn-start" data-timer-action="toggle" data-timer-id="${item.id}">
            <i class="fa-solid ${st.running ? "fa-pause" : "fa-play"}"></i> ${st.running ? "T\u1EA1m d\u1EEBng" : "B\u1EAFt \u0111\u1EA7u"}
          </button>
          <button type="button" class="cs-tbtn" data-timer-action="reset" data-timer-id="${item.id}" title="\u0110\u1EB7t l\u1EA1i">
            <i class="fa-solid fa-rotate-left"></i>
          </button>
          <button type="button" class="cs-tbtn" data-timer-action="log" data-timer-id="${item.id}" title="Ghi m\u1ED1c th\u1EDDi gian v\xE0o nh\u1EADt k\xFD">
            <i class="fa-solid fa-bookmark"></i> + M\u1ED1c
          </button>
          ${st.logs.length ? `<button type="button" class="cs-tbtn" data-timer-action="copy-log" data-timer-id="${item.id}" title="Ch\xE9p nh\u1EADt k\xFD"><i class="fa-regular fa-copy"></i></button>` : ""}
        </div>
      </div>
      ${logsHtml}
    </div>
  `;
  }
  function renderMiniCalcHtml(item) {
    var _a;
    const id = item.id;
    switch (item.calcType) {
      case "bmi":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="bmi">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>C\xE2n n\u1EB7ng (kg)</span><input type="number" step="0.5" min="1" max="300" data-k="w" value="62" /></label>
            <label class="cs-field"><span>Chi\u1EC1u cao (cm)</span><input type="number" step="1" min="50" max="230" data-k="h" value="165" /></label>
            <label class="cs-field"><span>Gi\u1EDBi t\xEDnh</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">N\u1EEF</option></select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "crcl":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="crcl">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Tu\u1ED5i</span><input type="number" min="18" max="120" data-k="age" value="65" /></label>
            <label class="cs-field"><span>Gi\u1EDBi</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">N\u1EEF</option></select>
            </label>
            <label class="cs-field"><span>C\xE2n n\u1EB7ng (kg)</span><input type="number" step="0.5" min="20" max="250" data-k="w" value="60" /></label>
            <label class="cs-field"><span>Creatinine</span>
              <div class="cs-input-unit">
                <input type="number" step="0.1" min="0.1" data-k="scr" value="110" />
                <select data-k="unit"><option value="umol">\xB5mol/L</option><option value="mg">mg/dL</option></select>
              </div>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "egfr":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="egfr">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Tu\u1ED5i</span><input type="number" min="18" max="120" data-k="age" value="65" /></label>
            <label class="cs-field"><span>Gi\u1EDBi</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">N\u1EEF</option></select>
            </label>
            <label class="cs-field cs-field-wide"><span>Creatinine huy\u1EBFt thanh</span>
              <div class="cs-input-unit">
                <input type="number" step="0.1" min="0.1" data-k="scr" value="110" />
                <select data-k="unit"><option value="umol">\xB5mol/L</option><option value="mg">mg/dL</option></select>
              </div>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "unit":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="unit">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Ph\xE9p quy \u0111\u1ED5i / Hi\u1EC7u ch\u1EC9nh</span>
              <select data-k="mode">
                <option value="scr">Creatinine (\xB5mol/L \u2194 mg/dL)</option>
                <option value="glu">Glucose (mmol/L \u2194 mg/dL)</option>
                <option value="bili">Bilirubin (\xB5mol/L \u2194 mg/dL)</option>
                <option value="ca">Calci hi\u1EC7u ch\u1EC9nh theo Albumin</option>
                <option value="na">Natri hi\u1EC7u ch\u1EC9nh theo Glucose</option>
              </select>
            </label>
            <label class="cs-field" data-u-wrap="v1"><span data-u-lbl="v1">Gi\xE1 tr\u1ECB (\xB5mol/L)</span><input type="number" step="0.1" data-k="v1" value="110" /></label>
            <label class="cs-field" data-u-wrap="v2" style="display:none;"><span data-u-lbl="v2">Albumin (g/L)</span><input type="number" step="0.5" data-k="v2" value="30" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "fluid":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="fluid">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>C\xE2n n\u1EB7ng (kg)</span><input type="number" step="0.5" min="1" max="200" data-k="w" value="60" /></label>
            <label class="cs-field"><span>%TBSA b\u1ECFng (t\xF9y ch\u1ECDn)</span><input type="number" step="1" min="0" max="100" data-k="tbsa" value="0" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "vasopressor": {
        const cfg = item.calcConfig || {};
        const presets = cfg.presets || [];
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="vasopressor">
          ${presets.length ? `<div class="cs-preset-row">${presets.map(
          (p, i) => `<button type="button" class="cs-preset-chip ${i === 0 ? "active" : ""}" data-vp-mg="${p.mg}" data-vp-vol="${p.vol}">${p.label}</button>`
        ).join("")}</div>` : ""}
          <div class="cs-calc-grid">
            <label class="cs-field"><span>C\xE2n n\u1EB7ng (kg)</span><input type="number" step="1" min="3" max="200" data-k="w" value="60" /></label>
            <label class="cs-field"><span>L\u01B0\u1EE3ng thu\u1ED1c (mg)</span><input type="number" step="0.5" min="0.5" data-k="mg" value="${cfg.defaultMg || 4}" /></label>
            <label class="cs-field"><span>Th\u1EC3 t\xEDch pha (mL)</span><input type="number" step="1" min="10" data-k="vol" value="${cfg.defaultVol || 50}" /></label>
            <label class="cs-field"><span>Li\u1EC1u \u0111\xEDch (mcg/kg/p)</span><input type="number" step="0.05" min="0.01" data-k="dose" value="${cfg.defaultDose || 0.1}" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      }
      case "peds":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="peds">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>C\xE2n n\u1EB7ng c\u1EE7a tr\u1EBB (kg)</span><input type="number" step="0.5" min="2" max="70" data-k="w" value="15" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "weight-bolus":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="weight-bolus" data-wb-mode="${((_a = item.calcConfig) == null ? void 0 : _a.mode) || "sepsis"}">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>C\xE2n n\u1EB7ng b\u1EC7nh nh\xE2n (kg)</span><input type="number" step="1" min="3" max="200" data-k="w" value="60" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "rtpa":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="rtpa">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>C\xE2n n\u1EB7ng b\u1EC7nh nh\xE2n (kg)</span><input type="number" step="1" min="30" max="200" data-k="w" value="65" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "insulin":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="insulin">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>C\xE2n n\u1EB7ng b\u1EC7nh nh\xE2n (kg) \u2014 Pha chu\u1EA9n 1 UI/mL</span><input type="number" step="1" min="10" max="200" data-k="w" value="60" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "qsofa":
        return renderCheckboxCalc(id, "qsofa", [
          { k: "rr", pts: 1, label: "Nh\u1ECBp th\u1EDF \u2265 22 l\u1EA7n/ph\xFAt (+1)" },
          { k: "gcs", pts: 1, label: "Thay \u0111\u1ED5i tri gi\xE1c / GCS < 15 (+1)" },
          { k: "sbp", pts: 1, label: "Huy\u1EBFt \xE1p t\xE2m thu \u2264 100 mmHg (+1)" }
        ]);
      case "curb65":
        return renderCheckboxCalc(id, "curb65", [
          { k: "c", pts: 1, label: "C \u2014 L\xFA l\u1EABn m\u1EDBi xu\u1EA5t hi\u1EC7n (+1)" },
          { k: "u", pts: 1, label: "U \u2014 Urea > 7 mmol/L (BUN > 19 mg/dL) (+1)" },
          { k: "r", pts: 1, label: "R \u2014 Nh\u1ECBp th\u1EDF \u2265 30 l\u1EA7n/ph\xFAt (+1)" },
          { k: "b", pts: 1, label: "B \u2014 HATT < 90 ho\u1EB7c HATTr \u2264 60 mmHg (+1)" },
          { k: "65", pts: 1, label: "65 \u2014 Tu\u1ED5i \u2265 65 (+1)" }
        ]);
      case "sirs":
        return renderCheckboxCalc(id, "sirs", [
          { k: "t", pts: 1, label: "Th\xE2n nhi\u1EC7t > 38.0\xB0C ho\u1EB7c < 36.0\xB0C (+1)" },
          { k: "hr", pts: 1, label: "Nh\u1ECBp tim > 90 l\u1EA7n/ph\xFAt (+1)" },
          { k: "rr", pts: 1, label: "Nh\u1ECBp th\u1EDF > 20 l\u1EA7n/p ho\u1EB7c PaCO\u2082 < 32 mmHg (+1)" },
          { k: "wbc", pts: 1, label: "WBC > 12 ho\u1EB7c < 4 G/L ho\u1EB7c > 10% bands (+1)" }
        ]);
      case "cha2ds2":
        return renderCheckboxCalc(id, "cha2ds2", [
          { k: "c", pts: 1, label: "C \u2014 Suy tim sung huy\u1EBFt (+1)" },
          { k: "h", pts: 1, label: "H \u2014 T\u0103ng huy\u1EBFt \xE1p (+1)" },
          { k: "a75", pts: 2, label: "A\u2082 \u2014 Tu\u1ED5i \u2265 75 (+2)" },
          { k: "d", pts: 1, label: "D \u2014 \u0110\xE1i th\xE1o \u0111\u01B0\u1EDDng (+1)" },
          { k: "s", pts: 2, label: "S\u2082 \u2014 Ti\u1EC1n s\u1EED \u0110\u1ED9t qu\u1EF5 / TIA / Thuy\xEAn t\u1EAFc (+2)" },
          { k: "v", pts: 1, label: "V \u2014 B\u1EC7nh m\u1EA1ch m\xE1u (NMCT c\u0169, PAD, \u0110MC) (+1)" },
          { k: "a65", pts: 1, label: "A \u2014 Tu\u1ED5i 65 \u2013 74 (+1)" },
          { k: "sc", pts: 1, label: "Sc \u2014 Gi\u1EDBi N\u1EEF (+1)" }
        ]);
      case "gcs":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="gcs">
          <div class="cs-calc-grid cs-calc-grid-1">
            <label class="cs-field"><span>M\u1EAFt (E: 1\u20134)</span>
              <select data-k="e">
                <option value="4" selected>4 \u2014 M\u1EDF m\u1EAFt t\u1EF1 nhi\xEAn</option>
                <option value="3">3 \u2014 M\u1EDF m\u1EAFt khi g\u1ECDi</option>
                <option value="2">2 \u2014 M\u1EDF m\u1EAFt khi k\xEDch th\xEDch \u0111au</option>
                <option value="1">1 \u2014 Kh\xF4ng m\u1EDF m\u1EAFt</option>
              </select>
            </label>
            <label class="cs-field"><span>L\u1EDDi n\xF3i (V: 1\u20135)</span>
              <select data-k="v">
                <option value="5" selected>5 \u2014 Tr\u1EA3 l\u1EDDi \u0111\xFAng, \u0111\u1ECBnh h\u01B0\u1EDBng t\u1ED1t</option>
                <option value="4">4 \u2014 N\xF3i l\u1EABn l\u1ED9n, m\u1EA5t \u0111\u1ECBnh h\u01B0\u1EDBng</option>
                <option value="3">3 \u2014 D\xF9ng t\u1EEB kh\xF4ng ph\xF9 h\u1EE3p</option>
                <option value="2">2 \u2014 Ph\xE1t \xE2m v\xF4 ngh\u0129a / r\xEAn r\u1EC9</option>
                <option value="1">1 \u2014 Kh\xF4ng \u0111\xE1p \u1EE9ng l\u1EDDi n\xF3i</option>
              </select>
            </label>
            <label class="cs-field"><span>V\u1EADn \u0111\u1ED9ng (M: 1\u20136)</span>
              <select data-k="m">
                <option value="6" selected>6 \u2014 L\xE0m theo y l\u1EC7nh ch\xEDnh x\xE1c</option>
                <option value="5">5 \u2014 G\u1EA1t \u0111\xFAng v\u1ECB tr\xED k\xEDch th\xEDch \u0111au</option>
                <option value="4">4 \u2014 Co chi r\xFAt l\u1EA1i khi \u0111au</option>
                <option value="3">3 \u2014 G\u1EA5p c\u1EE9ng m\u1EA5t v\u1ECF</option>
                <option value="2">2 \u2014 Du\u1ED7i c\u1EE9ng m\u1EA5t n\xE3o</option>
                <option value="1">1 \u2014 Kh\xF4ng \u0111\xE1p \u1EE9ng v\u1EADn \u0111\u1ED9ng</option>
              </select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "news2":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="news2">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Nh\u1ECBp th\u1EDF (/p)</span>
              <select data-k="rr">
                <option value="0" selected>12\u201320 (0\u0111)</option>
                <option value="1">9\u201311 (+1)</option>
                <option value="2">21\u201324 (+2)</option>
                <option value="3">\u2264 8 ho\u1EB7c \u2265 25 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>SpO2 (%)</span>
              <select data-k="spo2">
                <option value="0" selected>\u2265 96% (0\u0111)</option>
                <option value="1">94\u201395% (+1)</option>
                <option value="2">92\u201393% (+2)</option>
                <option value="3">\u2264 91% (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>Th\u1EDF Oxy</span>
              <select data-k="o2">
                <option value="0" selected>Kh\xED tr\u1EDDi (0\u0111)</option>
                <option value="2">C\xF3 Oxy h\u1ED7 tr\u1EE3 (+2)</option>
              </select>
            </label>
            <label class="cs-field"><span>HATT (mmHg)</span>
              <select data-k="sbp">
                <option value="0" selected>111\u2013219 (0\u0111)</option>
                <option value="1">101\u2013110 (+1)</option>
                <option value="2">91\u2013100 (+2)</option>
                <option value="3">\u2264 90 ho\u1EB7c \u2265 220 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>M\u1EA1ch (/p)</span>
              <select data-k="hr">
                <option value="0" selected>51\u201390 (0\u0111)</option>
                <option value="1">41\u201350 / 91\u2013110 (+1)</option>
                <option value="2">111\u2013130 (+2)</option>
                <option value="3">\u2264 40 ho\u1EB7c \u2265 131 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>Tri gi\xE1c (ACVPU)</span>
              <select data-k="avpu">
                <option value="0" selected>T\u1EC9nh t\xE1o A (0\u0111)</option>
                <option value="3">L\u1EABn / V / P / U (+3)</option>
              </select>
            </label>
            <label class="cs-field cs-field-wide"><span>Th\xE2n nhi\u1EC7t (\xB0C)</span>
              <select data-k="temp">
                <option value="0" selected>36.1\u201338.0 (0\u0111)</option>
                <option value="1">35.1\u201336.0 / 38.1\u201339.0 (+1)</option>
                <option value="2">\u2265 39.1 (+2)</option>
                <option value="3">\u2264 35.0 (+3)</option>
              </select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      case "crp-pct":
        return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="crp-pct">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>CRP huy\u1EBFt thanh</span>
              <div class="cs-input-unit">
                <input type="number" step="1" min="0" data-k="crp" value="85" />
                <select data-k="crpUnit"><option value="mgl">mg/L</option><option value="mgdl">mg/dL</option></select>
              </div>
            </label>
            <label class="cs-field"><span>PCT (ng/mL)</span>
              <input type="number" step="0.1" min="0" data-k="pct" value="1.8" />
            </label>
            <label class="cs-field cs-field-wide"><span>Th\u1EDDi \u0111i\u1EC3m t\u1EEB l\xFAc kh\u1EDFi ph\xE1t tri\u1EC7u ch\u1EE9ng (gi\u1EDD)</span>
              <input type="number" step="1" min="0" max="240" data-k="hrs" value="12" />
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
      default:
        return "";
    }
  }
  function renderCheckboxCalc(id, type, options) {
    return `
    <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="${type}">
      <div class="cs-check-list">
        ${options.map(
      (o) => `
          <label class="cs-check-item">
            <input type="checkbox" data-k="${o.k}" data-pts="${o.pts}" />
            <span>${o.label}</span>
          </label>
        `
    ).join("")}
      </div>
      <div class="cs-calc-result" data-calc-out="${id}"></div>
    </div>
  `;
  }
  function computeMiniCalc(box) {
    var _a;
    const type = box.getAttribute("data-calc-type");
    const id = box.getAttribute("data-calc-id") || "";
    const out = box.querySelector(`[data-calc-out="${id}"]`);
    if (!out || !type) return;
    const num = (k) => {
      const el = box.querySelector(`[data-k="${k}"]`);
      return el ? parseFloat(el.value) || 0 : 0;
    };
    const val = (k) => {
      const el = box.querySelector(`[data-k="${k}"]`);
      return el ? el.value : "";
    };
    let mainText = "";
    let subText = "";
    let tone = "info";
    let emrText = "";
    if (type === "bmi") {
      const w = num("w");
      const hCm = num("h");
      const sex = val("sex");
      if (w > 0 && hCm > 0) {
        const hM = hCm / 100;
        const bmi = w / (hM * hM);
        const ibw = (sex === "m" ? 50 : 45.5) + 0.91 * (hCm - 152.4);
        const abw = ibw + 0.4 * (w - ibw);
        let cls = "B\xECnh th\u01B0\u1EDDng (WPRO)";
        tone = "ok";
        if (bmi < 18.5) {
          cls = "G\u1EA7y / Thi\u1EBFu n\u0103ng l\u01B0\u1EE3ng tr\u01B0\u1EDDng di\u1EC5n";
          tone = "warn";
        } else if (bmi < 23) {
          cls = "B\xECnh th\u01B0\u1EDDng (Chu\u1EA9n Ch\xE2u \xC1 WPRO)";
          tone = "ok";
        } else if (bmi < 25) {
          cls = "Ti\u1EC1n b\xE9o ph\xEC (Th\u1EEBa c\xE2n)";
          tone = "warn";
        } else if (bmi < 30) {
          cls = "B\xE9o ph\xEC \u0111\u1ED9 I";
          tone = "danger";
        } else {
          cls = "B\xE9o ph\xEC \u0111\u1ED9 II (N\u1EB7ng)";
          tone = "danger";
        }
        mainText = `BMI: ${bmi.toFixed(1)} kg/m\xB2 \u2014 ${cls}`;
        subText = `IBW: ${ibw.toFixed(1)} kg | ABW (n\u1EBFu b\xE9o ph\xEC): ${abw.toFixed(1)} kg`;
        emrText = `BMI: ${bmi.toFixed(1)} kg/m\xB2 (${cls}); IBW: ${ibw.toFixed(1)} kg; ABW: ${abw.toFixed(1)} kg.`;
      }
    } else if (type === "crcl") {
      const age = num("age");
      const w = num("w");
      const sex = val("sex");
      const scrRaw = num("scr");
      const unit = val("unit");
      const scrMg = unit === "umol" ? scrRaw / 88.4 : scrRaw;
      if (age > 0 && w > 0 && scrMg > 0) {
        let crcl = (140 - age) * w / (72 * scrMg);
        if (sex === "f") crcl *= 0.85;
        let stage = "B\xECnh th\u01B0\u1EDDng (> 80 mL/p)";
        tone = "ok";
        if (crcl < 10) {
          stage = "Suy th\u1EADn giai \u0111o\u1EA1n cu\u1ED1i (< 10) \u2014 Ch\u1EC9nh li\u1EC1u l\u1ECDc m\xE1u";
          tone = "danger";
        } else if (crcl < 30) {
          stage = "Suy th\u1EADn n\u1EB7ng (10\u201330) \u2014 B\u1EAFt bu\u1ED9c gi\u1EA3m li\u1EC1u m\u1EA1nh";
          tone = "danger";
        } else if (crcl < 50) {
          stage = "Suy th\u1EADn trung b\xECnh (30\u201350) \u2014 C\u1EA7n hi\u1EC7u ch\u1EC9nh li\u1EC1u";
          tone = "warn";
        } else if (crcl < 80) {
          stage = "Gi\u1EA3m nh\u1EB9 (50\u201380) \u2014 Ki\u1EC3m tra thu\u1ED1c th\u1EA3i qua th\u1EADn";
          tone = "info";
        }
        mainText = `CrCl: ${crcl.toFixed(1)} mL/ph\xFAt`;
        subText = `${stage} (SCr = ${scrMg.toFixed(2)} mg/dL)`;
        emrText = `CrCl (Cockcroft-Gault): ${crcl.toFixed(1)} mL/ph\xFAt \u2014 ${stage}.`;
      }
    } else if (type === "egfr") {
      const age = num("age");
      const sex = val("sex");
      const scrRaw = num("scr");
      const unit = val("unit");
      const scrMg = unit === "umol" ? scrRaw / 88.4 : scrRaw;
      if (age > 0 && scrMg > 0) {
        const kappa = sex === "f" ? 0.7 : 0.9;
        const alpha = sex === "f" ? -0.241 : -0.302;
        const ratio = scrMg / kappa;
        let egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age);
        if (sex === "f") egfr *= 1.012;
        let stage = "G1 (\u2265 90)";
        tone = "ok";
        if (egfr < 15) {
          stage = "G5 (< 15) \u2014 Suy th\u1EADn giai \u0111o\u1EA1n cu\u1ED1i";
          tone = "danger";
        } else if (egfr < 30) {
          stage = "G4 (15\u201329) \u2014 Gi\u1EA3m n\u1EB7ng";
          tone = "danger";
        } else if (egfr < 45) {
          stage = "G3b (30\u201344) \u2014 Th\u1EADn tr\u1ECDng Metformin/NSAIDs";
          tone = "warn";
        } else if (egfr < 60) {
          stage = "G3a (45\u201359) \u2014 Gi\u1EA3m nh\u1EB9 \u0111\u1EBFn TB";
          tone = "warn";
        } else if (egfr < 90) {
          stage = "G2 (60\u201389) \u2014 Gi\u1EA3m nh\u1EB9";
          tone = "info";
        }
        mainText = `eGFR: ${egfr.toFixed(1)} mL/ph\xFAt/1.73m\xB2`;
        subText = `KDIGO ${stage} (SCr = ${scrMg.toFixed(2)} mg/dL)`;
        emrText = `eGFR (CKD-EPI 2021): ${egfr.toFixed(1)} mL/ph\xFAt/1.73m\xB2 \u2014 KDIGO ${stage}.`;
      }
    } else if (type === "unit") {
      const mode = val("mode");
      const v1 = num("v1");
      const v2 = num("v2");
      const w2 = box.querySelector('[data-u-wrap="v2"]');
      const l1 = box.querySelector('[data-u-lbl="v1"]');
      const l2 = box.querySelector('[data-u-lbl="v2"]');
      if (mode === "scr") {
        if (w2) w2.style.display = "none";
        if (l1) l1.textContent = "Creatinine (\xB5mol/L)";
        mainText = `${v1} \xB5mol/L = ${(v1 / 88.4).toFixed(2)} mg/dL`;
        subText = `Ng\u01B0\u1EE3c l\u1EA1i: ${v1} mg/dL = ${(v1 * 88.4).toFixed(1)} \xB5mol/L`;
        emrText = `Creatinine: ${v1} \xB5mol/L (${(v1 / 88.4).toFixed(2)} mg/dL).`;
      } else if (mode === "glu") {
        if (w2) w2.style.display = "none";
        if (l1) l1.textContent = "Glucose (mmol/L)";
        mainText = `${v1} mmol/L = ${(v1 * 18.02).toFixed(0)} mg/dL`;
        subText = `Ng\u01B0\u1EE3c l\u1EA1i: ${v1} mg/dL = ${(v1 / 18.02).toFixed(2)} mmol/L`;
        emrText = `Glucose: ${v1} mmol/L (${(v1 * 18.02).toFixed(0)} mg/dL).`;
      } else if (mode === "bili") {
        if (w2) w2.style.display = "none";
        if (l1) l1.textContent = "Bilirubin (\xB5mol/L)";
        mainText = `${v1} \xB5mol/L = ${(v1 / 17.1).toFixed(2)} mg/dL`;
        subText = `Ng\u01B0\u1EE3c l\u1EA1i: ${v1} mg/dL = ${(v1 * 17.1).toFixed(1)} \xB5mol/L`;
        emrText = `Bilirubin: ${v1} \xB5mol/L (${(v1 / 17.1).toFixed(2)} mg/dL).`;
      } else if (mode === "ca") {
        if (w2) w2.style.display = "";
        if (l1) l1.textContent = "Calci \u0111o (mmol/L)";
        if (l2) l2.textContent = "Albumin (g/L)";
        const caAdj = v1 + 0.02 * (40 - v2);
        tone = caAdj < 2.1 || caAdj > 2.6 ? "warn" : "ok";
        mainText = `Calci hi\u1EC7u ch\u1EC9nh: ${caAdj.toFixed(2)} mmol/L`;
        subText = `B\xECnh th\u01B0\u1EDDng: 2.10 \u2013 2.60 mmol/L (Albumin chu\u1EA9n 40 g/L)`;
        emrText = `Calci hi\u1EC7u ch\u1EC9nh theo Albumin (${v2} g/L): ${caAdj.toFixed(2)} mmol/L.`;
      } else if (mode === "na") {
        if (w2) w2.style.display = "";
        if (l1) l1.textContent = "Natri \u0111o (mmol/L)";
        if (l2) l2.textContent = "Glucose (mmol/L)";
        const naAdj = v1 + 0.288 * Math.max(0, v2 - 5.5);
        tone = naAdj < 135 || naAdj > 145 ? "warn" : "ok";
        mainText = `Natri hi\u1EC7u ch\u1EC9nh: ${naAdj.toFixed(1)} mmol/L`;
        subText = `B\xECnh th\u01B0\u1EDDng: 135 \u2013 145 mmol/L (khi t\u0103ng \u0111\u01B0\u1EDDng huy\u1EBFt)`;
        emrText = `Natri hi\u1EC7u ch\u1EC9nh theo Glucose (${v2} mmol/L): ${naAdj.toFixed(1)} mmol/L.`;
      }
    } else if (type === "fluid") {
      const w = num("w");
      const tbsa = num("tbsa");
      if (w > 0) {
        let rate = 0;
        if (w <= 10) rate = w * 4;
        else if (w <= 20) rate = 40 + (w - 10) * 2;
        else rate = 60 + (w - 20) * 1;
        const day = rate * 24;
        mainText = `Duy tr\xEC (4-2-1): ${rate.toFixed(0)} mL/gi\u1EDD (${day.toFixed(0)} mL/24h)`;
        if (tbsa > 0) {
          const parkTotal = 4 * w * tbsa;
          const first8h = parkTotal / 2;
          tone = "warn";
          subText = `Parkland (${tbsa}% TBSA): T\u1ED5ng ${parkTotal.toFixed(0)} mL/24h \u2192 8h \u0111\u1EA7u: ${(first8h / 8).toFixed(0)} mL/h (${first8h.toFixed(0)} mL) | 16h sau: ${(first8h / 16).toFixed(0)} mL/h.`;
          emrText = `D\u1ECBch duy tr\xEC 4-2-1: ${rate.toFixed(0)} mL/h. Parkland (${tbsa}%): ${parkTotal.toFixed(0)} mL/24h (8h \u0111\u1EA7u ${(first8h / 8).toFixed(0)} mL/h).`;
        } else {
          tone = "info";
          subText = `Nh\u1EADp %TBSA > 0 \u0111\u1EC3 t\xEDnh th\xEAm b\xF9 d\u1ECBch b\u1ECFng theo Parkland (4 mL \xD7 kg \xD7 %TBSA).`;
          emrText = `D\u1ECBch duy tr\xEC Holliday-Segar (${w} kg): ${rate.toFixed(0)} mL/gi\u1EDD (${day.toFixed(0)} mL/24h).`;
        }
      }
    } else if (type === "vasopressor") {
      const w = num("w");
      const mg = num("mg");
      const vol = num("vol");
      const dose = num("dose");
      if (w > 0 && mg > 0 && vol > 0 && dose > 0) {
        const concMcgPerMl = mg * 1e3 / vol;
        const mlPerHr = dose * w * 60 / concMcgPerMl;
        tone = "danger";
        mainText = `T\u1ED1c \u0111\u1ED9 BT\u0110: ${mlPerHr.toFixed(2)} mL/gi\u1EDD`;
        subText = `N\u1ED3ng \u0111\u1ED9 pha: ${concMcgPerMl.toFixed(0)} mcg/mL (${mg} mg / ${vol} mL) | Li\u1EC1u: ${dose} mcg/kg/ph\xFAt (${w} kg)`;
        emrText = `Pha BT\u0110 ${mg} mg/${vol} mL (${concMcgPerMl.toFixed(0)} mcg/mL) \u2014 Li\u1EC1u ${dose} mcg/kg/ph\xFAt (${w} kg) \u2192 T\u1ED1c \u0111\u1ED9: ${mlPerHr.toFixed(2)} mL/gi\u1EDD.`;
      }
    } else if (type === "peds") {
      const w = num("w");
      if (w > 0) {
        const adrIm = Math.min(0.5, w * 0.01);
        const adrIv = Math.min(10, w * 0.1);
        const diaz = Math.min(10, w * 0.25);
        const paraMin = w * 10;
        const paraMax = w * 15;
        const bolus = w * 20;
        const j1 = Math.round(w * 2);
        const j2 = Math.round(w * 4);
        tone = "danger";
        mainText = `Tr\u1EBB ${w} kg \u2014 Adrenaline IM (1:1000): ${adrIm.toFixed(2)} mL`;
        subText = `Adrenaline IV (1:10.000): ${adrIv.toFixed(1)} mL | Diazepam IV: ${diaz.toFixed(1)} mg | Paracetamol: ${paraMin.toFixed(0)}\u2013${paraMax.toFixed(0)} mg | Bolus d\u1ECBch 20 mL/kg: ${bolus.toFixed(0)} mL | S\u1ED1c \u0111i\u1EC7n: ${j1}J \u2192 ${j2}J.`;
        emrText = `Li\u1EC1u c\u1EA5p c\u1EE9u Nhi (${w} kg): Adrenaline IM ${adrIm.toFixed(2)} mL; IV (1:10.000) ${adrIv.toFixed(1)} mL; Diazepam IV ${diaz.toFixed(1)} mg; Bolus d\u1ECBch ${bolus.toFixed(0)} mL; S\u1ED1c \u0111i\u1EC7n ${j1}J/${j2}J.`;
      }
    } else if (type === "weight-bolus") {
      const w = num("w");
      const mode = box.getAttribute("data-wb-mode") || "sepsis";
      if (w > 0) {
        if (mode === "anaphylaxis") {
          const adr = Math.min(0.5, Math.max(0.1, w * 0.01));
          const fluidMin = w * 10;
          const fluidMax = Math.min(2e3, w * 20);
          const mp = Math.min(125, w * 1.5);
          tone = "danger";
          mainText = `Adrenaline IM (1:1000): ${w >= 50 ? "0.5 mL (1/2 \u1ED1ng)" : adr.toFixed(2) + " mL"}`;
          subText = `X\u1EA3 d\u1ECBch NaCl 0.9%: ${fluidMin.toFixed(0)}\u2013${fluidMax.toFixed(0)} mL | Methylprednisolone IV: ${mp.toFixed(0)} mg.`;
          emrText = `Ph\u1EA3n v\u1EC7 (${w} kg): Adrenaline IM ${w >= 50 ? "0.5 mL" : adr.toFixed(2) + " mL"}; NaCl 0.9% ${fluidMin.toFixed(0)}\u2013${fluidMax.toFixed(0)} mL; Methylprednisolone ${mp.toFixed(0)} mg IV.`;
        } else {
          const total = w * 30;
          tone = "danger";
          mainText = `B\xF9 d\u1ECBch Sepsis (30 mL/kg): ${total.toFixed(0)} mL`;
          subText = `T\u01B0\u01A1ng \u0111\u01B0\u01A1ng ~${(total / 500).toFixed(1)} chai 500 mL tinh th\u1EC3 c\xE2n b\u1EB1ng (RL / NaCl 0.9%) trong 3 gi\u1EDD \u0111\u1EA7u.`;
          emrText = `H\u1ED3i s\u1EE9c d\u1ECBch Sepsis (${w} kg \xD7 30 mL/kg): ${total.toFixed(0)} mL d\u1ECBch tinh th\u1EC3.`;
        }
      }
    } else if (type === "rtpa") {
      const w = num("w");
      if (w > 0) {
        const total = Math.min(90, w * 0.9);
        const bolus = total * 0.1;
        const inf = total * 0.9;
        tone = "danger";
        mainText = `Alteplase t\u1ED5ng li\u1EC1u: ${total.toFixed(1)} mg (max 90 mg)`;
        subText = `Ti\xEAm IV Bolus 10% (1 ph\xFAt): ${bolus.toFixed(1)} mg | Truy\u1EC1n IV 90% (60 ph\xFAt): ${inf.toFixed(1)} mg/gi\u1EDD.`;
        emrText = `Alteplase rTPA (${w} kg): T\u1ED5ng ${total.toFixed(1)} mg \u2014 Bolus ${bolus.toFixed(1)} mg IV (1 ph\xFAt), truy\u1EC1n ${inf.toFixed(1)} mg trong 60 ph\xFAt.`;
      }
    } else if (type === "insulin") {
      const w = num("w");
      if (w > 0) {
        const rate = w * 0.1;
        const maint = w * 0.05;
        tone = "warn";
        mainText = `Kh\u1EDFi \u0111\u1EA7u DKA (0.1 UI/kg/h): ${rate.toFixed(1)} UI/gi\u1EDD (= ${rate.toFixed(1)} mL/h)`;
        subText = `Khi Glucose \u2264 11.1 mmol/L: gi\u1EA3m c\xF2n ${maint.toFixed(1)} UI/gi\u1EDD + th\xEAm Glucose 5% (Pha 50 UI/50 mL).`;
        emrText = `Insulin IV (pha 1 UI/mL, ${w} kg): ${rate.toFixed(1)} mL/gi\u1EDD (0.1 UI/kg/h).`;
      }
    } else if (type === "qsofa" || type === "curb65" || type === "sirs" || type === "cha2ds2") {
      const checks = Array.from(box.querySelectorAll('input[type="checkbox"]'));
      let score = 0;
      checks.forEach((ch) => {
        if (ch.checked) score += parseInt(ch.getAttribute("data-pts") || "1", 10);
      });
      if (type === "qsofa") {
        tone = score >= 2 ? "danger" : "ok";
        mainText = `qSOFA: ${score}/3 \u0111i\u1EC3m \u2014 ${score >= 2 ? "NGUY C\u01A0 CAO (Ti\xEAn l\u01B0\u1EE3ng x\u1EA5u)" : "Nguy c\u01A1 th\u1EA5p"}`;
        subText = score >= 2 ? "\u0110\xE1nh gi\xE1 ngay SOFA \u0111\u1EA7y \u0111\u1EE7, \u0111\u1ECBnh l\u01B0\u1EE3ng Lactate, c\u1EA5y m\xE1u v\xE0 kh\u1EDFi \u0111\u1ED9ng Hour-1 Bundle." : "Ti\u1EBFp t\u1EE5c theo d\xF5i s\xE1t sinh hi\u1EC7u n\u1EBFu c\xF2n nghi ng\u1EDD nhi\u1EC5m tr\xF9ng.";
        emrText = `qSOFA: ${score}/3 \u0111i\u1EC3m (${score >= 2 ? "Nguy c\u01A1 cao Sepsis" : "Nguy c\u01A1 th\u1EA5p"}).`;
      } else if (type === "curb65") {
        if (score <= 1) {
          tone = "ok";
          mainText = `CURB-65: ${score}/5 \u2014 Nguy c\u01A1 th\u1EA5p (T\u1EED vong ~1.5%)`;
          subText = "Khuy\u1EBFn c\xE1o: \u0110i\u1EC1u tr\u1ECB ngo\u1EA1i tr\xFA.";
        } else if (score === 2) {
          tone = "warn";
          mainText = `CURB-65: 2/5 \u2014 Nguy c\u01A1 trung b\xECnh (T\u1EED vong ~9.2%)`;
          subText = "Khuy\u1EBFn c\xE1o: Nh\u1EADp vi\u1EC7n \u0111i\u1EC1u tr\u1ECB n\u1ED9i tr\xFA.";
        } else {
          tone = "danger";
          mainText = `CURB-65: ${score}/5 \u2014 VI\xCAM PH\u1ED4I N\u1EB6NG (T\u1EED vong 22\u201357%)`;
          subText = "Khuy\u1EBFn c\xE1o: Nh\u1EADp vi\u1EC7n kh\u1EA9n, c\xE2n nh\u1EAFc ICU n\u1EBFu 4\u20135 \u0111i\u1EC3m.";
        }
        emrText = `${mainText}. ${subText}`;
      } else if (type === "sirs") {
        tone = score >= 2 ? "warn" : "ok";
        mainText = `SIRS: ${score}/4 ti\xEAu ch\xED \u2014 ${score >= 2 ? "D\u01AF\u01A0NG T\xCDNH" : "\xC2m t\xEDnh"}`;
        subText = score >= 2 ? "C\xF3 \u0111\xE1p \u1EE9ng vi\xEAm h\u1EC7 th\u1ED1ng \u2014 T\xECm \u1ED5 nhi\u1EC5m tr\xF9ng / nguy\xEAn nh\xE2n vi\xEAm c\u1EA5p (vi\xEAm t\u1EE5y, ch\u1EA5n th\u01B0\u01A1ng...)." : "Ch\u01B0a \u0111\u1EE7 ti\xEAu chu\u1EA9n SIRS (c\u1EA7n \u2265 2/4 ti\xEAu ch\xED).";
        emrText = `SIRS: ${score}/4 ti\xEAu ch\xED (${score >= 2 ? "D\u01B0\u01A1ng t\xEDnh" : "\xC2m t\xEDnh"}).`;
      } else if (type === "cha2ds2") {
        const isFemale = (_a = box.querySelector('input[data-k="sc"]')) == null ? void 0 : _a.checked;
        const thresholdHigh = isFemale ? 3 : 2;
        const thresholdMid = isFemale ? 2 : 1;
        if (score >= thresholdHigh) {
          tone = "danger";
          mainText = `CHA\u2082DS\u2082-VASc: ${score}/9 \u2014 CH\u1EC8 \u0110\u1ECANH KH\xC1NG \u0110\xD4NG (Class I)`;
          subText = "Khuy\u1EBFn c\xE1o d\xF9ng thu\u1ED1c kh\xE1ng \u0111\xF4ng \u0111\u01B0\u1EDDng u\u1ED1ng (\u01B0u ti\xEAn NOAC/DOAC).";
        } else if (score === thresholdMid) {
          tone = "warn";
          mainText = `CHA\u2082DS\u2082-VASc: ${score}/9 \u2014 C\xE2n nh\u1EAFc kh\xE1ng \u0111\xF4ng (Class IIa)`;
          subText = "C\xE2n b\u1EB1ng l\u1EE3i \xEDch ph\xF2ng \u0111\u1ED9t qu\u1EF5 v\xE0 nguy c\u01A1 xu\u1EA5t huy\u1EBFt (HAS-BLED).";
        } else {
          tone = "ok";
          mainText = `CHA\u2082DS\u2082-VASc: ${score}/9 \u2014 Nguy c\u01A1 th\u1EA5p`;
          subText = "Kh\xF4ng c\xF3 ch\u1EC9 \u0111\u1ECBnh kh\xE1ng \u0111\xF4ng th\u01B0\u1EDDng quy.";
        }
        emrText = `${mainText}. ${subText}`;
      }
    } else if (type === "gcs") {
      const e = num("e");
      const v = num("v");
      const m = num("m");
      const total = e + v + m;
      if (total <= 8) {
        tone = "danger";
        mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) \u2014 H\xD4N M\xCA N\u1EB6NG`;
        subText = "C\u1EA3nh b\xE1o: GCS \u2264 8 \u2192 Ch\u1EC9 \u0111\u1ECBnh \u0111\u1EB7t n\u1ED9i kh\xED qu\u1EA3n b\u1EA3o v\u1EC7 \u0111\u01B0\u1EDDng th\u1EDF!";
      } else if (total <= 12) {
        tone = "warn";
        mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) \u2014 M\u1EE9c \u0111\u1ED9 Trung b\xECnh`;
        subText = "Theo d\xF5i s\xE1t di\u1EC5n ti\u1EBFn tri gi\xE1c v\xE0 ch\u1EC9 \u0111\u1ECBnh ch\u1EE5p CT s\u1ECD n\xE3o.";
      } else {
        tone = "ok";
        mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) \u2014 M\u1EE9c \u0111\u1ED9 Nh\u1EB9 / T\u1EC9nh`;
        subText = "Theo d\xF5i l\xE2m s\xE0ng th\u01B0\u1EDDng quy.";
      }
      emrText = `GCS: ${total}/15 (E${e}V${v}M${m}).`;
    } else if (type === "news2") {
      const vals = ["rr", "spo2", "o2", "sbp", "hr", "avpu", "temp"].map(num);
      const total = vals.reduce((a, b) => a + b, 0);
      const hasSingle3 = vals.some((v) => v === 3);
      if (total >= 7) {
        tone = "danger";
        mainText = `NEWS2: ${total} \u0111i\u1EC3m \u2014 NGUY C\u01A0 CAO (NGUY K\u1ECACH)`;
        subText = "K\xEDch ho\u1EA1t ngay \u0110\u1ED9i ph\u1EA3n \u1EE9ng nhanh (RRT/MET), chuy\u1EC3n ICU c\u1EA5p c\u1EE9u!";
      } else if (total >= 5) {
        tone = "warn";
        mainText = `NEWS2: ${total} \u0111i\u1EC3m \u2014 NGUY C\u01A0 TRUNG B\xCCNH`;
        subText = "Theo d\xF5i m\u1ED7i 1 gi\u1EDD, h\u1ED9i ch\u1EA9n kh\u1EA9n b\xE1c s\u0129 h\u1ED3i s\u1EE9c / c\u1EA5p c\u1EE9u.";
      } else if (hasSingle3) {
        tone = "warn";
        mainText = `NEWS2: ${total} \u0111i\u1EC3m (C\xF3 1 ch\u1EC9 s\u1ED1 = 3\u0111) \u2014 NGUY C\u01A0 TRUNG B\xCCNH \u0110\u01A0N L\u1EBA`;
        subText = "B\xE1c s\u0129 tr\u1EF1c th\u0103m kh\xE1m t\u1EA1i gi\u01B0\u1EDDng ngay trong v\xF2ng 30 ph\xFAt.";
      } else {
        tone = "ok";
        mainText = `NEWS2: ${total} \u0111i\u1EC3m \u2014 NGUY C\u01A0 TH\u1EA4P`;
        subText = "Ti\u1EBFp t\u1EE5c theo d\xF5i sinh hi\u1EC7u th\u01B0\u1EDDng quy m\u1ED7i 4\u20136 gi\u1EDD.";
      }
      emrText = `${mainText}. ${subText}`;
    } else if (type === "crp-pct") {
      const crpRaw = num("crp");
      const crpUnit = val("crpUnit");
      const crpMgL = crpUnit === "mgdl" ? crpRaw * 10 : crpRaw;
      const pct = num("pct");
      const hrs = num("hrs");
      const crpHigh = crpMgL > 50;
      const pctHigh = pct >= 0.5;
      if (crpHigh && pctHigh) {
        tone = "danger";
        mainText = `CRP + PCT c\xF9ng t\u0103ng cao (CRP ${crpMgL.toFixed(0)} mg/L | PCT ${pct.toFixed(2)} ng/mL)`;
        subText = "G\u1EE3i \xFD r\u1EA5t m\u1EA1nh nhi\u1EC5m khu\u1EA9n h\u1EC7 th\u1ED1ng / LRTI vi khu\u1EA9n (AUC 0.91, PPV 97%). Theo d\xF5i \u0111\u1ED9ng h\u1ECDc PCT m\u1ED7i 24\u201348h \u0111\u1EC3 \u0111\xE1nh gi\xE1 \u0111\xE1p \u1EE9ng & xu\u1ED1ng thang kh\xE1ng sinh.";
      } else if (!crpHigh && pctHigh) {
        tone = "danger";
        mainText = `PCT t\u0103ng s\u1EDBm (${pct.toFixed(2)} ng/mL) trong khi CRP ch\u01B0a v\u01B0\u1EE3t ng\u01B0\u1EE1ng (${crpMgL.toFixed(0)} mg/L)`;
        subText = hrs < 12 ? `Ph\xF9 h\u1EE3p c\u1EEDa s\u1ED5 c\u1EA5p t\xEDnh (${hrs}h): PCT t\u0103ng sau 2\u20134h trong khi CRP c\u1EA7n 6\u20138h (\u0111\u1EC9nh 24\u201348h). Kh\xF4ng lo\u1EA1i tr\u1EEB nhi\u1EC5m khu\u1EA9n c\u1EA5p, c\xE2n nh\u1EAFc kh\u1EDFi tr\u1ECB KS theo l\xE2m s\xE0ng.` : "G\u1EE3i \xFD nhi\u1EC5m khu\u1EA9n c\u1EA5p / t\xE1i k\xEDch th\xEDch m\u1EDBi \u2014 \u0111\u1ED1i chi\u1EBFu l\xE2m s\xE0ng, lactate & ki\u1EC3m tra l\u1EA1i CRP sau 12\u201324h.";
      } else if (crpHigh && !pctHigh) {
        tone = "warn";
        mainText = `B\u1EA5t t\u01B0\u01A1ng h\u1EE3p: CRP cao (${crpMgL.toFixed(0)} mg/L) nh\u01B0ng PCT th\u1EA5p (${pct.toFixed(2)} ng/mL)`;
        subText = "C\u1EA3nh gi\xE1c 2 kh\u1EA3 n\u0103ng: (1) Vi\xEAm kh\xF4ng nhi\u1EC5m tr\xF9ng (vi\xEAm t\u1EE5y, NMCT, SLE, ch\u1EA5n th\u01B0\u01A1ng) HO\u1EB6C (2) \u1ED4 \xE1p xe khu tr\xFA k\xEDn / \u0111\xE3 d\xF9ng KS tr\u01B0\u1EDBc \u0111\xF3 \u2192 c\u1EA7n ch\u1EA9n \u0111o\xE1n h\xECnh \u1EA3nh t\xECm \u1ED5 nhi\u1EC5m \u1EA9n.";
      } else {
        tone = hrs < 6 ? "warn" : "ok";
        mainText = `CRP (${crpMgL.toFixed(0)} mg/L) & PCT (${pct.toFixed(2)} ng/mL) d\u01B0\u1EDBi ng\u01B0\u1EE1ng nhi\u1EC5m khu\u1EA9n`;
        subText = hrs < 6 ? `C\u1EA3nh b\xE1o c\u1EEDa s\u1ED5 qu\xE1 s\u1EDBm (${hrs}h): PCT c\u1EA7n 2\u20134h, CRP c\u1EA7n 6\u20138h m\u1EDBi t\u0103ng. Xem th\xEAm IG%/NLR tr\xEAn c\xF4ng th\u1EE9c m\xE1u v\xE0 KH\xD4NG tr\xEC ho\xE3n KS n\u1EBFu l\xE2m s\xE0ng nghi sepsis.` : "\xCDt ngh\u0129 nhi\u1EC5m khu\u1EA9n h\u1EC7 th\u1ED1ng (g\u1EE3i \xFD virus / vi\xEAm nh\u1EB9) \u2014 ho\u1EB7c \u0111\u1EA1t ti\xEAu chu\u1EA9n c\xE2n nh\u1EAFc ng\u1EEBng kh\xE1ng sinh n\u1EBFu b\u1EC7nh nh\xE2n \u0111\xE3 \u1ED5n \u0111\u1ECBnh (PCT < 0.5 ng/mL).";
      }
      emrText = `Biomarker vi\xEAm (${hrs}h): CRP ${crpMgL.toFixed(0)} mg/L, PCT ${pct.toFixed(2)} ng/mL \u2014 ${mainText}.`;
    }
    out.className = `cs-calc-result cs-tone-${tone}`;
    out.innerHTML = `
    <div class="cs-calc-res-body">
      <div class="cs-calc-res-main">${escapeHtml(mainText)}</div>
      <div class="cs-calc-res-sub">${escapeHtml(subText)}</div>
    </div>
    ${emrText ? `<button type="button" class="cs-emr-copy-btn" data-emr-text="${escapeHtml(emrText)}" title="Ch\xE9p k\u1EBFt qu\u1EA3 chu\u1EA9n EMR">
            <i class="fa-regular fa-clipboard"></i> <span>Ch\xE9p EMR</span>
          </button>` : ""}
  `;
    const emrBtn = out.querySelector(".cs-emr-copy-btn");
    if (emrBtn) {
      emrBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        copyToClipboard(emrText, emrBtn, "\u0110\xE3 ch\xE9p EMR");
      });
    }
  }
  function initClinicalCheatsheetsEngine() {
    if (typeof window !== "undefined") {
      if (window.__cliniCheatsheetsInitialized) return;
      window.__cliniCheatsheetsInitialized = true;
    }
    const modalOverlay = document.getElementById("cheatsheetsModalOverlay");
    const grid = document.getElementById("cheatsheetsGridContainer");
    const closeBtn = document.getElementById("closeCheatsheetModalBtn");
    const searchInput = document.getElementById("cheatsheetSearchInput");
    const filterControls = document.getElementById("cheatsheetsFilterControls");
    const compactToggleBtn = document.getElementById("cheatsheetCompactToggle");
    let currentFilter = "all";
    let currentQuery = "";
    let compactMode = true;
    let focusedCardId = null;
    const expandedCards = /* @__PURE__ */ new Set();
    const calcModeCards = /* @__PURE__ */ new Set();
    const diagramOpenCards = /* @__PURE__ */ new Set();
    let pinnedIds = [];
    try {
      pinnedIds = JSON.parse(localStorage.getItem("cliniportal_pinned_cheatsheets") || "[]");
    } catch (e) {
      pinnedIds = [];
    }
    function updateTabCounts() {
      if (!filterControls) return;
      const data = CLINICAL_CHEATSHEETS_DATA;
      const counts = {
        all: data.length,
        redflags: data.filter((i) => i.category === "Red flags").length,
        theory: data.filter((i) => i.category === "L\xFD thuy\u1EBFt nhanh").length,
        protocol: data.filter((i) => i.category === "Ph\xE1c \u0111\u1ED3 nhanh").length,
        drugs: data.filter((i) => i.category === "Thu\u1ED1c & Pha BT\u0110").length,
        labs: data.filter((i) => i.category === "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng").length,
        tool: data.filter((i) => i.category === "C\xF4ng c\u1EE5").length,
        score: data.filter((i) => i.category === "Thang \u0111i\u1EC3m").length,
        pinned: pinnedIds.length
      };
      filterControls.querySelectorAll(".cheatsheet-filter-btn").forEach((btn) => {
        const f = btn.getAttribute("data-filter") || "all";
        const badge = btn.querySelector(".cs-tab-count");
        if (badge && counts[f] !== void 0) {
          badge.textContent = String(counts[f]);
        }
      });
    }
    function openCheatsheetModal() {
      if (!modalOverlay) return;
      modalOverlay.style.display = "flex";
      requestAnimationFrame(() => {
        modalOverlay.classList.add("active");
      });
      document.body.style.overflow = "hidden";
      updateTabCounts();
      renderCheatsheets();
      if (searchInput) {
        setTimeout(() => searchInput.focus(), 120);
      }
    }
    function closeCheatsheetModal() {
      if (!modalOverlay) return;
      focusedCardId = null;
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
      setTimeout(() => {
        modalOverlay.style.display = "none";
      }, 220);
    }
    function matchesQuery(item, rawQuery) {
      const q = normalizeVi(rawQuery);
      if (!q) return true;
      const tokens = q.split(" ").filter(Boolean);
      const haystack = normalizeVi(
        [
          item.title,
          item.category,
          item.badge,
          item.summary,
          ...item.tags,
          ...item.synonyms || [],
          item.details.firstLine,
          ...item.details.dosing,
          ...item.details.secondary || []
        ].join(" ")
      );
      return tokens.every((tok) => haystack.includes(tok));
    }
    function renderCheatsheets() {
      if (!grid) return;
      updateTabCounts();
      const data = CLINICAL_CHEATSHEETS_DATA;
      let items = [...data];
      if (focusedCardId) {
        items = items.filter((i) => i.id === focusedCardId);
        grid.classList.add("cs-focus-grid");
      } else {
        grid.classList.remove("cs-focus-grid");
        if (currentFilter !== "all") {
          items = items.filter((item) => {
            if (currentFilter === "pinned") return pinnedIds.includes(item.id);
            if (currentFilter === "redflags") return item.category === "Red flags";
            if (currentFilter === "theory") return item.category === "L\xFD thuy\u1EBFt nhanh";
            if (currentFilter === "protocol") return item.category === "Ph\xE1c \u0111\u1ED3 nhanh";
            if (currentFilter === "drugs") return item.category === "Thu\u1ED1c & Pha BT\u0110";
            if (currentFilter === "labs") return item.category === "X\xE9t nghi\u1EC7m & B\xE1o \u0111\u1ED9ng";
            if (currentFilter === "tool") return item.category === "C\xF4ng c\u1EE5";
            if (currentFilter === "score") return item.category === "Thang \u0111i\u1EC3m";
            return true;
          });
        }
        if (currentQuery.trim() !== "") {
          items = items.filter((item) => matchesQuery(item, currentQuery));
        }
        items.sort((a, b) => {
          const isAPinned = pinnedIds.includes(a.id);
          const isBPinned = pinnedIds.includes(b.id);
          if (isAPinned && !isBPinned) return -1;
          if (!isAPinned && isBPinned) return 1;
          return 0;
        });
      }
      if (items.length === 0) {
        grid.innerHTML = `
        <div class="cs-empty-state">
          <i class="fa-solid fa-folder-open"></i>
          <p>Kh\xF4ng t\xECm th\u1EA5y ph\xE1c \u0111\u1ED3 / c\xF4ng th\u1EE9c ph\xF9 h\u1EE3p</p>
          <small>Th\u1EED g\xF5 kh\xF4ng d\u1EA5u: "phan ve", "stemi", "norad", "tang kali", "crcl", "curb65", "pals", "gcs"...</small>
        </div>
      `;
        return;
      }
      const focusBanner = focusedCardId ? `<div class="cs-focus-bar">
          <button type="button" class="cs-focus-back-btn" id="csExitFocusBtn">
            <i class="fa-solid fa-arrow-left"></i> Quay l\u1EA1i danh s\xE1ch (${data.length} th\u1EBB)
          </button>
          <span class="cs-focus-hint">Ch\u1EBF \u0111\u1ED9 T\u1EADp trung (Focus Mode) \u2022 B\u1EA5m <kbd>Esc</kbd> \u0111\u1EC3 quay l\u1EA1i</span>
        </div>` : "";
      grid.innerHTML = focusBanner + items.map((item) => {
        const isPinned = pinnedIds.includes(item.id);
        const isFocus = focusedCardId === item.id;
        const isTheory = item.category === "L\xFD thuy\u1EBFt nhanh";
        const isRedFlag = item.category === "Red flags";
        const isExpanded = isFocus || !compactMode || expandedCards.has(item.id) || currentQuery.trim().length >= 2;
        const hasCalc = Boolean(item.calcType);
        const isCalcView = hasCalc && calcModeCards.has(item.id);
        const hasDiagram = Boolean(item.diagramSvg);
        const showDiagram = hasDiagram && (isFocus || diagramOpenCards.has(item.id));
        const visibleDosing = isExpanded ? item.details.dosing : item.details.dosing.slice(0, isTheory ? 5 : isRedFlag ? 3 : 2);
        const hiddenCount = item.details.dosing.length - visibleDosing.length + (!isExpanded && item.details.secondary ? item.details.secondary.length : 0);
        const dosingHtml = visibleDosing.map((d) => `<li>${highlightMatch(d, currentQuery)}</li>`).join("");
        const secondaryTitle = isTheory ? "M\u1EB9o nh\u1EDB &amp; C\u1EA1m b\u1EABy d\u1EC5 nh\u1EA7m:" : isRedFlag ? "B\u1EC7nh l\xFD nguy hi\u1EC3m c\u1EA7n lo\u1EA1i tr\u1EEB &amp; \u0110\u1ECBnh h\u01B0\u1EDBng:" : "L\u01B0u \xFD &amp; H\u01B0\u1EDBng d\u1EABn l\xE2m s\xE0ng:";
        const secondaryHtml = isExpanded && item.details.secondary && item.details.secondary.length > 0 ? `
                <div class="cheatsheet-secondary-box">
                  <span class="cheatsheet-secondary-title"><i class="fa-solid fa-circle-exclamation"></i> ${secondaryTitle}</span>
                  <ul class="cheatsheet-secondary-list">
                    ${item.details.secondary.map((s) => `<li>${highlightMatch(s, currentQuery)}</li>`).join("")}
                  </ul>
                </div>
              ` : "";
        const expandToggleHtml = !isFocus && (hiddenCount > 0 || compactMode && expandedCards.has(item.id)) ? `<button type="button" class="cs-expand-btn" data-expand-id="${item.id}">
                  ${isExpanded ? '<i class="fa-solid fa-chevron-up"></i> Thu g\u1ECDn' : isTheory ? `<i class="fa-solid fa-lightbulb"></i> M\u1EB9o nh\u1EDB &amp; C\u1EA1m b\u1EABy (+${hiddenCount})` : isRedFlag ? `<i class="fa-solid fa-flag"></i> Xem \u0111\u1EE7 c\u1EDD \u0111\u1ECF &amp; b\u1EC7nh l\xFD lo\u1EA1i tr\u1EEB (+${hiddenCount})` : `<i class="fa-solid fa-chevron-down"></i> Xem \u0111\u1EA7y \u0111\u1EE7 (+${hiddenCount} m\u1EE5c)`}
                </button>` : "";
        const diagramToggleHtml = hasDiagram && !isFocus ? `<button type="button" class="cs-diagram-toggle-btn ${showDiagram ? "active" : ""}" data-diagram-id="${item.id}">
                  <i class="fa-solid fa-diagram-project"></i> ${showDiagram ? "\u1EA8n s\u01A1 \u0111\u1ED3" : "Xem s\u01A1 \u0111\u1ED3"}
                </button>` : "";
        const modeSwitchHtml = hasCalc ? `
              <div class="cs-mode-switch" role="tablist">
                <button type="button" class="cs-mode-tab ${!isCalcView ? "active" : ""}" data-mode-id="${item.id}" data-mode="info">
                  <i class="fa-solid fa-book-medical"></i> Ph\xE1c \u0111\u1ED3
                </button>
                <button type="button" class="cs-mode-tab cs-mode-calc ${isCalcView ? "active" : ""}" data-mode-id="${item.id}" data-mode="calc">
                  <i class="fa-solid fa-calculator"></i> T\xEDnh nhanh
                </button>
              </div>
            ` : "";
        const tagsHtml = item.tags.slice(0, isFocus ? item.tags.length : 4).map((t) => `<span class="cheatsheet-tag">#${escapeHtml(t)}</span>`).join("");
        const actionLinkHtml = item.actionUrl ? `
              <a href="${item.actionUrl}" class="cheatsheet-action-link" title="M\u1EDF trang c\xF4ng c\u1EE5 chi ti\u1EBFt">
                <span>${escapeHtml(item.actionText || "M\u1EDF chi ti\u1EBFt")}</span>
                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.65rem;"></i>
              </a>
            ` : "";
        return `
            <div class="cheatsheet-card ${isFocus ? "cs-card-focused" : ""} ${isCalcView ? "cs-card-calc-active" : ""} ${isTheory ? "cs-card-theory" : ""} ${isRedFlag ? "cs-card-redflag" : ""}" data-id="${item.id}">
              <div class="cheatsheet-card-top">
                <div class="cs-card-meta-row">
                  <div class="cs-card-meta-left">
                    <div class="cheatsheet-icon-box">
                      <i class="fa-solid ${item.icon}"></i>
                    </div>
                    <span class="cheatsheet-badge ${item.badgeClass}">${escapeHtml(item.badge)}</span>
                    <span class="cheatsheet-card-category">${escapeHtml(item.category)}</span>
                  </div>
                  <div class="cs-card-top-right">
                    <button type="button" class="cs-icon-btn" data-focus-id="${item.id}" title="${isFocus ? "Thu nh\u1ECF v\u1EC1 l\u01B0\u1EDBi" : "Ph\xF3ng to Focus Mode"}">
                      <i class="fa-solid ${isFocus ? "fa-compress" : "fa-expand"}"></i>
                    </button>
                    <button type="button" class="cheatsheet-pin-btn ${isPinned ? "pinned" : ""}" data-pin-id="${item.id}" title="${isPinned ? "B\u1ECF ghim" : "Ghim l\xEAn \u0111\u1EA7u"}">
                      <i class="${isPinned ? "fa-solid" : "fa-regular"} fa-star"></i>
                    </button>
                  </div>
                </div>
                <h4 class="cs-card-title">${highlightMatch(item.title, currentQuery)}</h4>
              </div>

              <p class="cheatsheet-summary">${highlightMatch(item.summary, currentQuery)}</p>

              ${showDiagram ? `
                    <div class="cs-diagram-card ${isFocus ? "cs-diagram-focused" : ""}" data-focus-id="${item.id}" title="${isFocus ? "\u0110ang xem ph\xF3ng to" : "B\u1EA5m \u0111\u1EC3 ph\xF3ng to s\u01A1 \u0111\u1ED3"}">
                      <div class="cs-diagram-head">
                        <span><i class="fa-solid fa-diagram-project"></i> ${escapeHtml(item.diagramCaption || "S\u01A1 \u0111\u1ED3 tr\u1EF1c quan")}</span>
                        ${!isFocus ? '<span class="cs-diagram-zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Ph\xF3ng to</span>' : ""}
                      </div>
                      <div class="cs-diagram-viewport">${item.diagramSvg}</div>
                    </div>
                  ` : ""}

              ${renderTimerHtml(item)}
              ${modeSwitchHtml}

              ${isCalcView ? renderMiniCalcHtml(item) : `
                    <div class="cheatsheet-details-box">
                      <span class="cheatsheet-first-line">${highlightMatch(item.details.firstLine, currentQuery)}</span>
                      <ul class="cheatsheet-dosing-list">${dosingHtml}</ul>
                      ${secondaryHtml}
                      <div class="cs-card-inline-actions">
                        ${expandToggleHtml}
                        ${diagramToggleHtml}
                      </div>
                    </div>
                  `}

              <div class="cheatsheet-card-footer">
                <div class="cheatsheet-tags">${tagsHtml}</div>
                <div class="cheatsheet-card-actions">
                  ${actionLinkHtml}
                  <button type="button" class="cheatsheet-copy-btn" data-copy-id="${item.id}" title="Sao ch\xE9p n\u1ED9i dung">
                    <i class="fa-regular fa-copy"></i>
                    <span>Ch\xE9p</span>
                  </button>
                </div>
              </div>
            </div>
          `;
      }).join("");
      bindCardEvents();
    }
    function bindCardEvents() {
      if (!grid) return;
      const exitFocus = document.getElementById("csExitFocusBtn");
      if (exitFocus) {
        exitFocus.addEventListener("click", () => {
          focusedCardId = null;
          renderCheatsheets();
        });
      }
      grid.querySelectorAll("[data-focus-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-focus-id");
          focusedCardId = focusedCardId === id ? null : id;
          renderCheatsheets();
        });
      });
      grid.querySelectorAll(".cheatsheet-pin-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const pinId = btn.getAttribute("data-pin-id");
          if (!pinId) return;
          if (pinnedIds.includes(pinId)) {
            pinnedIds = pinnedIds.filter((id) => id !== pinId);
          } else {
            pinnedIds.push(pinId);
          }
          try {
            localStorage.setItem("cliniportal_pinned_cheatsheets", JSON.stringify(pinnedIds));
          } catch (e2) {
          }
          renderCheatsheets();
        });
      });
      grid.querySelectorAll("[data-expand-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-expand-id");
          if (!id) return;
          if (expandedCards.has(id)) expandedCards.delete(id);
          else expandedCards.add(id);
          renderCheatsheets();
        });
      });
      grid.querySelectorAll("[data-diagram-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-diagram-id");
          if (!id) return;
          if (diagramOpenCards.has(id)) diagramOpenCards.delete(id);
          else diagramOpenCards.add(id);
          renderCheatsheets();
        });
      });
      grid.querySelectorAll("[data-mode-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-mode-id");
          const mode = btn.getAttribute("data-mode");
          if (!id) return;
          if (mode === "calc") calcModeCards.add(id);
          else calcModeCards.delete(id);
          renderCheatsheets();
        });
      });
      grid.querySelectorAll(".cs-calc-box").forEach((boxEl) => {
        const box = boxEl;
        computeMiniCalc(box);
        box.querySelectorAll("input, select").forEach((input) => {
          input.addEventListener("input", () => {
            const k = input.getAttribute("data-k");
            if (k === "a75" && input.checked) {
              const other = box.querySelector('input[data-k="a65"]');
              if (other) other.checked = false;
            } else if (k === "a65" && input.checked) {
              const other = box.querySelector('input[data-k="a75"]');
              if (other) other.checked = false;
            }
            computeMiniCalc(box);
          });
          input.addEventListener("change", () => computeMiniCalc(box));
        });
        box.querySelectorAll(".cs-preset-chip").forEach((chip) => {
          chip.addEventListener("click", (e) => {
            e.stopPropagation();
            box.querySelectorAll(".cs-preset-chip").forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            const mgIn = box.querySelector('input[data-k="mg"]');
            const volIn = box.querySelector('input[data-k="vol"]');
            if (mgIn) mgIn.value = chip.getAttribute("data-vp-mg") || "4";
            if (volIn) volIn.value = chip.getAttribute("data-vp-vol") || "50";
            computeMiniCalc(box);
          });
        });
      });
      grid.querySelectorAll(".cs-timer-preset").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const tid = btn.getAttribute("data-timer-id") || "";
          const idx = parseInt(btn.getAttribute("data-preset-idx") || "0", 10);
          const item = CLINICAL_CHEATSHEETS_DATA.find((i) => i.id === tid);
          const st = timerStates.get(tid);
          if (!(item == null ? void 0 : item.timerPresets) || !st) return;
          if (st.intervalId) {
            clearInterval(st.intervalId);
            st.intervalId = null;
          }
          const preset = item.timerPresets[idx];
          st.duration = preset.seconds;
          st.remaining = preset.seconds;
          st.label = preset.eventLabel || preset.label;
          st.running = false;
          renderCheatsheets();
        });
      });
      grid.querySelectorAll("[data-timer-action]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const tid = btn.getAttribute("data-timer-id") || "";
          const action = btn.getAttribute("data-timer-action") || "";
          const st = timerStates.get(tid);
          if (!st) return;
          if (action === "toggle") {
            if (st.running) {
              if (st.intervalId) clearInterval(st.intervalId);
              st.intervalId = null;
              st.running = false;
            } else {
              if (st.remaining <= 0) st.remaining = st.duration;
              st.running = true;
              st.logs.unshift(`${nowTimeStr()} \u2014 B\u1EAFt \u0111\u1EA7u \u0111\u1EBFm (${formatMMSS(st.duration)})`);
              st.intervalId = window.setInterval(() => {
                st.remaining = Math.max(0, st.remaining - 1);
                const disp = document.querySelector(`[data-timer-display="${tid}"]`);
                if (disp) disp.textContent = formatMMSS(st.remaining);
                if (st.remaining === 0) {
                  if (st.intervalId) clearInterval(st.intervalId);
                  st.intervalId = null;
                  st.running = false;
                  st.logs.unshift(`${nowTimeStr()} \u2014 H\u1EBET GI\u1EDC: ${st.label}`);
                  renderCheatsheets();
                }
              }, 1e3);
            }
            renderCheatsheets();
          } else if (action === "reset") {
            if (st.intervalId) clearInterval(st.intervalId);
            st.intervalId = null;
            st.running = false;
            st.remaining = st.duration;
            renderCheatsheets();
          } else if (action === "log") {
            st.logs.unshift(`${nowTimeStr()} \u2014 ${st.label}`);
            renderCheatsheets();
          } else if (action === "copy-log") {
            copyToClipboard(st.logs.slice().reverse().join("\n"), btn, "\u0110\xE3 ch\xE9p");
          }
        });
      });
      grid.querySelectorAll(".cheatsheet-action-link").forEach((link) => {
        link.addEventListener("click", () => closeCheatsheetModal());
      });
      grid.querySelectorAll(".cheatsheet-copy-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cardId = btn.getAttribute("data-copy-id");
          const item = CLINICAL_CHEATSHEETS_DATA.find((d) => d.id === cardId);
          if (!item) return;
          const copyText = stripInlineBold(
            [
              `[${item.title}]`,
              item.summary,
              "---",
              item.details.firstLine,
              ...item.details.dosing.map((d) => `\u2022 ${d}`),
              ...item.details.secondary ? ["L\u01B0u \xFD:", ...item.details.secondary.map((s) => `- ${s}`)] : [],
              "---",
              "Ngu\u1ED3n: CliniPortal MedLens \u2014 Tra C\u1EE9u Nhanh L\xE2m S\xE0ng"
            ].join("\n")
          );
          copyToClipboard(copyText, btn);
        });
      });
    }
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(
        "#header-cheatsheets-btn, .open-cheatsheet-btn, .cheatsheet-trigger-btn, #openCheatsheetModalBtn"
      );
      if (trigger) {
        e.preventDefault();
        openCheatsheetModal();
      }
    });
    if (closeBtn) closeBtn.addEventListener("click", closeCheatsheetModal);
    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeCheatsheetModal();
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentQuery = searchInput.value;
        if (focusedCardId && currentQuery.trim() !== "") {
          focusedCardId = null;
        }
        renderCheatsheets();
      });
    }
    if (filterControls) {
      filterControls.querySelectorAll(".cheatsheet-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          filterControls.querySelectorAll(".cheatsheet-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentFilter = btn.getAttribute("data-filter") || "all";
          focusedCardId = null;
          renderCheatsheets();
        });
      });
    }
    if (compactToggleBtn) {
      compactToggleBtn.addEventListener("click", () => {
        compactMode = !compactMode;
        expandedCards.clear();
        compactToggleBtn.classList.toggle("active", !compactMode);
        compactToggleBtn.innerHTML = compactMode ? '<i class="fa-solid fa-compress-arrows-alt"></i> <span>G\u1ECDn</span>' : '<i class="fa-solid fa-maximize"></i> <span>\u0110\u1EA7y \u0111\u1EE7</span>';
        renderCheatsheets();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.altKey && (e.key === "q" || e.key === "Q")) {
        e.preventDefault();
        if (modalOverlay == null ? void 0 : modalOverlay.classList.contains("active")) {
          closeCheatsheetModal();
        } else {
          openCheatsheetModal();
        }
        return;
      }
      if (e.key === "Escape" && (modalOverlay == null ? void 0 : modalOverlay.classList.contains("active"))) {
        if (focusedCardId) {
          e.stopImmediatePropagation();
          focusedCardId = null;
          renderCheatsheets();
        } else {
          closeCheatsheetModal();
        }
      }
    });
    if (typeof window !== "undefined") {
      window.openCheatsheetModal = openCheatsheetModal;
      window.closeCheatsheetModal = closeCheatsheetModal;
    }
  }

  // <stdin>
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initClinicalCheatsheetsEngine);
    } else {
      initClinicalCheatsheetsEngine();
    }
  }
})();

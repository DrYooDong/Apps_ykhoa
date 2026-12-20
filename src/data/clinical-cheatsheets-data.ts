/**
 * Clinical Cheatsheets & Quick Reference Data Bundle (clinical-cheatsheets-data.ts)
 * Path: src/data/clinical-cheatsheets-data.ts
 *
 * CliniPortal 2.0 — Bedside Command Center (34 thẻ chuẩn EBM):
 * 1. Phác đồ nhanh (10): Phản vệ BYT, NSTEMI, STEMI, Sepsis Hour-1, Đột quỵ rTPA,
 *    Tăng HA cấp cứu, DKA, Tăng Kali máu, Hen nguy kịch, ACLS Ngừng tuần hoàn.
 * 2. Thuốc & Pha BTĐ (7): Noradrenaline, Adrenaline, Dobutamine, Nicardipine,
 *    Nitroglycerin, Insulin IV, Liều cấp cứu Nhi khoa (PALS).
 * 3. Xét nghiệm & Báo động (5): Điện giải, ABG & Lactate, Huyết học & Đông máu,
 *    Sinh hóa Tim-Thận-Gan, Quy đổi đơn vị & Hiệu chỉnh điện giải.
 * 4. Công cụ (4): BMI/IBW/ABW, CrCl (Cockcroft-Gault), eGFR (CKD-EPI 2021),
 *    Dịch truyền duy trì (4-2-1) & Bỏng (Parkland).
 * 5. Thang điểm (8): NEWS2, qSOFA, CURB-65, SIRS, SOFA, PSI, CHA2DS2-VASc, GCS.
 */

export type CheatsheetCategory =
  | 'Red flags'
  | 'Phác đồ nhanh'
  | 'Lý thuyết nhanh'
  | 'Thuốc & Pha BTĐ'
  | 'Xét nghiệm & Báo động'
  | 'Công cụ'
  | 'Thang điểm';

export type CheatsheetCalcType =
  | 'bmi'
  | 'crcl'
  | 'egfr'
  | 'unit'
  | 'fluid'
  | 'vasopressor'
  | 'peds'
  | 'weight-bolus'
  | 'rtpa'
  | 'insulin'
  | 'qsofa'
  | 'curb65'
  | 'sirs'
  | 'cha2ds2'
  | 'gcs'
  | 'news2'
  | 'crp-pct';

export interface CheatsheetTimerPreset {
  label: string;
  seconds: number;
  eventLabel?: string;
}

export interface ClinicalCheatsheetItem {
  id: string;
  title: string;
  category: CheatsheetCategory;
  badge: string;
  badgeClass: string;
  icon: string;
  summary: string;
  details: {
    firstLine: string;
    dosing: string[];
    secondary?: string[];
  };
  tags: string[];
  synonyms?: string[];
  actionUrl?: string;
  actionText?: string;
  calcType?: CheatsheetCalcType;
  calcConfig?: Record<string, any>;
  timerPresets?: CheatsheetTimerPreset[];
  diagramSvg?: string;
  diagramCaption?: string;
}

export const CLINICAL_CHEATSHEETS_DATA: ClinicalCheatsheetItem[] = [
  // ══════════════════════════════════════════════════════════
  // NHÓM 0: LÝ THUYẾT NHANH (SƠ ĐỒ & KIẾN THỨC CỐT LÕI 15 GIÂY)
  // ══════════════════════════════════════════════════════════
  {
    id: 'theory-crp-pct-kinetics',
    title: 'Động Học & Giá Trị Lâm Sàng CRP, PCT (và IG%)',
    category: 'Lý thuyết nhanh',
    badge: 'THEORY • BIOMARKER',
    badgeClass: 'badge-primary',
    icon: 'fa-chart-line',
    summary:
      'Mốc thời gian tăng/đỉnh/T½ của IG% → PCT → CRP, ngưỡng cắt nhiễm khuẩn và quy tắc ngừng kháng sinh SSC 2021.',
    diagramCaption: 'Động học tương đối IG% • PCT • CRP theo thời gian từ kích thích viêm (−24h đến >48h)',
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
      <text x="210" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">0h: Kích thích / sepsis</text>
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
      <text x="141" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">IG% sớm −24h</text>
      <text x="141" y="130" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--color-text-muted, #64748b)">AUC 0.818 trước LS</text>
      <rect x="378" y="32" width="184" height="36" rx="7" fill="var(--color-surface, #ffffff)" stroke="#0284c7" stroke-width="1.4" />
      <text x="470" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">Đỉnh PCT: 6–12 giờ</text>
      <text x="470" y="61" text-anchor="middle" font-size="10" font-weight="600" fill="var(--color-text-muted, #64748b)">Duy trì 8–24h • T½: 18–24h</text>
      <rect x="612" y="32" width="214" height="36" rx="7" fill="var(--color-surface, #ffffff)" stroke="#f59e0b" stroke-width="1.4" />
      <text x="719" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">Đỉnh CRP: 24–48 giờ</text>
      <text x="719" y="61" text-anchor="middle" font-size="10" font-weight="600" fill="var(--color-text-muted, #64748b)">Bán thải huyết thanh ~19 giờ</text>
      <rect x="238" y="176" width="136" height="34" rx="6" fill="var(--color-surface, #ffffff)" stroke="#0284c7" stroke-width="1.1" />
      <text x="306" y="190" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">PCT bắt đầu tăng</text>
      <text x="306" y="204" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--color-text-muted, #64748b)">2–4h (tăng nhanh 2–6h)</text>
      <rect x="462" y="226" width="142" height="34" rx="6" fill="var(--color-surface, #ffffff)" stroke="#f59e0b" stroke-width="1.1" />
      <text x="533" y="240" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">CRP bắt đầu tăng</text>
      <text x="533" y="254" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--color-text-muted, #64748b)">6–8h (hoặc 12–24h)</text>
      <text x="34" y="159" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)" transform="rotate(-90 34 159)">Mức độ tăng tương đối</text>
      <line x1="70" y1="284" x2="880" y2="284" stroke="var(--color-text, #0f172a)" stroke-width="1.4" opacity="0.6" />
      <text x="118" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">−24h</text>
      <text x="210" y="308" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">0h</text>
      <text x="330" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">2–4h</text>
      <text x="450" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">6–8h</text>
      <text x="580" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)">12–24h</text>
      <text x="710" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">24–48h</text>
      <text x="840" y="308" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text-muted, #64748b)">&gt; 48h</text>
      <text x="475" y="338" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Thời gian từ khi kích thích viêm / chẩn đoán lâm sàng (giờ)</text>
    </svg>`,
    details: {
      firstLine: 'Mốc động học & ngưỡng cắt dễ quên:',
      dosing: [
        '**IG% (CTM sớm):** Tăng sớm **−24h** trước Sepsis-3 (cut-off **> 0.45–1.0%**); **NLR ≥ 6** cảnh báo tử vong 72h.',
        '**PCT** (bị ức chế bởi IFN-γ trong virus): Tăng **2–4h** • Đỉnh **6–12h** • T½ **18–24h**. Cut-off **> 0.5 ng/mL** gợi ý vi khuẩn (Sp ~90%).',
        '**CRP** (gan tổng hợp qua IL-6): Tăng **6–8h** • Đỉnh **24–48h** • T½ **~19h**. Nhạy cao, đặc hiệu thấp (~65%); **> 50 mg/L** (~90% nhiễm khuẩn).',
        '**Phối hợp CRP + PCT:** Đẩy hiệu suất chẩn đoán lên **AUC 0.91** (Sn 92%, Sp 93%).'
      ],
      secondary: [
        '**SSC 2021:** **KHÔNG** dùng đơn độc PCT để trì hoãn khởi trị KS; **DÙNG** PCT để **NGỪNG KS** khi giảm **≥ 80–90%** so với đỉnh hoặc **< 0.5 ng/mL**.',
        '**Cạm bẫy đơn vị 10x:** **5.0 mg/dL = 50 mg/L** (Bình thường < 3 mg/L; Nhẹ 3–10; Vừa 10–100; Rõ rệt **> 100 mg/L**).',
        '**Bất tương hợp (CRP rất cao + PCT thấp):** Nghĩ 2 nhóm — **viêm không nhiễm trùng** (SLE, viêm tụy, NMCT) HOẶC **ổ áp xe khu trú kín**.'
      ]
    },
    tags: ['CRP', 'PCT', 'Procalcitonin', 'IG%', 'NLR', 'Marker viêm', 'Sepsis', 'SSC 2021'],
    synonyms: ['dong hoc crp', 'dong hoc pct', 'marker viem', 'nhiem khuan', 'viem nhiem', 'presepsin', 'mdw', 'ly thuyet'],
    actionUrl: '#/clinical-handbook/truyen-nhiem/sot-crnn/fuo-04-gia-tri-dong-hoc-marker-viem-nhiem',
    actionText: 'Đọc bài đầy đủ'
  },
  {
    id: 'theory-antibiotic-moa',
    title: 'Phân Loại Kháng Sinh Theo Cơ Chế Tác Động',
    category: 'Lý thuyết nhanh',
    badge: 'THEORY • KHÁNG SINH',
    badgeClass: 'badge-purple',
    icon: 'fa-capsules',
    summary:
      '5 đích tác động phân tử trên tế bào vi khuẩn, phân biệt Diệt khuẩn vs Kìm khuẩn và các ngoại lệ kinh điển dễ nhầm.',
    diagramCaption: 'Bản đồ 5 đích tác động phân tử của kháng sinh trên tế bào vi khuẩn',
    diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <rect x="6" y="6" width="988" height="458" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />
      <text x="500" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="var(--color-text, #0f172a)">5 ĐÍCH TÁC ĐỘNG PHÂN TỬ CỦA KHÁNG SINH</text>
      <text x="500" y="56" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-text-muted, #64748b)">Xanh lá: Diệt khuẩn (Bactericidal)  •  Vàng cam: Kìm khuẩn (Bacteriostatic)</text>

      <g transform="translate(24, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(2, 132, 199, 0.08)" stroke="#0284c7" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#0284c7" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">1. ỨC CHẾ VÁCH TẾ BÀO</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Đích: PBP (Transpeptidase) &amp; D-Ala-D-Ala</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#0284c7">• Beta-lactam:</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Penicillin, Cepha, Carbapenem, Aztreonam</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#0284c7">• Glycopeptide:</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Vancomycin, Teicoplanin</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">✓ Diệt khuẩn (Vanco kìm khuẩn Enterococcus)</text>
      </g>

      <g transform="translate(349, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(139, 92, 246, 0.08)" stroke="#8b5cf6" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#8b5cf6" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">2. ỨC CHẾ PROTEIN (RIBOSOME)</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Đích: Tiểu phần 30S hoặc 50S (70S)</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#7c3aed">• 30S ("AT"):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Aminoglycoside (diệt), Tetracycline (kìm)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#7c3aed">• 50S ("CELL"):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Cloramphenicol, Macrolide, Linezolid, Clinda</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#d97706">✓ Đa số kìm khuẩn (Trừ Aminoglycoside)</text>
      </g>

      <g transform="translate(674, 74)">
        <rect x="0" y="0" width="302" height="176" rx="10" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" stroke-width="1.4" />
        <rect x="10" y="10" width="282" height="28" rx="6" fill="#ef4444" />
        <text x="151" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">3. ỨC CHẾ ACID NUCLEIC</text>
        <text x="151" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Đích: DNA Gyrase / Topo IV • RNA Pol</text>
        <line x1="16" y1="68" x2="286" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#dc2626">• Fluoroquinolone:</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Cipro, Levo, Moxifloxacin (DNA Gyrase/IV)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#dc2626">• Rifampin &amp; Metronidazole:</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">RNA Polymerase • Phá xoắn DNA kỵ khí</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">✓ Diệt khuẩn (phụ thuộc nồng độ)</text>
      </g>

      <g transform="translate(150, 270)">
        <rect x="0" y="0" width="335" height="176" rx="10" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" stroke-width="1.4" />
        <rect x="10" y="10" width="315" height="28" rx="6" fill="#f59e0b" />
        <text x="167" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">4. ỨC CHẾ CHUYỂN HÓA FOLIC ACID</text>
        <text x="167" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Đích: Dihydropteroate Synthase &amp; DHFR</text>
        <line x1="16" y1="68" x2="319" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#d97706">• Sulfamethoxazole (SMX):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Cạnh tranh PABA (bước 1 tổng hợp DHF)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#d97706">• Trimethoprim (TMP):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Ức chế DHFR (bước 2 tạo THF hoạt tính)</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#059669">✓ Đơn độc: Kìm khuẩn • Phối hợp (1:5): Diệt khuẩn</text>
      </g>

      <g transform="translate(515, 270)">
        <rect x="0" y="0" width="335" height="176" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.4" />
        <rect x="10" y="10" width="315" height="28" rx="6" fill="#10b981" />
        <text x="167" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">5. PHÁ HỦY MÀNG TẾ BÀO CHẤT</text>
        <text x="167" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-text, #0f172a)">Đích: LPS màng ngoài Gram (−) • Khử cực Gram (+)</text>
        <line x1="16" y1="68" x2="319" y2="68" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
        <text x="20" y="88" font-size="11" font-weight="700" fill="#059669">• Polymyxin (Colistin, Polymyxin B):</text>
        <text x="28" y="104" font-size="10.5" fill="var(--color-text-muted, #64748b)">Phá màng ngoài Gram (−) đa kháng (CRE, CRAB)</text>
        <text x="20" y="124" font-size="11" font-weight="700" fill="#059669">• Lipopeptide (Daptomycin):</text>
        <text x="28" y="140" font-size="10.5" fill="var(--color-text-muted, #64748b)">Rò rỉ K⁺ khử cực màng Gram (+) (MRSA, VRE)</text>
        <text x="20" y="162" font-size="11" font-weight="800" fill="#dc2626">✓ Diệt khuẩn nhanh • KHÔNG dùng Dapto cho viêm phổi</text>
      </g>
    </svg>`,
    details: {
      firstLine: '5 đích tác động cốt lõi (Cơ chế → Nhóm thuốc → Diệt/Kìm khuẩn):',
      dosing: [
        '**1. Vách tế bào** (PBP / D-Ala-D-Ala) — **DIỆT KHUẨN:** **Beta-lactam** (Penicillin, Cepha, Carbapenem, Aztreonam), **Glycopeptide** (Vancomycin, Teicoplanin).',
        '**2. Ribosome 30S:** **Aminoglycoside** (Gentamicin, Amikacin — **DIỆT KHUẨN**); **Tetracycline/Glycylcycline** (Doxycycline, Tigecycline — **KÌM KHUẨN**).',
        '**3. Ribosome 50S** — **KÌM KHUẨN:** **Macrolide** (Azithro, Clarithro), **Lincosamide** (Clindamycin), **Oxazolidinone** (Linezolid), **Cloramphenicol**.',
        '**4. Acid Nucleic** — **DIỆT KHUẨN:** **Fluoroquinolone** (Cipro, Levo, Moxi — DNA Gyrase/Topo IV), **Rifampin** (RNA Pol), **Metronidazole** (phá xoắn DNA kỵ khí).',
        '**5. Acid Folic & Màng tế bào** — **DIỆT KHUẨN:** **TMP-SMX** (chặn 2 bước PABA & DHFR); **Colistin/Polymyxin B** (màng LPS Gram −); **Daptomycin** (khử cực màng Gram +).'
      ],
      secondary: [
        '**Mẹo nhớ 30S vs 50S:** "Mua **AT** ở 30, **CELL** ở 50" — **A**minoglycoside, **T**etracycline (**30S**); **C**loramphenicol, **E**rythro/Macrolide, **L**inezolid, c**L**indamycin (**50S**).',
        '**3 ngoại lệ dễ nhầm:** (1) **Aminoglycoside** ức chế 30S nhưng **DIỆT KHUẨN**; (2) **TMP + SMX** đơn độc kìm khuẩn nhưng phối hợp 1:5 **DIỆT KHUẨN hiệp đồng**; (3) **Vancomycin** chỉ **KÌM KHUẨN** trên Enterococcus.',
        '**Cạm bẫy kinh điển:** **KHÔNG dùng Daptomycin** điều trị **viêm phổi** vì bị surfactant phế nang bất hoạt hoàn toàn.'
      ]
    },
    tags: ['Kháng sinh', 'Cơ chế tác động', 'Beta-lactam', 'Ribosome 30S/50S', 'Diệt khuẩn', 'Kìm khuẩn', 'AWaRe'],
    synonyms: [
      'khang sinh',
      'co che tac dong',
      'phan loai khang sinh',
      'diet khuan',
      'kim khuan',
      'beta lactam',
      'aminoglycoside',
      'quinolone',
      'macrolide',
      'tetracycline',
      'vancomycin',
      'daptomycin',
      'colistin',
      'linezolid',
      'moa'
    ],
    actionUrl: '#/basic-medical/antibiotics/module2-phan-loai-aware/ks-2-1-co-che-tac-dung-cau-truc-hoa-hoc',
    actionText: 'Đọc bài đầy đủ'
  },
  {
    id: 'theory-hbv-paraclinical',
    title: 'Cận Lâm Sàng Cho HBV (BYT 2026 / EASL / APASL)',
    category: 'Lý thuyết nhanh',
    badge: 'THEORY • HBV',
    badgeClass: 'badge-success',
    icon: 'fa-virus',
    summary:
      'Lưu đồ 4 bước cận lâm sàng HBV: Sàng lọc đầu tay → 4 trụ cột khi HBsAg (+) → Ngưỡng khởi trị NAs → Lịch theo dõi định kỳ.',
    diagramCaption: 'Lưu đồ tổng quát tiếp cận cận lâm sàng HBV (QĐ 1740/QĐ-BYT 2026 • EASL 2025 • APASL 2026)',
    diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <defs>
        <marker id="hbvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-muted, #64748b)" />
        </marker>
      </defs>
      <rect x="6" y="6" width="948" height="508" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />

      <!-- Step 1 -->
      <rect x="240" y="20" width="480" height="44" rx="8" fill="rgba(2, 132, 199, 0.12)" stroke="#0284c7" stroke-width="1.5" />
      <text x="480" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">BƯỚC 1: SÀNG LỌC ĐẦU TAY</text>
      <text x="480" y="55" text-anchor="middle" font-size="11" font-weight="600" fill="var(--color-text, #0f172a)">HBsAg (định tính) &amp; anti-HBc Total</text>

      <!-- Branch lines Step 1 -> HBsAg(-) / HBsAg(+) -->
      <path d="M 480 64 L 480 82 M 210 82 L 700 82 M 210 82 L 210 98 M 700 82 L 700 98" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hbvArr)" />

      <!-- Left: HBsAg (-) -->
      <rect x="115" y="100" width="190" height="32" rx="7" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.4" />
      <text x="210" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">HBsAg (−) → XN anti-HBs</text>

      <path d="M 210 132 L 210 148 M 110 148 L 310 148 M 110 148 L 110 164 M 310 148 L 310 164" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hbvArr)" />

      <rect x="24" y="166" width="172" height="58" rx="8" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" stroke-width="1.2" />
      <text x="110" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">anti-HBs &lt; 10 IU/L</text>
      <text x="110" y="203" text-anchor="middle" font-size="10.2" fill="var(--color-text-muted, #64748b)">Chưa có miễn dịch</text>
      <text x="110" y="217" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">→ Tiêm vắc-xin HBV</text>

      <rect x="214" y="166" width="192" height="58" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.2" />
      <text x="310" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">anti-HBs ≥ 10 IU/L</text>
      <text x="310" y="203" text-anchor="middle" font-size="10.2" fill="var(--color-text-muted, #64748b)">Đã có miễn dịch bảo vệ</text>
      <text x="310" y="217" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">(anti-HBc + nhiễm cũ / − tiêm)</text>

      <!-- Right: HBsAg (+) -->
      <rect x="460" y="100" width="476" height="124" rx="9" fill="rgba(239, 68, 68, 0.07)" stroke="#ef4444" stroke-width="1.5" />
      <rect x="470" y="109" width="456" height="26" rx="5" fill="#dc2626" />
      <text x="698" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">HBsAg (+) → BƯỚC 2: ĐÁNH GIÁ TOÀN DIỆN (4 TRỤ CỘT)</text>
      <text x="476" y="154" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">1. Vi rút: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">HBV DNA (RT-PCR), HBeAg/anti-HBe, qHBsAg / HBcrAg</tspan></text>
      <text x="476" y="173" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">2. Gan &amp; máu: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">ALT/AST (ULN 30 nam / 19 nữ), Bili, Alb, PT/INR, CTM (PLT)</tspan></text>
      <text x="476" y="192" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">3. Xơ hóa gan: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">APRI, FIB-4, FibroScan (≥F2: &gt;7 kPa; F4: &gt;11–14 kPa)</tspan></text>
      <text x="476" y="211" font-size="10.8" font-weight="700" fill="var(--color-text, #0f172a)">4. Đồng nhiễm &amp; Thận: <tspan font-weight="500" fill="var(--color-text-muted, #64748b)">anti-HCV/HDV/HIV, Cre/eGFR, Phosphat, nước tiểu, lipid</tspan></text>

      <!-- Step 2 -> Step 3 -->
      <path d="M 698 224 L 698 244 M 248 244 L 712 244 M 248 244 L 248 260 M 712 244 L 712 260" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hbvArr)" />

      <!-- Step 3 Left: Treat NAs -->
      <rect x="24" y="262" width="448" height="236" rx="10" fill="rgba(2, 132, 199, 0.06)" stroke="#0284c7" stroke-width="1.5" />
      <rect x="34" y="272" width="428" height="26" rx="6" fill="#0284c7" />
      <text x="248" y="289" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">CÓ CHỈ ĐỊNH NAs (TDF / TAF / ETV) → THEO DÕI ĐANG ĐIỀU TRỊ</text>
      <text x="40" y="317" font-size="10.8" font-weight="800" fill="#0284c7">Chỉ định khi có ≥ 1 tiêu chí:</text>
      <text x="40" y="334" font-size="10.5" fill="var(--color-text, #0f172a)">• Xơ gan (F4) hoặc ≥F2 (APRI &gt; 0,5 / FibroScan &gt; 7 kPa)</text>
      <text x="40" y="350" font-size="10.5" fill="var(--color-text, #0f172a)">• HBV DNA &gt; 2.000 IU/mL + ALT &gt; ULN</text>
      <text x="40" y="366" font-size="10.5" fill="var(--color-text, #0f172a)">• HBV DNA (+) + Yếu tố nguy cơ cao (HCC, đồng nhiễm, UCMD, ĐTĐ...)</text>
      <line x1="38" y1="378" x2="458" y2="378" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="40" y="396" font-size="10.8" font-weight="800" fill="#059669">Lịch theo dõi đang điều trị:</text>
      <text x="40" y="414" font-size="10.5" fill="var(--color-text-muted, #64748b)">• CTM, ALT, AST, Creatinin/eGFR: mỗi 12–24 tuần (+ Bili/Alb/INR nếu xơ gan)</text>
      <text x="40" y="432" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Định lượng HBV DNA: tuần 12, 24, 48 → sau đó mỗi 24–48 tuần</text>
      <text x="40" y="450" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Tầm soát HCC: Siêu âm + AFP / AFP-L3 / PIVKA-II mỗi 24 tuần</text>
      <text x="40" y="468" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Đánh giá xơ hóa gan: mỗi 24–48 tuần • HBeAg/anti-HBe: mỗi 48 tuần</text>
      <text x="40" y="486" font-size="10.2" font-weight="700" fill="#dc2626">★ Tái khám tuân thủ: mỗi 12 tuần năm đầu / xơ gan</text>

      <!-- Step 3 Right: Untreated -->
      <rect x="488" y="262" width="448" height="236" rx="10" fill="rgba(139, 92, 246, 0.06)" stroke="#8b5cf6" stroke-width="1.5" />
      <rect x="498" y="272" width="428" height="26" rx="6" fill="#7c3aed" />
      <text x="712" y="289" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">CHƯA CHỈ ĐỊNH NAs → THEO DÕI ĐỊNH KỲ</text>
      <text x="504" y="317" font-size="10.8" font-weight="800" fill="#7c3aed">Điều kiện chưa khởi trị:</text>
      <text x="504" y="334" font-size="10.5" fill="var(--color-text, #0f172a)">• HBV DNA &lt; 2.000 IU/mL</text>
      <text x="504" y="350" font-size="10.5" fill="var(--color-text, #0f172a)">• ALT bình thường liên tục &amp; không xơ hóa đáng kể</text>
      <text x="504" y="366" font-size="10.5" fill="var(--color-text, #0f172a)">• Không có yếu tố nguy cơ cao kèm theo</text>
      <line x1="502" y1="378" x2="922" y2="378" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="396" font-size="10.8" font-weight="800" fill="#059669">Lịch theo dõi chưa điều trị:</text>
      <text x="504" y="414" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Lâm sàng, CTM/Tiểu cầu, ALT, AST: mỗi 3–6 tháng năm đầu → 6–12 tháng</text>
      <text x="504" y="432" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Định lượng HBV DNA &amp; HBeAg: mỗi 24–48 tuần</text>
      <text x="504" y="450" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Rút ngắn 3–6 tháng nếu HBV DNA dao động 2.000–20.000 IU/mL</text>
      <text x="504" y="468" font-size="10.5" fill="var(--color-text-muted, #64748b)">• Tầm soát HCC: Siêu âm + AFP mỗi 24–48 tuần (mỗi 24 tuần nếu nguy cơ)</text>
    </svg>`,
    details: {
      firstLine: 'Trình tự 4 bước cận lâm sàng & ngưỡng quyết định (QĐ 1740/QĐ-BYT 2026):',
      dosing: [
        '**Bước 1 — Sàng lọc (HBsAg & anti-HBc Total):** **HBsAg (+) > 6 tháng** = Viêm gan B mạn. **HBsAg (−)** kiểm tra **anti-HBs**: **< 10 IU/L** → tiêm vắc-xin; **≥ 10 IU/L** → đã miễn dịch (**anti-HBc +** nhiễm cũ; **anti-HBc −** sau tiêm).',
        '**Bước 2 — 4 trụ cột khi HBsAg (+):** (1) **Vi rút:** HBV DNA (RT-PCR), HBeAg/anti-HBe, qHBsAg/HBcrAg; (2) **Gan & máu:** ALT/AST (ULN **30 U/L nam**, **19 U/L nữ**), Bilirubin, Albumin, PT/INR, CTM/Tiểu cầu; (3) **Xơ hóa:** **APRI**, FIB-4, **FibroScan** (≥F2 **> 7 kPa**; F4 **> 11–14 kPa**); (4) **Đồng nhiễm & Thận:** anti-HCV/HDV/HIV, Creatinin/eGFR, Phosphat, nước tiểu, đường/lipid.',
        '**Bước 3 — Chỉ định NAs ngay (TDF/TAF/ETV) khi có ≥ 1 tiêu chí:** (1) **Xơ gan (F4)** hoặc **≥F2** (**APRI > 0,5** / **FibroScan > 7 kPa**) bất kể ALT/DNA; (2) **HBV DNA > 2.000 IU/mL** + **ALT > ULN**; (3) **HBV DNA (+)** + **yếu tố nguy cơ cao** (gia đình HCC/xơ gan, đồng nhiễm HCV/HDV/HIV, ức chế miễn dịch/hóa trị, ĐTĐ/MASLD, biểu hiện ngoài gan, tái phát sau ngừng NAs).',
        '**Bước 4A — Theo dõi ĐANG điều trị NAs:** CTM, ALT, AST, Creatinin/eGFR mỗi **12–24 tuần** (+ Bili/Alb/INR nếu xơ gan); **HBV DNA** tuần **12, 24, 48** rồi mỗi **24–48 tuần**; **HBeAg/anti-HBe** mỗi **48 tuần**; **HCC** (Siêu âm + AFP/AFP-L3/PIVKA-II) mỗi **24 tuần**; **Xơ hóa** mỗi **24–48 tuần**.',
        '**Bước 4B — Theo dõi CHƯA điều trị NAs:** CTM/Tiểu cầu, ALT, AST mỗi **3–6 tháng** năm đầu rồi **6–12 tháng**; **HBV DNA & HBeAg** mỗi **24–48 tuần** (rút còn **3–6 tháng** nếu DNA **2.000–20.000 IU/mL**); **HCC** (Siêu âm + AFP) mỗi **24–48 tuần** (mỗi **24 tuần** nếu có nguy cơ).'
      ],
      secondary: [
        '**Ngưỡng ALT chuẩn hóa dễ quên:** ULN là **30 U/L (nam)** và **19 U/L (nữ)** — thấp hơn ngưỡng máy xét nghiệm (~40 U/L), tránh bỏ sót chỉ định NAs.',
        '**Không chờ ALT tăng ở ca xơ hóa:** Có **APRI > 0,5** hoặc **FibroScan > 7 kPa** (≥F2) là khởi trị **NAs ngay** bất kể ALT hay tải lượng HBV DNA.',
        '**Bẫy tiền điều trị thận:** Luôn đo **Creatinin/eGFR + Phosphat máu + Tổng phân tích nước tiểu** trước khi chọn **TDF** vs **TAF/ETV**.'
      ]
    },
    tags: ['HBV', 'Viêm gan B', 'HBsAg', 'HBV DNA', 'APRI', 'FibroScan', 'NAs', 'HCC', 'BYT 2026'],
    synonyms: [
      'viem gan b',
      'hbv',
      'can lam sang hbv',
      'hbsag',
      'anti hbc',
      'anti hbs',
      'hbv dna',
      'apri',
      'fibroscan',
      'pivka',
      'afp',
      'tdf',
      'taf',
      'etv',
      'xo gan'
    ],
    actionUrl: '#/clinical-handbook/truyen-nhiem/viem-gan-b/hbv-01-tieu-chuan-chan-doan-va-cam-bay',
    actionText: 'Đọc bài đầy đủ'
  },
  {
    id: 'theory-hcv-paraclinical',
    title: 'Cận Lâm Sàng Cho HCV (Sàng Lọc → DAA → SVR12)',
    category: 'Lý thuyết nhanh',
    badge: 'THEORY • HCV',
    badgeClass: 'badge-warning',
    icon: 'fa-microscope',
    summary:
      'Lưu đồ 4 bước cận lâm sàng HCV: Sàng lọc Anti-HCV → Khẳng định HCV RNA/HCVcAg → Đánh giá trước DAA → Theo dõi & SVR12.',
    diagramCaption: 'Lưu đồ tổng quát tiếp cận cận lâm sàng HCV (Sàng lọc → Khẳng định → Trước DAA → SVR12)',
    diagramSvg: `<svg class="cs-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" font-family="'Plus Jakarta Sans', -apple-system, sans-serif">
      <defs>
        <marker id="hcvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-muted, #64748b)" />
        </marker>
      </defs>
      <rect x="6" y="6" width="948" height="508" rx="12" fill="var(--color-surface, #ffffff)" stroke="var(--color-border, #cbd5e1)" stroke-width="1.2" />

      <!-- Step 1 -->
      <rect x="240" y="20" width="480" height="44" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" stroke-width="1.5" />
      <text x="480" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">BƯỚC 1: SÀNG LỌC HUYẾT THANH HỌC</text>
      <text x="480" y="55" text-anchor="middle" font-size="11" font-weight="600" fill="var(--color-text, #0f172a)">Anti-HCV (Test nhanh RDT hoặc ELISA / CLIA)</text>

      <!-- Step 1 branches -->
      <path d="M 480 64 L 480 82 M 210 82 L 700 82 M 210 82 L 210 98 M 700 82 L 700 98" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hcvArr)" />

      <!-- Left: Anti-HCV (-) -->
      <rect x="115" y="100" width="190" height="30" rx="7" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.4" />
      <text x="210" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Anti-HCV (−)</text>

      <path d="M 210 130 L 210 146 M 106 146 L 314 146 M 106 146 L 106 162 M 314 146 L 314 162" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hcvArr)" />

      <rect x="22" y="164" width="168" height="74" rx="8" fill="rgba(16, 185, 129, 0.07)" stroke="#10b981" stroke-width="1.2" />
      <text x="106" y="186" text-anchor="middle" font-size="11.2" font-weight="800" fill="#059669">Miễn dịch bình thường</text>
      <text x="106" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--color-text, #0f172a)">Không nhiễm HCV</text>
      <text x="106" y="224" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">Kết thúc sàng lọc</text>

      <rect x="206" y="164" width="216" height="74" rx="8" fill="rgba(239, 68, 68, 0.07)" stroke="#ef4444" stroke-width="1.2" />
      <text x="314" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">Ngoại lệ âm tính giả</text>
      <text x="314" y="198" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">Lọc máu • Suy giảm MD nặng</text>
      <text x="314" y="212" text-anchor="middle" font-size="9.8" fill="var(--color-text-muted, #64748b)">Phơi nhiễm cửa sổ &lt; 8–12 tuần</text>
      <text x="314" y="228" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0284c7">→ Làm thẳng HCV RNA / HCVcAg</text>

      <!-- Right: Anti-HCV (+) -> Step 2 -->
      <rect x="462" y="100" width="474" height="52" rx="8" fill="rgba(2, 132, 199, 0.1)" stroke="#0284c7" stroke-width="1.5" />
      <text x="699" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">Anti-HCV (+) → BƯỚC 2: KHẲNG ĐỊNH HIỆN NHIỄM</text>
      <text x="699" y="139" text-anchor="middle" font-size="10.8" font-weight="600" fill="var(--color-text, #0f172a)">HCV RNA (RT-PCR định lượng/định tính) HOẶC HCVcAg</text>

      <path d="M 699 152 L 699 168 M 565 168 L 810 168 M 565 168 L 565 184 M 810 168 L 810 184" stroke="var(--color-text-muted, #64748b)" stroke-width="1.3" fill="none" marker-end="url(#hcvArr)" />

      <rect x="462" y="186" width="206" height="52" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" stroke-width="1.2" />
      <text x="565" y="206" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">HCV RNA (−) / HCVcAg (−)</text>
      <text x="565" y="224" text-anchor="middle" font-size="10" fill="var(--color-text-muted, #64748b)">Không nhiễm hiện tại (đã khỏi)</text>

      <rect x="684" y="186" width="252" height="52" rx="8" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" stroke-width="1.4" />
      <text x="810" y="206" text-anchor="middle" font-size="11.2" font-weight="800" fill="#dc2626">HCV RNA (+) / HCVcAg (+)</text>
      <text x="810" y="224" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--color-text, #0f172a)">Xác định nhiễm HCV (&gt;6th = Mạn)</text>

      <!-- Step 2 -> Step 3 & Step 4 -->
      <path d="M 810 238 L 810 256 M 248 256 L 810 256 M 248 256 L 248 272 M 712 256 L 712 272" stroke="var(--color-text-muted, #64748b)" stroke-width="1.5" fill="none" marker-end="url(#hcvArr)" />

      <!-- Step 3: Pre-treatment DAA -->
      <rect x="24" y="274" width="448" height="224" rx="10" fill="rgba(2, 132, 199, 0.06)" stroke="#0284c7" stroke-width="1.5" />
      <rect x="34" y="284" width="428" height="26" rx="6" fill="#0284c7" />
      <text x="248" y="301" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">BƯỚC 3: ĐÁNH GIÁ TRƯỚC ĐIỀU TRỊ DAA</text>
      <text x="40" y="330" font-size="10.8" font-weight="800" fill="#0284c7">1. Phân giai đoạn xơ hóa gan (F0–F4):</text>
      <text x="40" y="347" font-size="10.3" fill="var(--color-text, #0f172a)">• APRI: &lt;0,5 (F0–1) • 0,5–1,0 (F2–3) • &gt;1,0 (F4)</text>
      <text x="40" y="363" font-size="10.3" fill="var(--color-text, #0f172a)">• FIB-4: &lt;1,45 (F0–1) • 1,45–3,25 (F2–3) • &gt;3,25 (F4)</text>
      <text x="40" y="379" font-size="10.3" fill="var(--color-text, #0f172a)">• FibroScan: &lt;7,1 • 7,1–9,4 (F2) • 9,5–12,4 (F3) • ≥12,5 kPa (F4)</text>
      <text x="40" y="396" font-size="10.3" font-weight="700" fill="#dc2626">• Nếu F4 → tính Child-Pugh (B/C cấm ức chế protease NS3/4A)</text>
      <line x1="38" y1="408" x2="458" y2="408" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="40" y="426" font-size="10.8" font-weight="800" fill="#0284c7">2. Xét nghiệm nền &amp; Đồng nhiễm:</text>
      <text x="40" y="443" font-size="10.3" fill="var(--color-text-muted, #64748b)">• CBC (PLT, Hb), AST/ALT/GGT/Bili/Alb/INR, Creatinin/eGFR, Lipid</text>
      <text x="40" y="460" font-size="10.3" fill="var(--color-text-muted, #64748b)">• Đồng nhiễm: HBsAg, anti-HBc, anti-HBs (bắt buộc!), anti-HIV</text>
      <text x="40" y="477" font-size="10.3" fill="var(--color-text-muted, #64748b)">• Siêu âm bụng + AFP • Test thai (hCG) • Genotype (nếu non-pan)</text>

      <!-- Step 4: Monitoring & SVR12 -->
      <rect x="488" y="274" width="448" height="224" rx="10" fill="rgba(16, 185, 129, 0.06)" stroke="#10b981" stroke-width="1.5" />
      <rect x="498" y="284" width="428" height="26" rx="6" fill="#059669" />
      <text x="712" y="301" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">BƯỚC 4: THEO DÕI TRONG &amp; SAU DAA (SVR12)</text>
      <text x="504" y="330" font-size="10.8" font-weight="800" fill="#059669">• Tuần 4 trong liệu trình DAA:</text>
      <text x="514" y="348" font-size="10.3" fill="var(--color-text, #0f172a)">CBC (bắt buộc nếu dùng RBV / xơ gan mất bù)</text>
      <text x="514" y="364" font-size="10.3" fill="var(--color-text, #0f172a)">AST/ALT (nếu tăng trước đó) • Creatinin (nếu nghi thận/RBV)</text>
      <line x1="502" y1="376" x2="922" y2="376" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="395" font-size="10.8" font-weight="800" fill="#0284c7">• Tuần 12 sau ngừng DAA (Đánh giá khỏi bệnh):</text>
      <text x="514" y="413" font-size="10.5" font-weight="700" fill="var(--color-text, #0f172a)">HCV RNA (−) hoặc HCVcAg (−) = Đạt SVR12 (Chữa khỏi)</text>
      <line x1="502" y1="426" x2="922" y2="426" stroke="var(--color-border, #cbd5e1)" stroke-width="1" />
      <text x="504" y="445" font-size="10.8" font-weight="800" fill="#dc2626">• Theo dõi dài hạn sau SVR12:</text>
      <text x="514" y="463" font-size="10.3" fill="var(--color-text-muted, #64748b)">F0–F2: Không cần theo dõi vi rút hay tầm soát HCC</text>
      <text x="514" y="480" font-size="10.3" font-weight="700" fill="var(--color-text, #0f172a)">F3–F4: Siêu âm + AFP / PIVKA-II mỗi 6 tháng SUỐT ĐỜI</text>
    </svg>`,
    details: {
      firstLine: 'Trình tự 4 bước cận lâm sàng HCV (Sàng lọc → Khẳng định → Trước DAA → SVR12):',
      dosing: [
        '**Bước 1 — Sàng lọc (Anti-HCV):** Test nhanh/ELISA. **Anti-HCV (−)** = không nhiễm ở người bình thường. **Ngoại lệ âm tính giả** (lọc máu chu kỳ, suy giảm MD nặng/HIV, phơi nhiễm cửa sổ **< 8–12 tuần**) → làm thẳng **HCV RNA** hoặc **HCVcAg**.',
        '**Bước 2 — Khẳng định hiện nhiễm (khi Anti-HCV +):** Làm **HCV RNA** (RT-PCR định lượng/định tính) hoặc **HCVcAg**. **Âm tính** = đã khỏi tự nhiên/điều trị; **Dương tính** = đang nhiễm HCV (**> 6 tháng** = mạn tính).',
        '**Bước 3A — Phân giai đoạn xơ hóa trước DAA:** **APRI** (<0,5: F0–F1; 0,5–1,0: F2–F3; **>1,0: F4**); **FIB-4** (<1,45: F0–F1; 1,45–3,25: F2–F3; **>3,25: F4**, thận trọng <35/>65 tuổi); **FibroScan** (<7,1: F0–F1; 7,1–9,4: F2; 9,5–12,4: F3; **≥12,5 kPa: F4**). Nếu F4 → tính **Child-Pugh**.',
        '**Bước 3B — Bộ xét nghiệm nền trước DAA:** **CBC** (PLT, Hb), **sinh hóa gan** (AST/ALT/GGT/Bili/Alb/INR), **Creatinin/eGFR**, đường/lipid; **đồng nhiễm** (**HBsAg, anti-HBc, anti-HBs, anti-HIV**); **Siêu âm + AFP**; **test thử thai (hCG)**. **Genotype** không bắt buộc nếu dùng **pangenotypic** (SOF/VEL, G/P) chưa từng điều trị.',
        '**Bước 4 — Theo dõi trong & sau DAA:** **Tuần 4:** CBC (bắt buộc nếu dùng RBV/xơ gan mất bù), AST/ALT, Creatinin. **Tuần 12 sau ngừng thuốc:** **HCV RNA** (hoặc HCVcAg) âm tính = **SVR12 (khỏi hoàn toàn)**. **Sau SVR12:** F0–F2 ngừng theo dõi; **F3–F4** bắt buộc **Siêu âm + AFP/PIVKA-II mỗi 6 tháng suốt đời**.'
      ],
      secondary: [
        '**Bẫy tái hoạt HBV khi uống DAA:** Bắt buộc làm đủ **HBsAg + anti-HBc + anti-HBs** trước điều trị DAA để dự phòng bùng phát viêm gan B.',
        '**Xơ gan mất bù (Child-Pugh B/C):** **CHỐNG CHỈ ĐỊNH** nhóm ức chế protease **NS3/4A** (đuôi -previr như Glecaprevir).',
        '**Đạt SVR12 ≠ hết nguy cơ HCC ở F3–F4:** Bệnh nhân xơ hóa tiến triển (**F3**) hoặc xơ gan (**F4**) vẫn phải tầm soát HCC (**Siêu âm + AFP mỗi 6 tháng**) suốt đời.'
      ]
    },
    tags: ['HCV', 'Viêm gan C', 'Anti-HCV', 'HCV RNA', 'HCVcAg', 'DAA', 'SVR12', 'APRI', 'FIB-4', 'FibroScan'],
    synonyms: [
      'viem gan c',
      'hcv',
      'can lam sang hcv',
      'anti hcv',
      'hcv rna',
      'hcvcag',
      'svr12',
      'daa',
      'apri',
      'fib4',
      'fibroscan',
      'sofosbuvir',
      'velpatasvir'
    ],
    actionUrl: '#/clinical-handbook/truyen-nhiem/viem-gan-c/hcv-01-tieu-chuan-chan-doan-va-cam-bay',
    actionText: 'Đọc bài đầy đủ'
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 1: PHÁC ĐỒ NHANH (10 PHÁC ĐỒ CẤP CỨU CỐT LÕI)
  // ══════════════════════════════════════════════════════════
  {
    id: 'anaphylaxis-protocol-byt',
    title: 'Phác đồ Cấp cứu Phản vệ (Thông tư 51/2017/TT-BYT)',
    category: 'Phác đồ nhanh',
    badge: 'EMERGENCY • BYT',
    badgeClass: 'badge-danger',
    icon: 'fa-triangle-exclamation',
    summary:
      'Xử trí khẩn cấp phản vệ từ độ II trở lên. Adrenaline 1mg/1ml (1:1000) tiêm bắp ngay lập tức là thuốc thiết yếu sống còn hàng đầu.',
    details: {
      firstLine: 'Adrenaline 1mg/1ml (1:1000) Tiêm bắp ngay lập tức (Mặt trước ngoài giữa đùi):',
      dosing: [
        'Người lớn: 1/2 – 1 ống (0.5 – 1 ml) IM. Nhắc lại mỗi 3 – 5 phút nếu chưa đáp ứng.',
        'Trẻ em: 0.01 mg/kg (tối đa 0.3 – 0.5 ml/lần). Quy đổi: < 10kg: 1/5 – 1/4 ống; 10–20kg: 1/3 ống; 20–30kg: 1/2 ống; > 30kg: 1/2 – 1 ống.',
        'Tư thế: Nằm đầu bằng, kê cao chân. Nếu khó thở: ngồi dậy; Nếu nôn: nằm nghiêng an toàn. Tuyệt đối không ngồi dậy đột ngột!'
      ],
      secondary: [
        'Thở Oxy mask 6 – 10 L/phút; Thiết lập ngay 2 đường truyền tĩnh mạch kim lớn (16–18G).',
        'Xả dịch NaCl 0.9% nhanh: Người lớn 1 – 2 lít; Trẻ em 10 – 20 ml/kg truyền trong 10 – 20 phút.',
        'Thuốc phối hợp sau hồi sức: Diphenhydramine 10–25mg IV/IM + Methylprednisolone 1–2mg/kg (hoặc Hydrocortisone 100–200mg) IV.'
      ]
    },
    tags: ['Phản vệ', 'Sốc', 'Adrenaline', 'BYT', 'Thông tư 51', 'Cấp cứu', 'Dị ứng'],
    synonyms: ['soc phan ve', 'anaphylaxis', 'tt51', 'epinephrine', 'di ung thuoc'],
    actionUrl: '#/calculators/ql-bu-dich-studio',
    actionText: 'Phác đồ bù dịch',
    calcType: 'weight-bolus',
    calcConfig: {
      mode: 'anaphylaxis',
      title: 'Tính nhanh liều Adrenaline IM & Dịch truyền phản vệ'
    },
    timerPresets: [
      { label: '3 phút (Adrenaline)', seconds: 180, eventLabel: 'Nhắc lại Adrenaline IM (3 phút)' },
      { label: '5 phút (Adrenaline)', seconds: 300, eventLabel: 'Nhắc lại Adrenaline IM (5 phút)' }
    ]
  },
  {
    id: 'stemi-reperfusion-protocol',
    title: 'STEMI — Tái Tưới Máu Mạch Vành Cấp Cứu (Time is Muscle)',
    category: 'Phác đồ nhanh',
    badge: 'TIME IS MUSCLE',
    badgeClass: 'badge-danger',
    icon: 'fa-bolt',
    summary:
      'Nhồi máu cơ tim có ST chênh lên. Cửa sổ tái tưới máu tối khẩn: PCI thì đầu Door-to-Balloon < 90 phút hoặc Tiêu sợi huyết < 30 phút.',
    details: {
      firstLine: 'Phác đồ nạp thuốc cấp cứu trước can thiệp (Door-to-ECG < 10 phút):',
      dosing: [
        'Aspirin: 162 – 325 mg nhai ngay lập tức (loại không bao tan trong ruột).',
        'Kháng P2Y12 cường lực: Ticagrelor 180 mg nạp HOẶC Prasugrel 60 mg nạp (khi rõ giải phẫu PCI) HOẶC Clopidogrel 600 mg nạp.',
        'Chống đông trước PCI: Heparin UFH 70 – 100 UI/kg IV bolus (duy trì ACT 250–300s).'
      ],
      secondary: [
        'Chiến lược Tiêu sợi huyết (nếu dự kiến chuyển PCI > 120 phút): Tenecteplase (TNK-tPA) liều theo cân nặng (30–50mg) bolus 5–10s kèm Enoxaparin 30mg IV + 1mg/kg SC và Clopidogrel 300mg (nếu ≤ 75 tuổi).',
        'Mắc monitor theo dõi nhịp liên tục và dán sẵn bản cực sốc điện phòng rung thất/nhanh thất vô mạch.',
        'Tránh tuyệt đối Nitrat và Morphin nếu nghi ngờ nhồi máu thất phải (ST chênh lên DII, DIII, aVF, V4R) hoặc tụt huyết áp.'
      ]
    },
    tags: ['STEMI', 'Tái tưới máu', 'PCI', 'Tiêu sợi huyết', 'Door-to-Balloon', 'Aspirin', 'Ticagrelor'],
    synonyms: ['nmct', 'nhoi mau co tim', 'st chenh len', 'acs', 'vanh cap'],
    actionUrl: '#/calculators/timi-risk',
    actionText: 'Thang điểm TIMI'
  },
  {
    id: 'nstemi-protocol',
    title: 'NSTEMI & Đau Thắt Ngực Không Ổn Định (ESC/AHA)',
    category: 'Phác đồ nhanh',
    badge: 'ACUTE CARDIAC',
    badgeClass: 'badge-warning',
    icon: 'fa-heart-pulse',
    summary:
      'Hội chứng vành cấp không ST chênh lên. Khởi động sớm chống đông, kháng kết tập tiểu cầu kép (DAPT) và phân tầng nguy cơ TIMI / GRACE.',
    details: {
      firstLine: 'Liều nạp kháng kết tập tiểu cầu kép (DAPT) & Chống đông ngay tại phòng cấp cứu:',
      dosing: [
        'Aspirin: 162 – 325 mg nhai nuốt ngay, duy trì 81 – 100 mg/ngày.',
        'Kháng P2Y12: Ticagrelor 180 mg nạp (90mg x 2/ngày) HOẶC Clopidogrel 300 – 600 mg nạp (75mg/ngày).',
        'Chống đông nền: Enoxaparin 1 mg/kg SC mỗi 12h HOẶC Heparin UFH bolus 60 UI/kg (max 4000 UI) rồi truyền 12 UI/kg/h (đích aPTT 50–70s).'
      ],
      secondary: [
        'Giảm đau/Giãn mạch: Nitroglycerin 0.4mg ngậm dưới lưỡi mỗi 5 phút (tối đa 3 lần) nếu HATT > 90 mmHg và không dùng ức chế PDE-5 trong 24–48h.',
        'Chẹn Beta đường uống trong 24h đầu nếu không suy tim cấp, nhịp chậm < 60, tụt HA hoặc co thắt phế quản.',
        'Statin cường độ cao: Atorvastatin 80 mg hoặc Rosuvastatin 40 mg uống sớm.'
      ]
    },
    tags: ['NSTEMI', 'Vành cấp', 'DAPT', 'Aspirin', 'Ticagrelor', 'Enoxaparin', 'Tim mạch'],
    synonyms: ['dau that nguc', 'khong st chenh', 'acs', 'nmct', 'hc vanh cap'],
    actionUrl: '#/calculators/timi-risk',
    actionText: 'Tính điểm TIMI'
  },
  {
    id: 'sepsis-hour1-bundle',
    title: 'Sốc Nhiễm Khuẩn — Gói 1 Giờ (Surviving Sepsis 2021)',
    category: 'Phác đồ nhanh',
    badge: 'HOUR-1 BUNDLE',
    badgeClass: 'badge-danger',
    icon: 'fa-bacteria',
    summary:
      '5 hành động bắt buộc trong giờ đầu tiên khi nghi ngờ Sepsis / Sốc nhiễm khuẩn để giảm tối đa tỷ lệ tử vong.',
    details: {
      firstLine: 'Hoàn tất 5 trụ cột Hour-1 Bundle ngay khi nhận diện (Time Zero):',
      dosing: [
        '1. Định lượng Lactate máu: Làm lại sau 2–4 giờ nếu Lactate ban đầu > 2 mmol/L.',
        '2. Cấy máu (ít nhất 2 chai ái khí + kỵ khí) TRƯỚC khi dùng kháng sinh (không trì hoãn KS > 45 phút).',
        '3. Kháng sinh phổ rộng đường tĩnh mạch ngay trong vòng 1 giờ (nếu có sốc) hoặc 3 giờ (nếu nghi ngờ không sốc).',
        '4. Bù dịch tinh thể cân bằng (Ringer Lactate / NaCl 0.9%) nhanh 30 mL/kg nếu tụt HA hoặc Lactate ≥ 4 mmol/L.',
        '5. Vận mạch (Noradrenaline đầu tay) nếu HA trung bình MAP < 65 mmHg trong hoặc sau khi bù dịch.'
      ],
      secondary: [
        'Đích hồi sức: MAP ≥ 65 mmHg, nước tiểu ≥ 0.5 mL/kg/giờ, thời gian đổ đầy mao mạch (CRT) < 3 giây, Lactate giảm dần.',
        'Sốc trơ với Noradrenaline (≥ 0.25–0.5 mcg/kg/p): Phối hợp thêm Vasopressin (0.03 UI/phút) và Hydrocortisone 200 mg/ngày.'
      ]
    },
    tags: ['Sepsis', 'Sốc nhiễm khuẩn', 'Hour-1 Bundle', 'Lactate', 'Noradrenaline', 'Kháng sinh'],
    synonyms: ['nhiem khuan huyet', 'nhiem trung huyet', 'ssc 2021', 'map 65'],
    calcType: 'weight-bolus',
    calcConfig: {
      mode: 'sepsis',
      mlPerKg: 30,
      title: 'Tính nhanh lượng dịch hồi sức 30 mL/kg (SSC 2021)'
    }
  },
  {
    id: 'acute-ischemic-stroke',
    title: 'Đột Quỵ Thiếu Máu Não Cấp (rTPA & Ngưỡng HA — AHA/ASA)',
    category: 'Phác đồ nhanh',
    badge: 'STROKE • BRAIN',
    badgeClass: 'badge-danger',
    icon: 'fa-brain',
    summary:
      'Cửa sổ vàng Tiêu sợi huyết (rTPA ≤ 4.5 giờ) và Lấy huyết khối cơ học (≤ 6–24 giờ). Kiểm soát chặt ngưỡng huyết áp và đường huyết.',
    details: {
      firstLine: 'Quy trình tối khẩn (Door-to-CT < 20 phút, Door-to-Needle < 60 phút):',
      dosing: [
        'Loại trừ xuất huyết não trên CT không cản quang & kiểm tra đường huyết mao mạch ngay (loại trừ hạ đường huyết giả đột quỵ).',
        'Alteplase (rTPA) 0.9 mg/kg (tối đa 90 mg): Tiêm IV bolus 10% tổng liều trong 1 phút, truyền IV 90% còn lại trong 60 phút.',
        'Ngưỡng HA BẮT BUỘC nếu dùng rTPA: Hạ HA xuống < 185/110 mmHg trước tiêu sợi huyết và duy trì < 180/105 mmHg trong 24 giờ sau.'
      ],
      secondary: [
        'Nếu KHÔNG tiêu sợi huyết: Chỉ hạ HA khi ≥ 220/120 mmHg (giảm không quá 15% trong 24h đầu) để bảo vệ vùng tranh tối tranh sáng.',
        'Thuốc hạ HA ưu tiên: Nicardipine IV (5 mg/h chỉnh mỗi 5–15p, max 15 mg/h) hoặc Labetalol IV 10–20 mg.',
        'Không dùng Aspirin/Chống đông trong vòng 24 giờ sau tiêu sợi huyết cho đến khi chụp CT kiểm tra lại không có chuyển dạng xuất huyết.'
      ]
    },
    tags: ['Đột quỵ', 'Stroke', 'rTPA', 'Alteplase', 'Tiêu sợi huyết', 'Thần kinh', 'NIHSS'],
    synonyms: ['tai bien', 'nhoi mau nao', 'dot quy', 'tbmmn', 'thrombolysis'],
    calcType: 'rtpa'
  },
  {
    id: 'hyperkalemia-emergency',
    title: 'Cấp Cứu Tăng Kali Máu Nguy Kịch (K⁺ ≥ 6.0 / Biến đổi ECG)',
    category: 'Phác đồ nhanh',
    badge: 'ELECTROLYTE • STAT',
    badgeClass: 'badge-danger',
    icon: 'fa-wave-square',
    summary:
      'Phác đồ 3 bước C-I-K bảo vệ màng tế bào cơ tim ngay lập tức, đẩy K⁺ vào nội bào và thải K⁺ ra khỏi cơ thể.',
    details: {
      firstLine: 'Thứ tự hành động khẩn cấp khi K⁺ ≥ 6.5 mmol/L hoặc có sóng T cao nhọn / QRS giãn rộng:',
      dosing: [
        'Bước 1 — Ổn định màng tế bào tim (tác dụng 1–3 phút): Calci Gluconate 10% 10 mL (1g) tiêm IV chậm 2–5 phút (nhắc lại sau 5–10p nếu ECG chưa cải thiện).',
        'Bước 2 — Đẩy K⁺ vào nội bào (tác dụng 15–30 phút): Insulin thường 10 UI IV + Glucose 50% 50 mL (25g) IV (hoặc Glucose 20% 125 mL); kết hợp Salbutamol khí dung 10–20 mg.',
        'Bước 3 — Thải K⁺ khỏi cơ thể: Furosemide 40–80 mg IV (nếu còn nước tiểu), Natri Polystyrene Sulfonate / Patiromer, hoặc Lọc máu cấp cứu (chỉ định tuyệt đối nếu suy thận vô niệu / K⁺ trơ).'
      ],
      secondary: [
        'Luôn kiểm tra đường huyết mao mạch mỗi giờ trong 4–6 giờ sau tiêm Insulin để tránh hạ đường huyết muộn (đặc biệt ở bệnh nhân suy thận).',
        'Natri Bicarbonate 8.4% (50 mEq IV) chỉ có hiệu quả hỗ trợ khi bệnh nhân có toan chuyển hóa đi kèm.'
      ]
    },
    tags: ['Tăng Kali', 'Hyperkalemia', 'Calci Gluconate', 'Insulin', 'ECG', 'Cấp cứu', 'Điện giải'],
    synonyms: ['tang kali', 'kali mau cao', 'k+', 't cao nhon', 'qrs gian rong']
  },
  {
    id: 'hypertensive-emergency',
    title: 'Tăng Huyết Áp Cấp Cứu (Hypertensive Emergency — ESC/AHA)',
    category: 'Phác đồ nhanh',
    badge: 'CARDIO • IV',
    badgeClass: 'badge-warning',
    icon: 'fa-gauge-high',
    summary:
      'HA ≥ 180/120 mmHg KÈM tổn thương cơ quan đích cấp (não, tim, phổi, thận, bóc tách ĐMC). Hạ HA có kiểm soát bằng thuốc đường tĩnh mạch.',
    details: {
      firstLine: 'Nguyên tắc hạ HA an toàn (Tránh tụt HA đột ngột gây thiếu máu não/thận):',
      dosing: [
        'Đa số trường hợp chung: Giảm KHÔNG QUÁ 25% MAP trong giờ đầu → đưa về ~160/100 mmHg trong 2–6 giờ tiếp theo.',
        'Bóc tách động mạch chủ cấp: Hạ HATT nhanh xuống < 120 mmHg và nhịp tim < 60 lần/phút trong 20 phút (Chẹn beta IV trước, sau đó Nicardipine).',
        'Phù phổi cấp do THA / Hội chứng vành cấp: Hạ HATT ngay xuống < 140 mmHg (Nitroglycerin IV + Furosemide IV).'
      ],
      secondary: [
        'Tiền sản giật nặng / Sản giật: Hạ HATT < 160 mmHg và HATTr < 105 mmHg (Labetalol IV hoặc Nicardipine IV + Magnesium Sulfate ngừa co giật).',
        'Tuyệt đối KHÔNG dùng Nifedipine nhỏ giọt dưới lưỡi vì gây tụt HA không kiểm soát dẫn đến nhồi máu não/cơ tim.'
      ]
    },
    tags: ['Tăng huyết áp', 'Cấp cứu', 'Nicardipine', 'Labetalol', 'Bóc tách ĐMC', 'Phù phổi cấp'],
    synonyms: ['tha cap cuu', 'huyet ap cao', 'con tang huyet ap', 'htn emergency']
  },
  {
    id: 'dka-hhs-protocol',
    title: 'Nhiễm Toan Ceton Đái Tháo Đường (DKA — ADA 2024)',
    category: 'Phác đồ nhanh',
    badge: 'ENDOCRINE • ICU',
    badgeClass: 'badge-warning',
    icon: 'fa-droplet',
    summary:
      'Tam chứng: Tăng đường huyết (> 11.1 mmol/L), Nhiễm toan chuyển hóa (pH < 7.3, HCO₃⁻ < 18), Ceton máu/niệu dương tính. Hồi sức dịch và Kali trước Insulin.',
    details: {
      firstLine: 'Trình tự 3 trụ cột sống còn (Dịch → Kali → Insulin):',
      dosing: [
        '1. Bù dịch đầu tiên: NaCl 0.9% 15–20 mL/kg/giờ (1–1.5 L) trong giờ đầu. Sau đó chuyển NaCl 0.45% hoặc 0.9% (250–500 mL/h) tùy Na⁺ hiệu chỉnh.',
        '2. Kiểm tra Kali TRƯỚC khi truyền Insulin: Nếu K⁺ < 3.3 mmol/L → TRÌ HOÃN Insulin, bù KCl 20–40 mEq/h trước! Nếu K⁺ 3.3–5.2 → bù 20–30 mEq KCl trong mỗi lít dịch.',
        '3. Insulin thường IV (chỉ khởi động khi K⁺ ≥ 3.3): Truyền liên tục 0.1 UI/kg/giờ (hoặc bolus 0.1 UI/kg rồi 0.1 UI/kg/h). Khi Glucose ≤ 11.1 mmol/L: thêm Glucose 5% và giảm Insulin còn 0.02–0.05 UI/kg/h.'
      ],
      secondary: [
        'Tiêu chuẩn thoát DKA: Đường huyết < 11.1 mmol/L VÀ ít nhất 2 tiêu chí: HCO₃⁻ ≥ 15 mEq/L, pH tĩnh mạch > 7.3, Anion Gap ≤ 12 mEq/L.',
        'Chuyển Insulin tiêm dưới da (SC) phải gối đầu 1–2 giờ TRƯỚC khi ngừng bơm tiêm điện Insulin IV để tránh tái phát toan ceton.'
      ]
    },
    tags: ['DKA', 'Toan ceton', 'Đái tháo đường', 'Insulin', 'Kali', 'Nội tiết', 'Cấp cứu'],
    synonyms: ['nhiem toan ceton', 'hon me dtđ', 'dai thao duong', 'hhs', 'ceton'],
    calcType: 'insulin'
  },
  {
    id: 'acute-severe-asthma',
    title: 'Cơn Hen Phế Quản Nặng & Nguy Kịch (GINA 2024)',
    category: 'Phác đồ nhanh',
    badge: 'RESPIRATORY • ER',
    badgeClass: 'badge-warning',
    icon: 'fa-lungs',
    summary:
      'Xử trí cắt cơn co thắt phế quản cấp: Oxy đích 93–95%, SABA + SAMA khí dung liên tục, Corticoid toàn thân sớm và Magnesium Sulfate IV.',
    details: {
      firstLine: 'Hồi sức hô hấp giờ đầu tiên tại phòng cấp cứu:',
      dosing: [
        'Oxy liệu pháp: Giữ SpO2 đích 93–95% (Trẻ em 94–98%).',
        'Khí dung giãn phế quản: Salbutamol 5 mg + Ipratropium bromide 0.5 mg khí dung mỗi 20 phút × 3 lần trong giờ đầu.',
        'Corticoid toàn thân trong vòng 1 giờ: Prednisolone 40–50 mg uống HOẶC Methylprednisolone 40–80 mg IV / Hydrocortisone 100–200 mg IV.'
      ],
      secondary: [
        'Cơn nặng không đáp ứng sau 1 giờ: Magnesium Sulfate 2g pha 50–100 mL NaCl 0.9% truyền IV trong 20 phút.',
        'Dấu hiệu nguy kịch cần chuẩn bị đặt nội khí quản: Phổi câm (silent chest), lơ mơ/kiệt sức, PaCO₂ bình thường hoặc tăng (≥ 45 mmHg), toan hô hấp.'
      ]
    },
    tags: ['Hen phế quản', 'Asthma', 'Salbutamol', 'Ipratropium', 'Magnesium', 'Hô hấp', 'Cấp cứu'],
    synonyms: ['con hen cap', 'co that phe quan', 'kho tho', 'gina', 'saba']
  },
  {
    id: 'acls-cardiac-arrest',
    title: 'Ngừng Tuần Hoàn (ACLS — CPR Chất Lượng Cao & Sốc Điện)',
    category: 'Phác đồ nhanh',
    badge: 'CODE BLUE • ACLS',
    badgeClass: 'badge-danger',
    icon: 'fa-heart-circle-bolt',
    summary:
      'Ép tim ngoài lồng ngực ngay lập tức (100–120 lần/phút, sâu 5–6 cm), phân tách nhịp có thể sốc điện (VF/pVT) và không sốc điện (Asystole/PEA).',
    details: {
      firstLine: 'Chu kỳ hồi sinh tim phổi chuẩn mỗi 2 phút (Đổi người ép tim mỗi 2 phút):',
      dosing: [
        'CPR chất lượng cao: Tần số 100–120 lần/p, độ sâu 5–6 cm, để ngực nở hoàn toàn, tỷ lệ 30:2 (hoặc ép liên tục + bóp bóng 10 lần/p nếu đã đặt NKQ).',
        'Nhịp SỐC ĐIỆN ĐƯỢC (Rung thất VF / Nhanh thất vô mạch pVT): Sốc điện ngay 200J (hai pha) → ép tim 2 phút → Adrenaline 1 mg IV mỗi 3–5 phút → Amiodarone 300 mg IV (sau sốc lần 3, liều 2: 150 mg).',
        'Nhịp KHÔNG SỐC ĐIỆN (Vô tâm thu / PEA): Tiêm Adrenaline 1 mg IV càng sớm càng tốt (nhắc lại mỗi 3–5 phút) + truy tìm nguyên nhân 5H-5T.'
      ],
      secondary: [
        '5H: Hypovolemia (giảm thể tích), Hypoxia (thiếu oxy), Hydrogen ion (toan hóa), Hypo/Hyperkalemia (rối loạn K⁺), Hypothermia (hạ thân nhiệt).',
        '5T: Tension pneumothorax (tràn khí MP áp lực), Tamponade (ép tim cấp), Toxins (ngộ độc), Thrombosis phổi (PE), Thrombosis vành (NMCT).'
      ]
    },
    tags: ['ACLS', 'CPR', 'Ngừng tim', 'Sốc điện', 'Adrenaline', 'Amiodarone', '5H 5T'],
    synonyms: ['ngung tuan hoan', 'ep tim', 'code blue', 'rung that', 'vo tam thu', 'pea'],
    timerPresets: [
      { label: '2 phút (Chu kỳ CPR)', seconds: 120, eventLabel: 'Hết chu kỳ 2 phút — Kiểm tra nhịp & Đổi người ép tim' },
      { label: '3 phút (Adrenaline)', seconds: 180, eventLabel: 'Tiêm Adrenaline 1mg IV nhắc lại' }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 2: THUỐC & PHA BƠM TIÊM ĐIỆN (7 THẺ THỰC CHIẾN)
  // ══════════════════════════════════════════════════════════
  {
    id: 'vasopressor-noradrenaline',
    title: 'Noradrenaline (Norepinephrine) — Pha Bơm Tiêm Điện',
    category: 'Thuốc & Pha BTĐ',
    badge: 'VASOPRESSOR • ICU',
    badgeClass: 'badge-danger',
    icon: 'fa-syringe',
    summary:
      'Vận mạch đầu tay trong sốc nhiễm khuẩn và sốc phân bố (tác dụng α1 mạnh, β1 nhẹ). Ưu tiên truyền đường tĩnh mạch trung tâm (CVC).',
    details: {
      firstLine: 'Cách pha chuẩn ống 4mg/4mL trong bơm tiêm điện 50 mL (Glucose 5% hoặc NaCl 0.9%):',
      dosing: [
        'Pha đơn (1 ống 4 mg / 50 mL): Nồng độ = 80 mcg/mL (0.08 mg/mL).',
        'Pha đôi (2 ống 8 mg / 50 mL): Nồng độ = 160 mcg/mL (dùng khi cần liều cao, hạn chế quá tải dịch).',
        'Khoảng liều lâm sàng: 0.05 – 1.0 mcg/kg/phút (có thể lên 2–3 mcg/kg/p trong sốc nặng). Chỉnh liều mỗi 2–5 phút đạt MAP ≥ 65 mmHg.'
      ],
      secondary: [
        'Tránh thoát mạch ngoại biên gây hoại tử mô; nếu truyền tạm đường ngoại biên cần kim lớn ≥ 18G ở tĩnh mạch to gần gốc chi và kiểm tra mỗi giờ.',
        'Luôn đảm bảo đã bù đủ thể tích tuần hoàn trước hoặc song song khi tăng liều vận mạch.'
      ]
    },
    tags: ['Noradrenaline', 'Norepinephrine', 'Bơm tiêm điện', 'Vận mạch', 'Sốc', 'ICU'],
    synonyms: ['norad', 'pha btd', 'bom tiem dien', 'van mach', 'levophed'],
    calcType: 'vasopressor',
    calcConfig: {
      drugName: 'Noradrenaline',
      unit: 'mcg/kg/phút',
      defaultMg: 4,
      defaultVol: 50,
      defaultDose: 0.1,
      presets: [
        { label: '1 ống (4mg/50mL)', mg: 4, vol: 50 },
        { label: '2 ống (8mg/50mL)', mg: 8, vol: 50 },
        { label: '4 ống (16mg/50mL)', mg: 16, vol: 50 }
      ]
    }
  },
  {
    id: 'vasopressor-adrenaline',
    title: 'Adrenaline (Epinephrine) — Pha BTĐ Truyền Liên Tục',
    category: 'Thuốc & Pha BTĐ',
    badge: 'VASOPRESSOR • STAT',
    badgeClass: 'badge-danger',
    icon: 'fa-syringe',
    summary:
      'Vận mạch & trợ tim mạnh (α1, β1, β2). Dùng trong sốc phản vệ kháng trị tiêm bắp, sốc tim, nhịp chậm có triệu chứng kháng Atropine.',
    details: {
      firstLine: 'Cách pha chuẩn ống 1mg/1mL trong bơm tiêm điện 50 mL:',
      dosing: [
        'Pha chuẩn người lớn: 5 ống (5 mg) + NaCl 0.9% đủ 50 mL → Nồng độ = 100 mcg/mL.',
        'Pha loãng (phản vệ / nhịp chậm): 1 ống (1 mg) + NaCl 0.9% đủ 50 mL → Nồng độ = 20 mcg/mL.',
        'Liều khởi đầu: 0.05 – 0.5 mcg/kg/phút (hoặc 2 – 10 mcg/phút trong nhịp chậm có triệu chứng).'
      ],
      secondary: [
        'Tác dụng phụ thường gặp: Nhịp nhanh xoang/loạn nhịp thất, tăng Lactate máu (do kích thích β2, không hẳn do thiếu tưới máu), tăng đường huyết.',
        'Trong sốc phản vệ không đáp ứng sau 2–3 mũi IM: Truyền IV liên tục khởi đầu 0.1 mcg/kg/phút và chỉnh theo huyết áp.'
      ]
    },
    tags: ['Adrenaline', 'Epinephrine', 'Bơm tiêm điện', 'Vận mạch', 'Phản vệ', 'Nhịp chậm'],
    synonyms: ['adre', 'pha btd', 'bom tiem dien', 'van mach'],
    calcType: 'vasopressor',
    calcConfig: {
      drugName: 'Adrenaline',
      unit: 'mcg/kg/phút',
      defaultMg: 5,
      defaultVol: 50,
      defaultDose: 0.1,
      presets: [
        { label: '1 ống (1mg/50mL)', mg: 1, vol: 50 },
        { label: '5 ống (5mg/50mL)', mg: 5, vol: 50 },
        { label: '10 ống (10mg/50mL)', mg: 10, vol: 50 }
      ]
    }
  },
  {
    id: 'inotrope-dobutamine',
    title: 'Dobutamine — Trợ Tim Sốc Tim & Suy Tim Cấp Cung Lượng Thấp',
    category: 'Thuốc & Pha BTĐ',
    badge: 'INOTROPE • CARDIAC',
    badgeClass: 'badge-warning',
    icon: 'fa-heart-pulse',
    summary:
      'Chủ vận β1 ưu thế giúp tăng sức co bóp cơ tim và cung lượng tim. Có thể gây giãn mạch nhẹ (β2), thường phối hợp Noradrenaline nếu tụt HA.',
    details: {
      firstLine: 'Cách pha chuẩn lọ 250 mg trong bơm tiêm điện 50 mL (NaCl 0.9% hoặc Glucose 5%):',
      dosing: [
        'Pha chuẩn: 1 lọ 250 mg pha đủ 50 mL → Nồng độ = 5000 mcg/mL (5 mg/mL).',
        'Khoảng liều lâm sàng: Khởi đầu 2.5 – 5 mcg/kg/phút, chỉnh dần đến 10 – 20 mcg/kg/phút tùy đáp ứng cung lượng tim.',
        'Ngưng hoặc giảm liều nếu nhịp tim tăng quá nhanh (> 120–130 lần/phút) hoặc xuất hiện ngoại tâm thu thất dày.'
      ],
      secondary: [
        'Không truyền chung đường truyền với các dung dịch kiềm (Natri Bicarbonate, Furosemide) vì gây kết tủa/mất hoạt tính.',
        'Ở bệnh nhân đang dùng chẹn beta mạn tính: Có thể cần liều Dobutamine cao hơn hoặc cân nhắc Milrinone.'
      ]
    },
    tags: ['Dobutamine', 'Trợ tim', 'Inotrope', 'Sốc tim', 'Suy tim cấp', 'Bơm tiêm điện'],
    synonyms: ['dobu', 'pha btd', 'bom tiem dien', 'soc tim'],
    calcType: 'vasopressor',
    calcConfig: {
      drugName: 'Dobutamine',
      unit: 'mcg/kg/phút',
      defaultMg: 250,
      defaultVol: 50,
      defaultDose: 5,
      presets: [
        { label: '1 lọ (250mg/50mL)', mg: 250, vol: 50 },
        { label: '1/2 lọ (125mg/50mL)', mg: 125, vol: 50 }
      ]
    }
  },
  {
    id: 'iv-nicardipine',
    title: 'Nicardipine IV — Hạ Huyết Áp Cấp Cứu Chính Xác',
    category: 'Thuốc & Pha BTĐ',
    badge: 'ANTI-HTN • IV',
    badgeClass: 'badge-info',
    icon: 'fa-prescription-bottle-medical',
    summary:
      'Chẹn kênh Calci nhóm Dihydropyridine đường tĩnh mạch tác dụng nhanh (5–10 phút), dễ chỉnh liều, an toàn cho đột quỵ và tăng HA cấp cứu.',
    details: {
      firstLine: 'Cách pha chuẩn ống 10 mg/10 mL trong bơm tiêm điện 50 mL:',
      dosing: [
        'Pha chuẩn: 5 ống (50 mg) pha đủ 50 mL → Nồng độ = 1 mg/mL (1 mL/giờ = 1 mg/giờ). Hoặc 2 ống (20 mg) đủ 50 mL (0.4 mg/mL).',
        'Liều khởi đầu: 5 mg/giờ (5 mL/giờ với cách pha 1 mg/mL).',
        'Chỉnh liều: Tăng thêm 2.5 mg/giờ mỗi 5 – 15 phút cho đến khi đạt HA mục tiêu (liều tối đa 15 mg/giờ). Khi ổn định giảm xuống duy trì 3 mg/giờ.'
      ],
      secondary: [
        'Thay vị trí kim truyền ngoại biên mỗi 12 giờ nếu truyền nồng độ cao để tránh viêm tĩnh mạch.',
        'Thận trọng trong hẹp van động mạch chủ khít hoặc suy tim mất bù cấp kèm tụt huyết áp.'
      ]
    },
    tags: ['Nicardipine', 'Loxen', 'Tăng huyết áp', 'Bơm tiêm điện', 'Đột quỵ'],
    synonyms: ['loxen', 'ha huyet ap iv', 'pha btd', 'bom tiem dien']
  },
  {
    id: 'iv-nitroglycerin',
    title: 'Nitroglycerin (Trinitrin) IV — Phù Phổi Cấp & Đau Ngực Vành',
    category: 'Thuốc & Pha BTĐ',
    badge: 'VASODILATOR • IV',
    badgeClass: 'badge-info',
    icon: 'fa-heart',
    summary:
      'Giãn tĩnh mạch mạnh (giảm tiền gánh) ở liều thấp và giãn động mạch vành/hệ thống ở liều cao. Thuốc hàng đầu trong phù phổi cấp huyết động.',
    details: {
      firstLine: 'Cách pha chuẩn ống 10 mg/10 mL trong bơm tiêm điện 50 mL:',
      dosing: [
        'Pha chuẩn: 1 ống (10 mg) + NaCl 0.9% đủ 50 mL → Nồng độ = 200 mcg/mL (3 mL/giờ = 10 mcg/phút).',
        'Liều khởi đầu: 5 – 10 mcg/phút (1.5 – 3 mL/giờ), tăng thêm 5 – 10 mcg/p mỗi 3–5 phút đến khi hết đau ngực/khó thở hoặc đạt đích HA (max 200 mcg/phút).',
        'Phù phổi cấp tăng HA (SCAPE): Có thể dùng liều cao hơn (50–100 mcg/phút) dưới theo dõi sát HA mỗi 2–3 phút.'
      ],
      secondary: [
        'CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI: HATT < 90 mmHg, nhồi máu thất phải, dùng Sildenafil/Vardenafil trong 24h hoặc Tadalafil trong 48h.',
        'Dễ xuất hiện dung nạp thuốc (tachyphylaxis) nếu truyền liên tục > 24–48 giờ.'
      ]
    },
    tags: ['Nitroglycerin', 'Trinitrin', 'Phù phổi cấp', 'Vành cấp', 'Bơm tiêm điện'],
    synonyms: ['lenitral', 'nitrat iv', 'scape', 'pha btd']
  },
  {
    id: 'iv-regular-insulin',
    title: 'Insulin Thường (Actrapid) IV — Pha BTĐ Cho DKA & ICU',
    category: 'Thuốc & Pha BTĐ',
    badge: 'INSULIN • ICU',
    badgeClass: 'badge-primary',
    icon: 'fa-vial',
    summary:
      'Quy chuẩn pha 1 UI/mL giúp chỉnh tốc độ bơm tiêm điện trực quan không nhầm lẫn trong điều trị DKA, HHS và kiểm soát đường huyết ICU.',
    details: {
      firstLine: 'Cách pha chuẩn 1 UI/mL (Tỷ lệ 1:1 tránh sai sót y lệnh):',
      dosing: [
        'Pha chuẩn: 50 UI Insulin thường (Regular/Actrapid) + NaCl 0.9% đủ 50 mL → Nồng độ = 1 UI/mL (1 mL/giờ = 1 UI/giờ).',
        'Xả bỏ 10–20 mL đầu tiên qua dây truyền để bão hòa vị trí bám dính Insulin trên nhựa ống dây.',
        'Liều DKA chuẩn: 0.1 UI/kg/giờ (mục tiêu hạ đường huyết 3–4 mmol/L mỗi giờ). Kiểm tra đường huyết mao mạch mỗi 1 giờ.'
      ],
      secondary: [
        'TUYỆT ĐỐI KHÔNG khởi động Insulin IV khi Kali máu < 3.3 mmol/L.',
        'Mục tiêu đường huyết chung tại ICU (không DKA): 7.8 – 10.0 mmol/L (140 – 180 mg/dL).'
      ]
    },
    tags: ['Insulin', 'Actrapid', 'DKA', 'Đường huyết', 'Bơm tiêm điện', 'ICU'],
    synonyms: ['pha insulin', 'bom tiem dien insulin', 'duong huyet icu'],
    calcType: 'insulin'
  },
  {
    id: 'pediatric-emergency-dosing',
    title: 'Liều Thuốc Cấp Cứu Nhi Khoa Theo Cân Nặng (PALS)',
    category: 'Thuốc & Pha BTĐ',
    badge: 'PEDIATRIC • PALS',
    badgeClass: 'badge-purple',
    icon: 'fa-child-reaching',
    summary:
      'Bảng tính nhanh liều cấp cứu chuẩn PALS/BYT theo cân nặng (kg) của trẻ: Adrenaline, cắt cơn giật, hạ sốt, bù dịch chống sốc và sốc điện.',
    details: {
      firstLine: 'Các công thức liều tối khẩn cần nhớ theo cân nặng (kg):',
      dosing: [
        'Adrenaline phản vệ (IM 1:1000): 0.01 mg/kg (= 0.01 mL/kg, tối đa 0.5 mL). Ngừng tim (IV 1:10.000): 0.01 mg/kg (= 0.1 mL/kg dung dịch pha loãng 1/10).',
        'Cắt cơn co giật: Diazepam IV 0.2–0.3 mg/kg (max 10 mg) hoặc bơm hậu môn 0.5 mg/kg; HOẶC Midazolam IV/IM 0.1–0.2 mg/kg.',
        'Bù dịch chống sốc (NaCl 0.9% / RL): 10 – 20 mL/kg truyền nhanh trong 10 – 20 phút, đánh giá lại dấu hiệu quá tải dịch.'
      ],
      secondary: [
        'Hạ sốt Paracetamol: 10 – 15 mg/kg/lần uống hoặc đặt hậu môn mỗi 4–6 giờ (tối đa 60–75 mg/kg/ngày).',
        'Sốc điện phá rung (VF/pVT): Lần 1 = 2 J/kg → Lần 2 = 4 J/kg → Các lần sau ≥ 4 J/kg (tối đa 10 J/kg hoặc liều người lớn).'
      ]
    },
    tags: ['Nhi khoa', 'PALS', 'Cân nặng', 'Cấp cứu nhi', 'Co giật', 'Adrenaline', 'Sốc điện'],
    synonyms: ['lieu nhi', 'tre em', 'co giat tre em', 'ha sot nhi', 'peds'],
    calcType: 'peds'
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 3: XÉT NGHIỆM & NGƯỠNG BÁO ĐỘNG ĐỎ (5 THẺ)
  // ══════════════════════════════════════════════════════════
  {
    id: 'lab-panic-electrolytes',
    title: 'Điện Giải Đồ & Ngưỡng Báo Động Đỏ (Panic Values)',
    category: 'Xét nghiệm & Báo động',
    badge: 'LAB • PANIC',
    badgeClass: 'badge-danger',
    icon: 'fa-bolt-lightning',
    summary:
      'Khoảng bình thường và ngưỡng báo động đỏ đe dọa tính mạng của Kali, Natri, Calci, Magie cần xử trí khẩn cấp.',
    details: {
      firstLine: 'Ngưỡng báo động đỏ (Cần báo bác sĩ trực & xử trí trong 15 phút):',
      dosing: [
        'Kali (K⁺) bình thường 3.5 – 5.0 mmol/L | BÁO ĐỘNG: < 2.5 mmol/L (nguy cơ xoắn đỉnh/liệt cơ) hoặc ≥ 6.0 – 6.5 mmol/L (nguy cơ rung thất/vô tâm thu).',
        'Natri (Na⁺) bình thường 135 – 145 mmol/L | BÁO ĐỘNG: < 120 mmol/L (co giật, phù não) hoặc > 160 mmol/L (mất nước tế bào nặng).',
        'Calci toàn phần 2.1 – 2.6 mmol/L (Ca²⁺ ion hóa 1.15 – 1.32) | BÁO ĐỘNG: Ca toàn phần < 1.5 hoặc > 3.25 mmol/L (Ca²⁺ < 0.8 hoặc > 1.6).'
      ],
      secondary: [
        'Tốc độ bù Natri an toàn trong hạ Na⁺ mạn tính: KHÔNG tăng quá 8 – 10 mmol/L trong 24 giờ để phòng hội chứng hủy myelin cầu não (ODS).',
        'Magie (Mg²⁺) bình thường 0.7 – 1.0 mmol/L: Nếu hạ K⁺ kéo dài kháng trị bù K⁺, luôn kiểm tra và bù kèm Mg²⁺!'
      ]
    },
    tags: ['Điện giải', 'Kali', 'Natri', 'Calci', 'Báo động đỏ', 'Panic Values', 'Xét nghiệm'],
    synonyms: ['ion do', 'k+', 'na+', 'ca++', 'mg++', 'ha natri', 'ha kali']
  },
  {
    id: 'lab-panic-abg-lactate',
    title: 'Khí Máu Động Mạch (ABG) & Lactate Máu',
    category: 'Xét nghiệm & Báo động',
    badge: 'LAB • ICU/ER',
    badgeClass: 'badge-danger',
    icon: 'fa-lungs-virus',
    summary:
      'Giá trị tham chiếu chuẩn và ngưỡng nguy kịch của pH, PaCO₂, PaO₂, HCO₃⁻, Lactate và tỷ số PaO₂/FiO₂ (P/F).',
    details: {
      firstLine: 'Ngưỡng báo động đỏ Khí máu & Lactate:',
      dosing: [
        'pH máu: Bình thường 7.35 – 7.45 | BÁO ĐỘNG: < 7.20 (toan máu nặng) hoặc > 7.60 (kiềm máu nặng).',
        'PaCO₂: Bình thường 35 – 45 mmHg | BÁO ĐỘNG: < 20 mmHg hoặc > 65 mmHg (suy hô hấp tăng CO₂). PaO₂ < 50–60 mmHg (thiếu oxy nặng).',
        'HCO₃⁻: Bình thường 22 – 26 mEq/L | BÁO ĐỘNG: < 10 mEq/L hoặc > 40 mEq/L. Lactate: Bình thường < 2.0 mmol/L | BÁO ĐỘNG: ≥ 4.0 mmol/L (giảm tưới máu mô nặng).'
      ],
      secondary: [
        'Phân độ ARDS theo PaO₂/FiO₂ (P/F): Nhẹ 200–300; Trung bình 100–200; Nặng < 100 mmHg (với PEEP ≥ 5 cmH₂O).',
        'Công thức Winter kiểm tra bù trừ toan chuyển hóa: PaCO₂ dự kiến = 1.5 × [HCO₃⁻] + 8 (± 2).'
      ]
    },
    tags: ['Khí máu', 'ABG', 'Lactate', 'pH', 'PaCO2', 'ARDS', 'Báo động đỏ'],
    synonyms: ['khi mau dong mach', 'toan chuyen hoa', 'toan ho hap', 'p/f', 'hco3']
  },
  {
    id: 'lab-panic-hematology',
    title: 'Huyết Học & Đông Máu Cầm Máu — Ngưỡng Báo Động',
    category: 'Xét nghiệm & Báo động',
    badge: 'LAB • HEME',
    badgeClass: 'badge-warning',
    icon: 'fa-droplet',
    summary:
      'Ngưỡng chỉ định truyền máu, truyền tiểu cầu và cảnh báo nguy cơ xuất huyết / nhiễm khuẩn nặng trên công thức máu và đông máu.',
    details: {
      firstLine: 'Ngưỡng báo động đỏ Huyết học & Đông máu:',
      dosing: [
        'Hemoglobin (Hb): Bình thường 12–16 g/dL | BÁO ĐỘNG: < 7.0 g/dL (chỉ định truyền khối hồng cầu ở đa số bệnh nhân; < 8.0 g/dL nếu bệnh mạch vành cấp).',
        'Tiểu cầu (PLT): Bình thường 150–400 G/L | BÁO ĐỘNG: < 20 G/L (nguy cơ xuất huyết tự phát; < 10 G/L chỉ định truyền dự phòng; < 50 G/L trước thủ thuật xâm lấn).',
        'Đông máu: INR > 4.5–5.0 (nguy cơ xuất huyết cao khi dùng kháng Vitamin K); Fibrinogen < 1.0 g/L (nghi DIC, cân nhắc tủa lạnh).'
      ],
      secondary: [
        'Bạch cầu (WBC): < 1.0 G/L hoặc Bạch cầu hạt trung tính (ANC) < 0.5 G/L → Cảnh báo giảm bạch cầu hạt nặng (Sốt giảm bạch cầu hạt là cấp cứu nội khoa!).',
        'D-Dimer tăng cao có giá trị loại trừ (âm tính giả rất thấp) khi xác suất lâm sàng Wells thấp, không dùng đơn độc để chẩn đoán xác định PE/DVT.'
      ]
    },
    tags: ['Huyết học', 'Hemoglobin', 'Tiểu cầu', 'INR', 'Fibrinogen', 'DIC', 'Truyền máu'],
    synonyms: ['cong thuc mau', 'ctm', 'dong mau', 'plt', 'hb', 'wbc', 'anc']
  },
  {
    id: 'lab-panic-biochemistry',
    title: 'Sinh Hóa Tim — Thận — Gan — Đường Huyết Nguy Kịch',
    category: 'Xét nghiệm & Báo động',
    badge: 'LAB • STAT',
    badgeClass: 'badge-warning',
    icon: 'fa-flask-vial',
    summary:
      'Các chỉ số sinh hóa báo động đỏ tại phòng cấp cứu: Đường huyết, Troponin, Creatinine, Men gan, Bilirubin, Amylase/Lipase.',
    details: {
      firstLine: 'Ngưỡng báo động đỏ Sinh hóa cốt lõi:',
      dosing: [
        'Đường huyết (Glucose): Bình thường 3.9–5.6 mmol/L | BÁO ĐỘNG: < 2.8 mmol/L (< 50 mg/dL — Hạ đường huyết nặng, bơm Glucose 30% ngay) hoặc > 25 mmol/L (> 450 mg/dL — Tầm soát DKA/HHS).',
        'Men tim hs-Troponin I/T: Tăng động học (> bách phân vị 99 + biến thiên ≥ 20% sau 1–3h) → Hội chứng vành cấp.',
        'Chức năng thận & gan: Creatinine tăng cấp ≥ 26.5 µmol/L trong 48h (AKI KDIGO); AST/ALT > 1000 U/L (viêm gan cấp/ngộ độc Paracetamol/sốc gan).'
      ],
      secondary: [
        'Viêm tụy cấp: Amylase hoặc Lipase tăng ≥ 3 lần giới hạn trên bình thường (Lipase đặc hiệu và tồn tại lâu hơn Amylase).',
        'Suy tim cấp: NT-proBNP < 300 pg/mL (hoặc BNP < 100 pg/mL) giúp loại trừ suy tim cấp với độ nhạy rất cao.'
      ]
    },
    tags: ['Sinh hóa', 'Glucose', 'Troponin', 'Creatinine', 'Men gan', 'NT-proBNP', 'Lipase'],
    synonyms: ['ha duong huyet', 'men tim', 'aki', 'suy gan', 'viem tuy cap']
  },
  {
    id: 'lab-unit-converter',
    title: 'Quy Đổi Đơn Vị Xét Nghiệm & Hiệu Chỉnh Điện Giải',
    category: 'Xét nghiệm & Báo động',
    badge: 'TOOL • CONVERTER',
    badgeClass: 'badge-primary',
    icon: 'fa-right-left',
    summary:
      'Công cụ quy đổi tức thì SI ↔ thông thường (Creatinine, Glucose, Bilirubin) và tính nhanh Calci hiệu chỉnh theo Albumin, Natri hiệu chỉnh theo Glucose.',
    details: {
      firstLine: 'Hệ số quy đổi chuẩn quốc tế (SI ↔ Conventional):',
      dosing: [
        'Creatinine: mg/dL = µmol/L ÷ 88.4  |  µmol/L = mg/dL × 88.4.',
        'Glucose: mg/dL = mmol/L × 18.02  |  mmol/L = mg/dL ÷ 18.02.',
        'Bilirubin: mg/dL = µmol/L ÷ 17.1  |  Cholesterol: mg/dL = mmol/L × 38.67.'
      ],
      secondary: [
        'Calci hiệu chỉnh (theo Albumin): Ca_hc (mmol/L) = Ca_đo + 0.02 × (40 − Albumin [g/L]).',
        'Natri hiệu chỉnh (khi tăng đường huyết): Na_hc = Na_đo + 0.288 × (Glucose [mmol/L] − 5.5)  [hoặc + 1.6 mEq/L cho mỗi 100 mg/dL Glucose tăng trên 100].'
      ]
    },
    tags: ['Quy đổi đơn vị', 'Creatinine', 'Glucose', 'Calci hiệu chỉnh', 'Natri hiệu chỉnh', 'SI'],
    synonyms: ['doi don vi', 'umol', 'mmol', 'mg/dl', 'ca hieu chinh', 'na hieu chinh'],
    calcType: 'unit'
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 4: CÔNG CỤ LÂM SÀNG (4 CÔNG CỤ TƯƠNG TÁC)
  // ══════════════════════════════════════════════════════════
  {
    id: 'tool-bmi-calculator',
    title: 'BMI — Chỉ Số Khối Cơ Thể, IBW & ABW (WPRO / WHO)',
    category: 'Công cụ',
    badge: 'TOOL • DINH DƯỠNG',
    badgeClass: 'badge-primary',
    icon: 'fa-calculator',
    summary:
      'Tính nhanh BMI chuẩn Châu Á - Thái Bình Dương (IDI & WPRO) cùng Cân nặng lý tưởng (IBW) và Cân nặng hiệu chỉnh (ABW) để tính liều thuốc.',
    details: {
      firstLine: 'Công thức: BMI = Cân nặng (kg) / [Chiều cao (m)]²',
      dosing: [
        'BMI < 18.5 kg/m²: Gầy / Thiếu năng lượng trường diễn (CED).',
        'BMI 18.5 – 22.9 kg/m²: Bình thường (Thể trạng chuẩn người Việt Nam).',
        'BMI 23.0 – 24.9 kg/m²: Tiền béo phì (Thừa cân).',
        'BMI 25.0 – 29.9 kg/m²: Béo phì độ I | BMI ≥ 30.0 kg/m²: Béo phì độ II.'
      ],
      secondary: [
        'Cân nặng lý tưởng (IBW): Nam = 50 + 0.91 × [Cao (cm) − 152.4]; Nữ = 45.5 + 0.91 × [Cao (cm) − 152.4].',
        'Cân nặng hiệu chỉnh (ABW): ABW = IBW + 0.4 × [Cân nặng thực tế − IBW] (dùng tính liều Aminoglycoside, Vancomycin ở người béo phì).'
      ]
    },
    tags: ['BMI', 'Béo phì', 'WPRO', 'Dinh dưỡng', 'IBW', 'ABW', 'Công cụ'],
    synonyms: ['can nang ly tuong', 'can nang hieu chinh', 'beo phi', 'the trang'],
    actionUrl: '#/calculators/bmi-calculator',
    actionText: 'Mở máy tính BMI',
    calcType: 'bmi'
  },
  {
    id: 'tool-crcl-cockcroft-gault',
    title: 'CrCl — Độ Thanh Thải Creatinine (Cockcroft - Gault)',
    category: 'Công cụ',
    badge: 'TOOL • DƯỢC LÝ',
    badgeClass: 'badge-info',
    icon: 'fa-flask',
    summary:
      'Ước tính độ thanh thải Creatinine chuẩn FDA và Dược thư Quốc gia dùng để hiệu chỉnh liều kháng sinh, DOAC, hóa trị và bảo vệ thận.',
    details: {
      firstLine: 'Phương trình Cockcroft - Gault (Creatinine tính theo mg/dL):',
      dosing: [
        'Nam giới: CrCl (mL/phút) = [(140 − Tuổi) × Cân nặng (kg)] / [72 × Creatinine HT (mg/dL)].',
        'Nữ giới: CrCl (mL/phút) = CrCl (Nam) × 0.85.',
        'Quy đổi Creatinine: µmol/L ÷ 88.4 = mg/dL (hoặc Mẫu số = 0.814 × Creatinine µmol/L).'
      ],
      secondary: [
        'Chọn cân nặng: Dùng TBW nếu nhẹ cân (TBW < IBW); dùng IBW nếu cân nặng bình thường; dùng ABW nếu béo phì (BMI ≥ 30 hoặc TBW > 120% IBW).',
        'Phân tầng chỉnh liều: > 80 (Bình thường); 50–80 (Nhẹ); 30–50 (Trung bình); 10–30 (Nặng); < 10 mL/p (Suy thận giai đoạn cuối).'
      ]
    },
    tags: ['CrCl', 'Cockcroft Gault', 'Độ thanh thải', 'Chỉnh liều thuốc', 'Kháng sinh', 'Thận'],
    synonyms: ['chinh lieu khang sinh', 'thanh thai creatinin', 'suy than', 'doac'],
    actionUrl: '#/calculators/egfr-calculator',
    actionText: 'Mở máy tính CrCl',
    calcType: 'crcl'
  },
  {
    id: 'tool-egfr-ckd-epi',
    title: 'eGFR — Mức Lọc Cầu Thận & Phân Độ CKD (CKD-EPI 2021)',
    category: 'Công cụ',
    badge: 'TOOL • THẬN HỌC',
    badgeClass: 'badge-success',
    icon: 'fa-vial-virus',
    summary:
      'Đánh giá mức lọc cầu thận ước tính theo phương trình CKD-EPI 2021 (không phụ thuộc chủng tộc) và phân tầng giai đoạn Bệnh thận mạn theo KDIGO.',
    details: {
      firstLine: 'Phân tầng Bệnh thận mạn KDIGO theo eGFR (mL/phút/1.73 m²):',
      dosing: [
        'G1 (≥ 90): Bình thường/tăng (kèm tổn thương thận > 3 tháng) | G2 (60–89): Giảm nhẹ.',
        'G3a (45–59): Giảm nhẹ–TB | G3b (30–44): Giảm TB–nặng (Thận trọng Metformin, cản quang, NSAIDs).',
        'G4 (15–29): Giảm nặng (Chuẩn bị điều trị thay thế thận) | G5 (< 15): Suy thận giai đoạn cuối.'
      ],
      secondary: [
        'CKD-EPI 2021: eGFR = 142 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^-1.200 × 0.9938^Tuổi [× 1.012 nếu Nữ]. (Nữ: κ=0.7, α=-0.241; Nam: κ=0.9, α=-0.302).',
        'Lưu ý: eGFR dùng chẩn đoán/theo dõi CKD; CrCl (Cockcroft-Gault) vẫn là chuẩn chỉnh liều phần lớn thuốc.'
      ]
    },
    tags: ['eGFR', 'CKD-EPI', 'KDIGO', 'Bệnh thận mạn', 'Suy thận', 'Creatinine'],
    synonyms: ['muc loc cau than', 'benh than man', 'ckd', 'gfr'],
    actionUrl: '#/calculators/egfr-calculator',
    actionText: 'Mở máy tính eGFR',
    calcType: 'egfr'
  },
  {
    id: 'tool-fluid-maintenance',
    title: 'Dịch Truyền Duy Trì (4-2-1) & Bù Dịch Bỏng (Parkland)',
    category: 'Công cụ',
    badge: 'TOOL • DỊCH TRUYỀN',
    badgeClass: 'badge-info',
    icon: 'fa-faucet-drip',
    summary:
      'Tính tốc độ dịch truyền duy trì theo quy tắc Holliday-Segar (4-2-1) cho cả Nhi & Người lớn, và công thức Parkland cho bệnh nhân bỏng nặng.',
    details: {
      firstLine: 'Quy tắc Holliday-Segar (4-2-1) tính tốc độ truyền duy trì (mL/giờ):',
      dosing: [
        '10 kg đầu tiên: 4 mL/kg/giờ (100 mL/kg/24h).',
        '10 kg tiếp theo (11–20 kg): + 2 mL/kg/giờ (+ 50 mL/kg/24h).',
        'Mỗi kg trên 20 kg: + 1 mL/kg/giờ (+ 20 mL/kg/24h).'
      ],
      secondary: [
        'Công thức Parkland (Bỏng ≥ 20% diện tích cơ thể): Tổng dịch 24h đầu = 4 mL × Cân nặng (kg) × %TBSA (Ringer Lactate).',
        'Phân bổ Parkland: Truyền 1/2 tổng lượng dịch trong 8 giờ đầu (tính từ lúc BỊ BỎNG) và 1/2 còn lại trong 16 giờ tiếp theo.'
      ]
    },
    tags: ['Dịch truyền', '4-2-1', 'Holliday-Segar', 'Parkland', 'Bỏng', 'Bù dịch'],
    synonyms: ['bu dich', 'truyen dich', 'dich duy tri', 'bong', 'tbsa'],
    actionUrl: '#/calculators/ql-bu-dich-studio',
    actionText: 'Studio Bù dịch',
    calcType: 'fluid'
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 5: THANG ĐIỂM LÂM SÀNG (8 THANG ĐIỂM)
  // ══════════════════════════════════════════════════════════
  {
    id: 'score-news2',
    title: 'NEWS2 — Cảnh Báo Sớm Nguy Kịch (RCP)',
    category: 'Thang điểm',
    badge: 'SCORE • NGUY CƠ',
    badgeClass: 'badge-purple',
    icon: 'fa-bed-pulse',
    summary:
      'Thang điểm cảnh báo sớm chuẩn Hoàng gia Anh (RCP). Đánh giá nhanh nguy cơ tử vong, suy hô hấp và nhu cầu chuyển ICU.',
    details: {
      firstLine: 'Lượng giá 6 thông số sinh hiệu (Nhịp thở, SpO2, Oxy, HATT, Mạch, Tri giác ACVPU, Nhiệt độ):',
      dosing: [
        '0 – 4 điểm: NGUY CƠ THẤP → Theo dõi mỗi 4 – 6 giờ.',
        'Điểm đơn lẻ = 3 (ở 1 thông số bất kỳ): NGUY CƠ TRUNG BÌNH ĐƠN LẺ → Bác sĩ khám ngay trong 30 phút.',
        '5 – 6 điểm: NGUY CƠ TRUNG BÌNH → Theo dõi mỗi 1 giờ, hội chẩn hồi sức.',
        '≥ 7 điểm: NGUY CƠ CAO (NGUY KỊCH) → Kích hoạt Đội phản ứng nhanh (RRT), chuyển ICU.'
      ],
      secondary: [
        'Thang SpO2 2 cho COPD tăng CO2 (đích 88–92%): 88–92% = 0đ; 93–94% có oxy = 1đ; 95–96% có oxy = 2đ; ≥ 97% có oxy = 3đ.',
        'ACVPU: Alert = 0đ; New Confusion / Voice / Pain / Unresponsive = 3đ.'
      ]
    },
    tags: ['NEWS2', 'Cảnh báo sớm', 'ICU', 'Sinh hiệu', 'Triage', 'Thang điểm'],
    synonyms: ['canh bao som', 'nguy kich', 'sinh hieu', 'acvpu'],
    actionUrl: '#/calculators/news2-score',
    actionText: 'Tính NEWS2 đầy đủ',
    calcType: 'news2'
  },
  {
    id: 'score-qsofa',
    title: 'qSOFA — Sàng Lọc Nhanh Nhiễm Khuẩn Huyết (Sepsis-3)',
    category: 'Thang điểm',
    badge: 'SCORE • SÀNG LỌC',
    badgeClass: 'badge-warning',
    icon: 'fa-stopwatch',
    summary:
      'Công cụ sàng lọc tại giường bệnh (3 tiêu chí lâm sàng, không cần xét nghiệm) giúp nhận diện nhanh bệnh nhân nhiễm trùng nguy cơ diễn tiến xấu.',
    details: {
      firstLine: '3 tiêu chí lâm sàng tức thì (mỗi tiêu chí = 1 điểm):',
      dosing: [
        '1. Nhịp thở nhanh ≥ 22 lần/phút (1 điểm).',
        '2. Thay đổi tri giác cấp tính — GCS < 15 điểm (1 điểm).',
        '3. Huyết áp tâm thu ≤ 100 mmHg (1 điểm).'
      ],
      secondary: [
        'qSOFA ≥ 2 điểm: Tiên lượng xấu (tăng nguy cơ tử vong 3–14 lần) → Đánh giá ngay SOFA đầy đủ, đo Lactate, cấy máu và khởi động Hour-1 Bundle.',
        'qSOFA âm tính (< 2) KHÔNG loại trừ Sepsis nếu lâm sàng còn nghi ngờ cao.'
      ]
    },
    tags: ['qSOFA', 'Sepsis', 'Sàng lọc', 'Cấp cứu', 'Tri giác', 'Thang điểm'],
    synonyms: ['nhiem khuan huyet', 'nhiem trung huyet', 'sang loc sepsis'],
    actionUrl: '#/calculators/qsofa-score',
    actionText: 'Mở trang qSOFA',
    calcType: 'qsofa'
  },
  {
    id: 'score-curb65',
    title: 'CURB-65 — Phân Tầng Mức Độ Viêm Phổi Cộng Đồng (CAP)',
    category: 'Thang điểm',
    badge: 'SCORE • CAP',
    badgeClass: 'badge-info',
    icon: 'fa-lungs-virus',
    summary:
      'Thang điểm BTS gọn nhẹ giúp quyết định nhanh nơi điều trị (Ngoại trú / Nội trú / ICU) cho bệnh nhân Viêm phổi mắc phải cộng đồng.',
    details: {
      firstLine: '5 tiêu chí CURB-65 (mỗi tiêu chí = 1 điểm):',
      dosing: [
        'C — Confusion (Lú lẫn mới xuất hiện) | U — Urea > 7 mmol/L (BUN > 19 mg/dL).',
        'R — Respiratory rate ≥ 30 lần/phút | B — Blood pressure (HATT < 90 hoặc HATTr ≤ 60 mmHg).',
        '65 — Tuổi ≥ 65.'
      ],
      secondary: [
        '0 – 1 điểm (Tử vong ~1.5%): Điều trị ngoại trú.',
        '2 điểm (Tử vong ~9.2%): Nhập viện điều trị nội trú.',
        '3 – 5 điểm (Tử vong 22–57%): Viêm phổi nặng → Nhập viện khẩn, cân nhắc ICU nếu 4–5 điểm.'
      ]
    },
    tags: ['CURB-65', 'Viêm phổi', 'CAP', 'Hô hấp', 'Kháng sinh', 'Thang điểm'],
    synonyms: ['curb65', 'viem phoi cong dong', 'cap'],
    actionUrl: '#/calculators/curb65-score',
    actionText: 'Mở trang CURB-65',
    calcType: 'curb65'
  },
  {
    id: 'score-sirs',
    title: 'SIRS — Hội Chứng Đáp Ứng Viêm Hệ Thống',
    category: 'Thang điểm',
    badge: 'SCORE • VIÊM',
    badgeClass: 'badge-warning',
    icon: 'fa-temperature-arrow-up',
    summary:
      'Đánh giá phản ứng viêm toàn thân (do nhiễm trùng, viêm tụy cấp, chấn thương, bỏng...). Dương tính khi đạt ≥ 2/4 tiêu chí.',
    details: {
      firstLine: '4 tiêu chí chẩn đoán SIRS (Đạt ≥ 2 tiêu chí = SIRS dương tính):',
      dosing: [
        'Thân nhiệt > 38.0°C hoặc < 36.0°C.',
        'Nhịp tim > 90 lần/phút.',
        'Nhịp thở > 20 lần/phút HOẶC PaCO₂ < 32 mmHg.',
        'Bạch cầu > 12 G/L hoặc < 4 G/L HOẶC > 10% bạch cầu non (bands).'
      ],
      secondary: [
        'Độ nhạy cao giúp sàng lọc sớm phản ứng viêm hệ thống và tiên lượng nặng trong Viêm tụy cấp (SIRS kéo dài > 48h).'
      ]
    },
    tags: ['SIRS', 'Viêm hệ thống', 'Sốt', 'Bạch cầu', 'Viêm tụy cấp', 'Thang điểm'],
    synonyms: ['dap ung viem', 'viem he thong', 'sot', 'bach cau'],
    calcType: 'sirs'
  },
  {
    id: 'score-cha2ds2-vasc',
    title: 'CHA₂DS₂-VASc — Nguy Cơ Đột Quỵ Trong Rung Nhĩ (ESC)',
    category: 'Thang điểm',
    badge: 'SCORE • TIM MẠCH',
    badgeClass: 'badge-primary',
    icon: 'fa-heart-circle-exclamation',
    summary:
      'Phân tầng nguy cơ đột quỵ thiếu máu não ở bệnh nhân rung nhĩ không do bệnh van tim để quyết định chỉ định thuốc kháng đông đường uống (OAC).',
    details: {
      firstLine: 'Các yếu tố nguy cơ (Tổng tối đa 9 điểm):',
      dosing: [
        'C: Suy tim sung huyết (+1) | H: Tăng huyết áp (+1) | A₂: Tuổi ≥ 75 (+2) | D: Đái tháo đường (+1).',
        'S₂: Tiền sử Đột quỵ / TIA / Thuyên tắc huyết khối (+2).',
        'V: Bệnh mạch máu — NMCT cũ, PAD, mảng xơ vữa ĐMC (+1) | A: Tuổi 65–74 (+1) | Sc: Giới Nữ (+1).'
      ],
      secondary: [
        'Nam ≥ 2 điểm / Nữ ≥ 3 điểm: CHỈ ĐỊNH MẠNH (Class I) dùng thuốc kháng đông (ưu tiên NOAC/DOAC).',
        'Nam = 1 điểm / Nữ = 2 điểm: Cân nhắc dùng kháng đông (Class IIa) dựa trên cân bằng nguy cơ xuất huyết (HAS-BLED).'
      ]
    },
    tags: ['CHA2DS2-VASc', 'Rung nhĩ', 'Kháng đông', 'NOAC', 'Đột quỵ', 'Tim mạch'],
    synonyms: ['chadsvasc', 'chads2', 'rung nhi', 'khang dong', 'afib'],
    calcType: 'cha2ds2'
  },
  {
    id: 'score-gcs',
    title: 'GCS — Thang Điểm Hôn Mê Glasgow (E + V + M)',
    category: 'Thang điểm',
    badge: 'SCORE • THẦN KINH',
    badgeClass: 'badge-purple',
    icon: 'fa-eye',
    summary:
      'Đánh giá nhanh và chuẩn hóa mức độ ý thức / hôn mê (3 – 15 điểm). Chỉ định đặt nội khí quản bảo vệ đường thở khi GCS ≤ 8.',
    details: {
      firstLine: 'Tổng điểm = Mắt (E: 1–4) + Lời nói (V: 1–5) + Vận động (M: 1–6):',
      dosing: [
        '13 – 15 điểm: Chấn thương sọ não / Rối loạn ý thức NHẸ.',
        '9 – 12 điểm: Mức độ TRUNG BÌNH — Cần theo dõi sát thần kinh và chụp CT sọ não.',
        '≤ 8 điểm: HÔN MÊ NẶNG ("GCS ≤ 8, Intubate!") — Chỉ định đặt nội khí quản bảo vệ đường thở.'
      ],
      secondary: [
        'Luôn ghi tách rõ từng thành phần (VD: GCS 11đ = E3V3M5) thay vì chỉ ghi tổng điểm.',
        'Nếu bệnh nhân đã đặt NKQ, ghi thành phần lời nói là VT (VD: E2VTM4).'
      ]
    },
    tags: ['GCS', 'Glasgow', 'Hôn mê', 'Ý thức', 'Thần kinh', 'Nội khí quản'],
    synonyms: ['glasgow', 'hon me', 'tri giac', 'y thuc', 'chan thuong so nao'],
    calcType: 'gcs'
  },
  {
    id: 'score-sofa',
    title: 'SOFA — Đánh Giá Suy Đa Tạng (Sepsis-3)',
    category: 'Thang điểm',
    badge: 'SCORE • ICU',
    badgeClass: 'badge-danger',
    icon: 'fa-heart-circle-exclamation',
    summary:
      'Tiêu chuẩn vàng chẩn đoán Sepsis (tăng cấp tính ≥ 2 điểm SOFA so với nền) và tiên lượng tử vong tại khoa Hồi sức tích cực.',
    details: {
      firstLine: 'Chấm điểm 6 hệ cơ quan (0 – 4 điểm/hệ, tổng tối đa 24 điểm):',
      dosing: [
        'Hô hấp (PaO₂/FiO₂): < 400 (1đ), < 300 (2đ), < 200 thở máy (3đ), < 100 thở máy (4đ).',
        'Đông máu (Tiểu cầu G/L): < 150 (1đ), < 100 (2đ), < 50 (3đ), < 20 (4đ).',
        'Gan (Bilirubin µmol/L): 20–32 (1đ), 33–101 (2đ), 102–204 (3đ), > 204 (4đ).',
        'Tim mạch: MAP < 70 (1đ), Dopamine ≤ 5/Dobutamine (2đ), Norad ≤ 0.1 (3đ), Norad > 0.1 mcg/kg/p (4đ).',
        'Thần kinh (GCS): 13–14 (1đ), 10–12 (2đ), 6–9 (3đ), < 6 (4đ) | Thận (Creatinine µmol/L): 110–170 (1đ), 171–299 (2đ), 300–440 (3đ), > 440 hoặc vô niệu (4đ).'
      ],
      secondary: [
        'Tăng ≥ 2 điểm SOFA trên nền nghi ngờ nhiễm trùng = Chẩn đoán xác định Sepsis (tử vong nội viện > 10%).'
      ]
    },
    tags: ['SOFA', 'Sepsis-3', 'Suy đa tạng', 'ICU', 'Hồi sức', 'Thang điểm'],
    synonyms: ['suy da tang', 'sepsis 3', 'hoi suc'],
    actionUrl: '#/calculators/sofa-score',
    actionText: 'Tính điểm SOFA'
  },
  {
    id: 'score-psi',
    title: 'PSI / PORT — Tiên Lượng Mức Độ Viêm Phổi Nặng',
    category: 'Thang điểm',
    badge: 'SCORE • HÔ HẤP',
    badgeClass: 'badge-info',
    icon: 'fa-lungs',
    summary:
      'Thang điểm chi tiết 20 biến số phân tầng 5 lớp nguy cơ (Class I – V) cho Viêm phổi cộng đồng, nhạy hơn CURB-65 trong nhận diện nhóm nguy cơ thấp.',
    details: {
      firstLine: 'Phân tầng 5 nhóm nguy cơ (Fine Score):',
      dosing: [
        'Class I (< 50 tuổi, không bệnh nền) & Class II (≤ 70đ): Nguy cơ rất thấp (tử vong 0.1–0.6%) → Ngoại trú.',
        'Class III (71–90đ): Nguy cơ thấp (tử vong ~2.8%) → Ngoại trú theo dõi sát hoặc nhập viện ngắn hạn.',
        'Class IV (91–130đ): Nguy cơ trung bình (tử vong ~8.2%) → Nhập viện điều trị nội trú.',
        'Class V (> 130đ): Nguy cơ cao (tử vong ~29.2%) → Nhập viện khẩn, đánh giá chỉ định ICU.'
      ],
      secondary: [
        'Cộng điểm lớn: Ung thư (+30), Bệnh gan (+20), Suy tim/Bệnh mạch não/Bệnh thận (+10), Lú lẫn (+20), pH < 7.35 (+30), HATT < 90 (+20).'
      ]
    },
    tags: ['PSI', 'PORT', 'Viêm phổi', 'CAP', 'Hô hấp', 'Thang điểm'],
    synonyms: ['fine score', 'viem phoi cong dong', 'port score'],
    actionUrl: '#/calculators/psi-score',
    actionText: 'Tính điểm PSI'
  },

  // ══════════════════════════════════════════════════════════
  // NHÓM 6: RED FLAGS (DẤU HIỆU CỜ ĐỎ LÂM SÀNG)
  // ══════════════════════════════════════════════════════════
  {
    id: 'redflag-low-back-pain',
    title: 'Red Flags — Đau Lưng / Đau Cột Sống (Low Back Pain)',
    category: 'Red flags',
    badge: 'RED FLAGS • CỘT SỐNG',
    badgeClass: 'badge-danger',
    icon: 'fa-bone',
    summary:
      'Sàng lọc cờ đỏ cột sống để không bỏ sót Hội chứng chùm đuôi ngựa, di căn/chèn ép tủy, nhiễm trùng cột sống, gãy đốt sống và phình ĐMC bụng.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Tuổi khởi phát:** **< 16 tuổi** hoặc **> 50 tuổi**.',
        '**Chèn ép chùm đuôi ngựa:** **Tê vùng yên ngựa** (Saddle anesthesia), **giảm trương lực cơ vòng hậu môn**, yếu hai chân, rối loạn tiểu tiện (bí tiểu/khó tiểu).',
        '**Nguy cơ ác tính:** **Tiền sử ung thư**, sụt cân không rõ nguyên nhân.',
        '**Nguy cơ nhiễm trùng:** **Sốt, rét run**, tiền sử nghiện ma túy tĩnh mạch (IVDU), suy giảm miễn dịch, thủ thuật cột sống gần đây.',
        '**Đau không do cơ học:** Đau tăng khi nghỉ hoặc đau **về đêm** (Non-mechanical / Night pain).',
        '**Nguy cơ gãy xương:** Đau dữ dội đột ngột sau **chấn thương**, dùng **corticoid kéo dài** hoặc loãng xương.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Hội chứng chùm đuôi ngựa (CES)**, **Ung thư di căn cột sống / Chèn ép tủy (MSCC)**, **Nhiễm trùng cột sống / Áp xe ngoài màng cứng**, **Gãy đốt sống**, **Phình bóc tách ĐMC bụng (AAA)**.',
        '**Định hướng CLS mũi nhọn:** Chỉ định **MRI thắt lưng khẩn** khi nghi Hội chứng chùm đuôi ngựa hoặc chèn ép tủy.'
      ]
    },
    tags: ['Red flags', 'Đau lưng', 'Cột sống', 'Chùm đuôi ngựa', 'Chèn ép tủy', 'Gãy đốt sống'],
    synonyms: [
      'red flag',
      'co do',
      'dau lung',
      'dau cot song',
      'low back pain',
      'cauda equina',
      'chum duoi ngua',
      'te yen ngua',
      'bi tieu',
      'mscc',
      'ap xe ngoai mang cung',
      'gay dot song'
    ]
  },
  {
    id: 'redflag-headache',
    title: 'Red Flags — Đau Đầu (Headache)',
    category: 'Red flags',
    badge: 'RED FLAGS • THẦN KINH',
    badgeClass: 'badge-danger',
    icon: 'fa-brain',
    summary:
      'Nhận diện sớm đau đầu thứ phát nguy kịch: Xuất huyết dưới nhện (SAH), Viêm màng não/Viêm não, U não, Viêm ĐM tế bào khổng lồ (GCA) và Tăng ALNS.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Đau đầu "như sét đánh" (Thunderclap):** Khởi phát đột ngột, dữ dội nhất trong đời.',
        '**Tuổi khởi phát:** Đau đầu mới xuất hiện ở người **> 50 tuổi**.',
        '**Hội chứng nhiễm trùng / màng não:** Đau đầu kèm **sốt**, **cổ cứng** (Nuchal rigidity).',
        '**Thần kinh khu trú / Tri giác:** **Rối loạn tri giác** (Altered mental status), dấu thần kinh khu trú.',
        '**Thị giác / Tăng ALNS:** **Phù gai thị** (Papilledema), giảm/mất thị lực; đau làm **thức giấc** hoặc tăng khi **ho/rặn/gắng sức**.',
        '**Cơ địa nguy cơ cao:** Ung thư, suy giảm miễn dịch, **có thai** hoặc đang dùng **thuốc chống đông**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Xuất huyết dưới nhện (SAH)**, **Viêm màng não / Viêm não**, **U não / Tổn thương choán chỗ**, **Viêm động mạch tế bào khổng lồ (GCA)**, **Tăng áp lực nội sọ (ICP)**.'
      ]
    },
    tags: ['Red flags', 'Đau đầu', 'Thần kinh', 'SAH', 'Viêm màng não', 'GCA'],
    synonyms: [
      'red flag',
      'co do',
      'dau dau',
      'headache',
      'thunderclap',
      'set danh',
      'xuat huyet duoi nhen',
      'sah',
      'co cung',
      'viem mang nao',
      'phu gai thi',
      'u nao',
      'gca'
    ]
  },
  {
    id: 'redflag-abdominal-pain',
    title: 'Red Flags — Đau Bụng Mạn & Cấp (Abdominal Pain)',
    category: 'Red flags',
    badge: 'RED FLAGS • TIÊU HÓA',
    badgeClass: 'badge-danger',
    icon: 'fa-triangle-exclamation',
    summary:
      'Phân định đau bụng chức năng lành tính với Ung thư tiêu hóa, IBD, Vỡ phình ĐMC bụng, Thai ngoài tử cung vỡ và Vỡ tạng rỗng/Viêm phúc mạc.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Xuất huyết tiêu hóa:** Tiêu phân đen (Melena), tiêu máu tươi (Hematochezia), máu ẩn trong phân (+).',
        '**Sụt cân không ý muốn:** Sụt **> 10 lbs** (~4.5 kg) không rõ nguyên nhân.',
        '**Tuổi khởi phát:** Triệu chứng mới xuất hiện ở tuổi **≥ 50–60 tuổi**.',
        '**Toàn thân & ban đêm:** **Thiếu máu**, **sốt**, triệu chứng **về đêm** (Nocturnal symptoms).',
        '**Tiền sử gia đình:** Có người thân mắc **ung thư đại trực tràng** hoặc **bệnh viêm ruột (IBD)**.',
        '**Cấp cứu ngoại khoa / huyết động:** Cảm giác **buồn đại tiện cấp** kèm đau bụng cấp ở người lớn tuổi/phụ nữ trẻ; đau bụng kèm **tụt huyết áp / ngất**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Ung thư đường tiêu hóa** (đại trực tràng, dạ dày), **Bệnh viêm ruột thực thể (IBD)**, **Vỡ phình ĐMC bụng (Ruptured AAA)**, **Thai ngoài tử cung vỡ**, **Vỡ tạng rỗng / Viêm phúc mạc**.'
      ]
    },
    tags: ['Red flags', 'Đau bụng', 'Tiêu hóa', 'XHTH', 'Vỡ AAA', 'Thai ngoài tử cung'],
    synonyms: [
      'red flag',
      'co do',
      'dau bung',
      'abdominal pain',
      'xuat huyet tieu hoa',
      'phan den',
      'melena',
      'sut can',
      'ibd',
      'vo phinh dmc bung',
      'thai ngoai tu cung',
      'viem phuc mac'
    ]
  },
  {
    id: 'redflag-chest-pain',
    title: 'Red Flags — Đau Ngực (Chest Pain)',
    category: 'Red flags',
    badge: 'RED FLAGS • TIM MẠCH',
    badgeClass: 'badge-danger',
    icon: 'fa-heart-pulse',
    summary:
      '5 sát thủ đau ngực cấp cần loại trừ tức thì: Hội chứng vành cấp (ACS), Bóc tách ĐMC, Thuyên tắc phổi (PE), TKMP áp lực và Chèn ép tim cấp.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Kiểu mạch vành:** Đau **đè ép / siết chặt** lan ra tay trái, hai tay, vai, cổ hoặc hàm; kèm **vã mồ hôi**, khó thở, nôn/buồn nôn.',
        '**Kiểu bóc tách ĐMC:** Đau đột ngột dữ dội kiểu **xé rách (Ripping/Tearing)** lan ra sau lưng.',
        '**Chênh lệch mạch / HA:** Chênh lệch huyết áp **> 20 mmHg** hoặc bất đối xứng mạch giữa hai tay.',
        '**Suy tim / Sốc tim:** **Tụt huyết áp**, tiếng **T3**, ran ẩm ở phổi (Pulmonary crackles).',
        '**TKMP áp lực:** Đau ngực kèm **tụt huyết áp**, **lệch khí quản**, **mất rì rào phế nang một bên**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Hội chứng vành cấp (ACS)**, **Bóc tách động mạch chủ cấp**, **Thuyên tắc phổi (PE)**, **Tràn khí màng phổi áp lực**, **Chèn ép tim cấp**.',
        '**Định hướng CLS mũi nhọn:** ECG 12 chuyển đạo + Troponin cho ACS; **CT mạch máu có cản quang (CTA)** khi nghi bóc tách ĐMC hoặc PE.'
      ]
    },
    tags: ['Red flags', 'Đau ngực', 'Tim mạch', 'ACS', 'Bóc tách ĐMC', 'PE'],
    synonyms: [
      'red flag',
      'co do',
      'dau nguc',
      'chest pain',
      'acs',
      'nhoi mau co tim',
      'boc tach dong mach chu',
      'xe rach',
      'thuyen tac phoi',
      'tran khi mang phoi ap luc',
      'chen ep tim'
    ]
  },
  {
    id: 'redflag-upper-limb-pain',
    title: 'Red Flags — Đau Chi Trên / Đau Vai (Upper Limb Pain)',
    category: 'Red flags',
    badge: 'RED FLAGS • CƠ XƯƠNG KHỚP',
    badgeClass: 'badge-danger',
    icon: 'fa-hand',
    summary:
      'Cờ đỏ đau vai/tay đe dọa tính mạng hoặc mất chi: ACS, Thiếu máu chi cấp, DVT chi trên, Viêm khớp nhiễm khuẩn, Viêm cân mạc hoại tử, U Pancoast.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Quy chiếu mạch vành:** Đau vai/tay kèm **đau ngực, khó thở, vã mồ hôi**, đau tăng khi gắng sức.',
        '**Thiếu máu chi cấp:** Tay đau đột ngột, **lạnh, tái nhợt, mất mạch**, tê bì/yếu chi.',
        '**Tắc tĩnh mạch sâu:** **Phù cả tay, tím**, nổi tuần hoàn bàng hệ ở vai/ngực.',
        '**Nhiễm trùng tối khẩn:** **Sưng nóng đỏ một khớp cấp kèm sốt**; hoặc **đau dữ dội không tương xứng tổn thương da**, hoại tử lan nhanh.',
        '**Chèn ép tủy cổ:** **Yếu cơ tiến triển**, đi lại không vững, rối loạn cơ vòng.',
        '**Hội chứng Pancoast:** Người **hút thuốc lá** đau vai/tay, **teo cơ bàn tay**, **hội chứng Horner**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Hội chứng vành cấp (ACS)**, **Thiếu máu chi cấp**, **Huyết khối tĩnh mạch sâu chi trên (DVT)**, **Viêm khớp nhiễm khuẩn**, **Viêm cân mạc hoại tử**, **Bệnh lý tủy cổ**, **U đỉnh phổi (Pancoast)**.',
        '**Định hướng CLS mũi nhọn:** Siêu âm Doppler mạch máu chi trên khi nghi DVT hoặc thiếu máu chi cấp.'
      ]
    },
    tags: ['Red flags', 'Đau vai', 'Đau chi trên', 'Thiếu máu chi cấp', 'Pancoast', 'Viêm khớp nhiễm khuẩn'],
    synonyms: [
      'red flag',
      'co do',
      'dau vai',
      'dau chi tren',
      'dau tay',
      'upper limb pain',
      'thieu mau chi cap',
      'dvt chi tren',
      'viem khop nhiem khuan',
      'viem can mac hoai tu',
      'tuy co',
      'pancoast',
      'horner'
    ]
  },
  {
    id: 'redflag-dyspnea',
    title: 'Red Flags — Khó Thở (Dyspnea)',
    category: 'Red flags',
    badge: 'RED FLAGS • HÔ HẤP',
    badgeClass: 'badge-danger',
    icon: 'fa-lungs',
    summary:
      'Dấu hiệu suy hô hấp đe dọa ngừng thở, tắc nghẽn đường thở trên, thuyên tắc phổi (PE), hen/COPD nguy kịch và phù phổi cấp.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Suy hô hấp nặng:** Khó thở **lúc nghỉ mới xuất hiện**, **không thể nói trọn câu**.',
        '**Gắng sức hô hấp:** **Nhịp thở > 30 lần/phút**, co kéo cơ hô hấp phụ.',
        '**Thiếu oxy / Tăng CO₂:** **Giảm SpO₂ so với nền**, **tím tái** (Cyanosis), **lơ mơ / lú lẫn** (Altered mental status).',
        '**Hen/COPD nguy kịch:** **Phổi im lặng** (Silent chest), **mạch nghịch thường** (Pulsus paradoxus).',
        '**Tắc đường thở trên:** **Thở rít (Stridor)**, khàn tiếng tiến triển.',
        '**Nghi Thuyên tắc phổi:** Khó thở nặng đột ngột kèm **đau ngực kiểu màng phổi**, **ho ra máu**, **sưng đau một chân**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Suy hô hấp cấp**, **Thuyên tắc phổi (PE)**, **Tắc nghẽn đường thở trên**, **Cơn hen / COPD đợt cấp nặng**, **Suy tim cấp / Phù phổi cấp**.'
      ]
    },
    tags: ['Red flags', 'Khó thở', 'Hô hấp', 'Suy hô hấp', 'PE', 'Stridor', 'Silent chest'],
    synonyms: [
      'red flag',
      'co do',
      'kho tho',
      'dyspnea',
      'suy ho hap',
      'phoi im lang',
      'silent chest',
      'stridor',
      'tho rit',
      'mach nghich thuong',
      'phu phoi cap',
      'thuyen tac phoi'
    ]
  },
  {
    id: 'redflag-hemoptysis',
    title: 'Red Flags — Ho Ra Máu (Hemoptysis)',
    category: 'Red flags',
    badge: 'RED FLAGS • HÔ HẤP',
    badgeClass: 'badge-danger',
    icon: 'fa-lungs-virus',
    summary:
      'Nhận diện ho ra máu đe dọa tính mạng, nguy cơ tắc đường thở do cục máu đông, ung thư phổi, tổn thương ĐM phổi và hội chứng phổi – thận.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Nguy cơ đường thở / hô hấp:** **Cần thở máy** ngay khi nhập viện; **máu/cục máu đông gây tắc nghẽn đường thở**.',
        '**Rối loạn huyết động:** Ho ra máu kèm **tụt huyết áp, nhịp nhanh, giảm tưới máu**.',
        '**Tổn thương phổi lan rộng:** X-quang tổn thương **> 1 vùng phần tư phổi**; **xuất huyết phế nang lan tỏa (DAH)**.',
        '**Cơ địa tiên lượng xấu:** Tiền sử **ung thư phổi**, nhiễm nấm **Aspergillosis phổi**, rối loạn sử dụng **rượu mạn tính**.',
        '**Tổn thương đa cơ quan:** Ho ra máu phối hợp **suy thận, tiểu máu**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Ho ra máu đe dọa tính mạng**, **Ung thư phổi**, **Tổn thương động mạch phổi (Pulmonary artery erosion)**, **Hội chứng phổi – thận** (GPA, Anti-GBM).'
      ]
    },
    tags: ['Red flags', 'Ho ra máu', 'Hô hấp', 'DAH', 'Ung thư phổi', 'Phổi - thận'],
    synonyms: [
      'red flag',
      'co do',
      'ho ra mau',
      'hemoptysis',
      'xuat huyet phe nang',
      'dah',
      'aspergillosis',
      'ung thu phoi',
      'hoi chung phoi than',
      'anti gbm',
      'gpa'
    ]
  },
  {
    id: 'redflag-syncope',
    title: 'Red Flags — Ngất (Syncope)',
    category: 'Red flags',
    badge: 'RED FLAGS • TIM MẠCH',
    badgeClass: 'badge-danger',
    icon: 'fa-heart-circle-bolt',
    summary:
      'Phân biệt ngất phản xạ lành tính với ngất do tim mạch nguy cơ đột tử, thuyên tắc phổi và bóc tách động mạch chủ.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Hoàn cảnh báo động:** Ngất xảy ra **trong lúc đang gắng sức** hoặc **ở tư thế nằm** (Supine syncope).',
        '**Triệu chứng tim phổi đi kèm:** Ngất kèm **đau ngực, khó thở** hoặc **hồi hộp đánh trống ngực**.',
        '**Tiền sử nguy cơ cao:** Tiền sử **bệnh tim thực thể** hoặc **gia đình có người đột tử** (SCD).',
        '**Cận lâm sàng báo động:** **Bất thường trên điện tâm đồ (Abnormal ECG)**.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Ngất do nguyên nhân tim mạch** (loạn nhịp tim nguy hiểm, hẹp van ĐMC, bệnh cơ tim phì đại), **Thuyên tắc phổi (PE)**, **Bóc tách động mạch chủ**.'
      ]
    },
    tags: ['Red flags', 'Ngất', 'Tim mạch', 'Loạn nhịp', 'Đột tử', 'ECG'],
    synonyms: [
      'red flag',
      'co do',
      'ngat',
      'syncope',
      'ngat gang suc',
      'tu the nam',
      'dot tu',
      'loan nhip',
      'hep van dmc',
      'benh co tim phi dai'
    ]
  },
  {
    id: 'redflag-weight-changes',
    title: 'Red Flags — Thay Đổi Cân Nặng / Thừa Cân (Weight Changes)',
    category: 'Red flags',
    badge: 'RED FLAGS • NỘI TIẾT & CHUYỂN HÓA',
    badgeClass: 'badge-danger',
    icon: 'fa-weight-scale',
    summary:
      'Cờ đỏ tăng cân nhanh do ứ dịch/Cushing/tuyến yên và sụt cân nhanh do bệnh ác tính tiềm ẩn hoặc lao/nhiễm trùng hệ thống.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Ứ dịch cấp:** **Tăng cân nhanh** kèm **phù, khó thở, báng bụng, tiểu ít**.',
        '**Nghi Cushing:** **Rạn da tím rộng (> 1 cm)**, dễ bầm tím, yếu cơ gốc chi, THA & tăng đường huyết mới xuất hiện.',
        '**Tổn thương hạ đồi – tuyến yên:** Nhức đầu, **giảm thị trường**, **tiết sữa**, ăn không kiểm soát mới xuất hiện.',
        '**Sụt cân báo động:** Sụt **> 10% trong 6 tháng** hoặc **> 5% trong 1 tháng**, hoặc **BMI < 16 kg/m²**.',
        '**Hội chứng B / Ác tính / Lao:** **Sốt kéo dài**, đổ mồ hôi đêm, ho kéo dài, ho ra máu.',
        '**Báo động tiêu hóa:** **Nuốt khó tiến triển**, nôn kéo dài, xuất huyết tiêu hóa, thiếu máu thiếu sắt.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Ứ dịch cấp** (suy tim/suy thận/xơ gan), **Hội chứng Cushing**, **Tổn thương vùng dưới đồi – tuyến yên**, **Bệnh lý ác tính tiềm ẩn**, **Lao / Nhiễm trùng hệ thống**.'
      ]
    },
    tags: ['Red flags', 'Cân nặng', 'Sụt cân', 'Cushing', 'Ứ dịch', 'Ác tính'],
    synonyms: [
      'red flag',
      'co do',
      'thay doi can nang',
      'sut can',
      'tang can',
      'thua can',
      'cushing',
      'ran da tim',
      'u dich',
      'tuyen yen',
      'ac tinh',
      'lao'
    ]
  },
  {
    id: 'redflag-kidney-proteinuria',
    title: 'Red Flags — Bệnh Lý Thận / Đạm Niệu (Proteinuria / Kidney)',
    category: 'Red flags',
    badge: 'RED FLAGS • THẬN – TIẾT NIỆU',
    badgeClass: 'badge-danger',
    icon: 'fa-vial-virus',
    summary:
      'Cờ đỏ đạm niệu cần sinh thiết/xử trí chuyên khoa khẩn: Viêm cầu thận tiến triển nhanh (RPGN), Đa u tủy xương và Tiền sản giật.',
    details: {
      firstLine: '🚩 Dấu hiệu Cờ đỏ (Alarm Features):',
      dosing: [
        '**Tổn thương thận tiến triển:** **Protein niệu nhiều** kèm **tổn thương thận cấp (AKI)** hoặc **eGFR giảm nhanh**.',
        '**Cặn lắng hoạt động:** Protein niệu kèm **trụ hồng cầu (RBC casts)**, cặn lắng nước tiểu hoạt động.',
        '**Thận hư người lớn:** **Hội chứng thận hư mới xuất hiện** ở người lớn.',
        '**Biến chứng nặng:** Protein niệu kèm **tăng huyết áp nặng**, **phù phổi** hoặc **huyết khối**.',
        '**Bất tương xứng đạm/albumin (CRAB):** **Protein niệu toàn phần cao không tương xứng albumin niệu**, kèm thiếu máu, tăng calci máu, đau xương hoặc suy thận.'
      ],
      secondary: [
        '**Bệnh lý cần loại trừ:** **Viêm cầu thận tiến triển nhanh (RPGN)**, **Đa u tủy xương / Bệnh lý tương bào**, **Tiền sản giật ở thai phụ**.'
      ]
    },
    tags: ['Red flags', 'Thận', 'Đạm niệu', 'Protein niệu', 'RPGN', 'Đa u tủy xương'],
    synonyms: [
      'red flag',
      'co do',
      'benh ly than',
      'dam nieu',
      'protein nieu',
      'proteinuria',
      'rpgn',
      'tru hong cau',
      'than hu',
      'da u tuy xuong',
      'tien san giat',
      'aki'
    ]
  },
  {
    id: 'redflag-clinical-reasoning',
    title: '3 Nguyên Tắc Biện Luận Lâm Sàng Với Cờ Đỏ (Red Flags)',
    category: 'Red flags',
    badge: 'RED FLAGS • TƯ DUY LÂM SÀNG',
    badgeClass: 'badge-warning',
    icon: 'fa-lightbulb',
    summary:
      'Khung tư duy ứng dụng Cờ đỏ tại giường bệnh: Điểm rẽ quyết định, tích hợp tổ hợp triệu chứng và tránh bẫy chụp chiếu tràn lan.',
    details: {
      firstLine: '3 nguyên tắc cốt lõi khi phát hiện Cờ đỏ:',
      dosing: [
        '**1. Điểm rẽ quyết định (Decision Point):** Chỉ cần **1 cờ đỏ** đã làm thay đổi xác suất tiền nghiệm (pre-test probability) → chuyển ngay từ điều trị triệu chứng sang tầm soát tổn thương thực thể khẩn cấp.',
        '**2. Giá trị tích hợp tổ hợp triệu chứng:** Một số dấu đơn độc (như tiền sử ung thư) có giá trị dự báo rất cao; nhưng với gãy đốt sống/nhiễm trùng cột sống cần phối hợp **tuổi + corticoid/cơ địa + triệu chứng toàn thân** để tối ưu độ nhạy và độ đặc hiệu.',
        '**3. Tránh bẫy "Chụp chiếu tràn lan":** Phát hiện cờ đỏ phải định hướng chính xác **bệnh lý mục tiêu** để chọn CLS mũi nhọn — tránh lạm dụng hình ảnh học không định hướng làm mất "thời gian vàng".'
      ],
      secondary: [
        '**Ví dụ chọn CLS mũi nhọn:** **MRI thắt lưng khẩn** cho Hội chứng chùm đuôi ngựa • **CT mạch máu cản quang (CTA)** cho Bóc tách ĐMC • **Siêu âm Doppler** cho Huyết khối tĩnh mạch.'
      ]
    },
    tags: ['Red flags', 'Biện luận lâm sàng', 'Decision point', 'Tư duy lâm sàng', 'CLS mũi nhọn'],
    synonyms: [
      'red flag',
      'co do',
      'nguyen tac',
      'bien luan lam sang',
      'decision point',
      'diem re quyet dinh',
      'chup chieu tran lan'
    ]
  }
];

/**
 * CliniPortal 2.0 — Clinical Cheatsheets Engine (Bedside Command Center)
 * Path: src/components/clinical-cheatsheets-engine.ts
 *
 * Features:
 * 1. Inline Mini-Calculators (16 types: BMI/IBW/ABW, CrCl, eGFR, Unit Converter,
 *    Fluid 4-2-1/Parkland, Vasopressor BTĐ, PALS Peds, Sepsis/Anaphylaxis Bolus,
 *    rTPA, Insulin IV, qSOFA, CURB-65, SIRS, CHA2DS2-VASc, GCS, NEWS2) + Copy EMR.
 * 2. Emergency UX: Accent-insensitive Vietnamese Fuzzy Search + Synonyms + Highlight,
 *    Compact vs Expanded mode, Focus Mode (1-card fullscreen), Emergency Timer + Log.
 * 3. Dynamic Tab Counters, Pinning (localStorage), Keyboard shortcut Alt+Q & Esc.
 */

import {
  CLINICAL_CHEATSHEETS_DATA,
  ClinicalCheatsheetItem
} from '../data/clinical-cheatsheets-data';

// ────────────────────────────────────────────────────────────
// 1. VIETNAMESE FUZZY SEARCH & TEXT HELPERS
// ────────────────────────────────────────────────────────────
export function normalizeVi(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9+/.%\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function applyInlineBold(html: string): string {
  return html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function stripInlineBold(text: string): string {
  return (text || '').replace(/\*\*/g, '');
}

function highlightMatch(text: string, rawQuery: string): string {
  const safe = escapeHtml(text);
  const q = rawQuery.trim();
  if (!q || q.length < 2) return applyInlineBold(safe);

  const normText = normalizeVi(text);
  const normQ = normalizeVi(q);
  if (!normQ) return applyInlineBold(safe);

  // Try direct case-insensitive regex highlight first
  try {
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escapedQ})`, 'gi');
    if (re.test(safe)) {
      return applyInlineBold(safe.replace(re, '<mark class="cs-hl">$1</mark>'));
    }
  } catch {
    // fallback below
  }

  // Fallback: highlight token matches if accent-stripped matched
  if (normText.includes(normQ)) {
    const tokens = q.split(/\s+/).filter(t => t.length >= 2);
    let out = safe;
    tokens.forEach(tok => {
      try {
        const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        out = out.replace(new RegExp(`(${esc})`, 'gi'), '<mark class="cs-hl">$1</mark>');
      } catch {
        // ignore
      }
    });
    return applyInlineBold(out);
  }
  return applyInlineBold(safe);
}

function copyToClipboard(text: string, btn?: HTMLElement | null, doneLabel = 'Đã chép'): void {
  const finish = () => {
    if (!btn) return;
    const orig = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = `<i class="fa-solid fa-check"></i> <span>${doneLabel}</span>`;
    setTimeout(() => {
      btn.classList.remove('copied');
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

function fallbackCopy(text: string): void {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // ignore
  }
  document.body.removeChild(ta);
}

// ────────────────────────────────────────────────────────────
// 2. EMERGENCY TIMER STATE (PERSISTS WHILE MODAL IS OPEN)
// ────────────────────────────────────────────────────────────
interface TimerState {
  remaining: number;
  duration: number;
  running: boolean;
  label: string;
  intervalId: number | null;
  logs: string[];
}

const timerStates = new Map<string, TimerState>();

function formatMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function nowTimeStr(): string {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}

function renderTimerHtml(item: ClinicalCheatsheetItem): string {
  if (!item.timerPresets || item.timerPresets.length === 0) return '';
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

  const presetsHtml = item.timerPresets
    .map(
      (p, idx) =>
        `<button type="button" class="cs-timer-preset ${st!.duration === p.seconds ? 'active' : ''}" data-timer-id="${item.id}" data-preset-idx="${idx}">${p.label}</button>`
    )
    .join('');

  const logsHtml = st.logs.length
    ? `<div class="cs-timer-logs">${st.logs.map(l => `<div class="cs-timer-log-line">${escapeHtml(l)}</div>`).join('')}</div>`
    : '';

  return `
    <div class="cs-timer-box ${st.running ? 'running' : ''} ${st.remaining === 0 ? 'expired' : ''}" data-timer-box="${item.id}">
      <div class="cs-timer-top">
        <span class="cs-timer-title"><i class="fa-solid fa-stopwatch"></i> Đồng hồ Cấp cứu</span>
        <div class="cs-timer-presets">${presetsHtml}</div>
      </div>
      <div class="cs-timer-main">
        <span class="cs-timer-display" data-timer-display="${item.id}">${formatMMSS(st.remaining)}</span>
        <div class="cs-timer-actions">
          <button type="button" class="cs-tbtn cs-tbtn-start" data-timer-action="toggle" data-timer-id="${item.id}">
            <i class="fa-solid ${st.running ? 'fa-pause' : 'fa-play'}"></i> ${st.running ? 'Tạm dừng' : 'Bắt đầu'}
          </button>
          <button type="button" class="cs-tbtn" data-timer-action="reset" data-timer-id="${item.id}" title="Đặt lại">
            <i class="fa-solid fa-rotate-left"></i>
          </button>
          <button type="button" class="cs-tbtn" data-timer-action="log" data-timer-id="${item.id}" title="Ghi mốc thời gian vào nhật ký">
            <i class="fa-solid fa-bookmark"></i> + Mốc
          </button>
          ${
            st.logs.length
              ? `<button type="button" class="cs-tbtn" data-timer-action="copy-log" data-timer-id="${item.id}" title="Chép nhật ký"><i class="fa-regular fa-copy"></i></button>`
              : ''
          }
        </div>
      </div>
      ${logsHtml}
    </div>
  `;
}

// ────────────────────────────────────────────────────────────
// 3. INLINE MINI-CALCULATOR TEMPLATES & LIVE COMPUTATION
// ────────────────────────────────────────────────────────────
function renderMiniCalcHtml(item: ClinicalCheatsheetItem): string {
  const id = item.id;
  switch (item.calcType) {
    case 'bmi':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="bmi">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Cân nặng (kg)</span><input type="number" step="0.5" min="1" max="300" data-k="w" value="62" /></label>
            <label class="cs-field"><span>Chiều cao (cm)</span><input type="number" step="1" min="50" max="230" data-k="h" value="165" /></label>
            <label class="cs-field"><span>Giới tính</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">Nữ</option></select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'crcl':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="crcl">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Tuổi</span><input type="number" min="18" max="120" data-k="age" value="65" /></label>
            <label class="cs-field"><span>Giới</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">Nữ</option></select>
            </label>
            <label class="cs-field"><span>Cân nặng (kg)</span><input type="number" step="0.5" min="20" max="250" data-k="w" value="60" /></label>
            <label class="cs-field"><span>Creatinine</span>
              <div class="cs-input-unit">
                <input type="number" step="0.1" min="0.1" data-k="scr" value="110" />
                <select data-k="unit"><option value="umol">µmol/L</option><option value="mg">mg/dL</option></select>
              </div>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'egfr':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="egfr">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Tuổi</span><input type="number" min="18" max="120" data-k="age" value="65" /></label>
            <label class="cs-field"><span>Giới</span>
              <select data-k="sex"><option value="m">Nam</option><option value="f">Nữ</option></select>
            </label>
            <label class="cs-field cs-field-wide"><span>Creatinine huyết thanh</span>
              <div class="cs-input-unit">
                <input type="number" step="0.1" min="0.1" data-k="scr" value="110" />
                <select data-k="unit"><option value="umol">µmol/L</option><option value="mg">mg/dL</option></select>
              </div>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'unit':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="unit">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Phép quy đổi / Hiệu chỉnh</span>
              <select data-k="mode">
                <option value="scr">Creatinine (µmol/L ↔ mg/dL)</option>
                <option value="glu">Glucose (mmol/L ↔ mg/dL)</option>
                <option value="bili">Bilirubin (µmol/L ↔ mg/dL)</option>
                <option value="ca">Calci hiệu chỉnh theo Albumin</option>
                <option value="na">Natri hiệu chỉnh theo Glucose</option>
              </select>
            </label>
            <label class="cs-field" data-u-wrap="v1"><span data-u-lbl="v1">Giá trị (µmol/L)</span><input type="number" step="0.1" data-k="v1" value="110" /></label>
            <label class="cs-field" data-u-wrap="v2" style="display:none;"><span data-u-lbl="v2">Albumin (g/L)</span><input type="number" step="0.5" data-k="v2" value="30" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'fluid':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="fluid">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Cân nặng (kg)</span><input type="number" step="0.5" min="1" max="200" data-k="w" value="60" /></label>
            <label class="cs-field"><span>%TBSA bỏng (tùy chọn)</span><input type="number" step="1" min="0" max="100" data-k="tbsa" value="0" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'vasopressor': {
      const cfg = item.calcConfig || {};
      const presets = (cfg.presets || []) as { label: string; mg: number; vol: number }[];
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="vasopressor">
          ${
            presets.length
              ? `<div class="cs-preset-row">${presets
                  .map(
                    (p, i) =>
                      `<button type="button" class="cs-preset-chip ${i === 0 ? 'active' : ''}" data-vp-mg="${p.mg}" data-vp-vol="${p.vol}">${p.label}</button>`
                  )
                  .join('')}</div>`
              : ''
          }
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Cân nặng (kg)</span><input type="number" step="1" min="3" max="200" data-k="w" value="60" /></label>
            <label class="cs-field"><span>Lượng thuốc (mg)</span><input type="number" step="0.5" min="0.5" data-k="mg" value="${cfg.defaultMg || 4}" /></label>
            <label class="cs-field"><span>Thể tích pha (mL)</span><input type="number" step="1" min="10" data-k="vol" value="${cfg.defaultVol || 50}" /></label>
            <label class="cs-field"><span>Liều đích (mcg/kg/p)</span><input type="number" step="0.05" min="0.01" data-k="dose" value="${cfg.defaultDose || 0.1}" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;
    }

    case 'peds':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="peds">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Cân nặng của trẻ (kg)</span><input type="number" step="0.5" min="2" max="70" data-k="w" value="15" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'weight-bolus':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="weight-bolus" data-wb-mode="${item.calcConfig?.mode || 'sepsis'}">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Cân nặng bệnh nhân (kg)</span><input type="number" step="1" min="3" max="200" data-k="w" value="60" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'rtpa':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="rtpa">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Cân nặng bệnh nhân (kg)</span><input type="number" step="1" min="30" max="200" data-k="w" value="65" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'insulin':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="insulin">
          <div class="cs-calc-grid">
            <label class="cs-field cs-field-wide"><span>Cân nặng bệnh nhân (kg) — Pha chuẩn 1 UI/mL</span><input type="number" step="1" min="10" max="200" data-k="w" value="60" /></label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'qsofa':
      return renderCheckboxCalc(id, 'qsofa', [
        { k: 'rr', pts: 1, label: 'Nhịp thở ≥ 22 lần/phút (+1)' },
        { k: 'gcs', pts: 1, label: 'Thay đổi tri giác / GCS < 15 (+1)' },
        { k: 'sbp', pts: 1, label: 'Huyết áp tâm thu ≤ 100 mmHg (+1)' }
      ]);

    case 'curb65':
      return renderCheckboxCalc(id, 'curb65', [
        { k: 'c', pts: 1, label: 'C — Lú lẫn mới xuất hiện (+1)' },
        { k: 'u', pts: 1, label: 'U — Urea > 7 mmol/L (BUN > 19 mg/dL) (+1)' },
        { k: 'r', pts: 1, label: 'R — Nhịp thở ≥ 30 lần/phút (+1)' },
        { k: 'b', pts: 1, label: 'B — HATT < 90 hoặc HATTr ≤ 60 mmHg (+1)' },
        { k: '65', pts: 1, label: '65 — Tuổi ≥ 65 (+1)' }
      ]);

    case 'sirs':
      return renderCheckboxCalc(id, 'sirs', [
        { k: 't', pts: 1, label: 'Thân nhiệt > 38.0°C hoặc < 36.0°C (+1)' },
        { k: 'hr', pts: 1, label: 'Nhịp tim > 90 lần/phút (+1)' },
        { k: 'rr', pts: 1, label: 'Nhịp thở > 20 lần/p hoặc PaCO₂ < 32 mmHg (+1)' },
        { k: 'wbc', pts: 1, label: 'WBC > 12 hoặc < 4 G/L hoặc > 10% bands (+1)' }
      ]);

    case 'cha2ds2':
      return renderCheckboxCalc(id, 'cha2ds2', [
        { k: 'c', pts: 1, label: 'C — Suy tim sung huyết (+1)' },
        { k: 'h', pts: 1, label: 'H — Tăng huyết áp (+1)' },
        { k: 'a75', pts: 2, label: 'A₂ — Tuổi ≥ 75 (+2)' },
        { k: 'd', pts: 1, label: 'D — Đái tháo đường (+1)' },
        { k: 's', pts: 2, label: 'S₂ — Tiền sử Đột quỵ / TIA / Thuyên tắc (+2)' },
        { k: 'v', pts: 1, label: 'V — Bệnh mạch máu (NMCT cũ, PAD, ĐMC) (+1)' },
        { k: 'a65', pts: 1, label: 'A — Tuổi 65 – 74 (+1)' },
        { k: 'sc', pts: 1, label: 'Sc — Giới Nữ (+1)' }
      ]);

    case 'gcs':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="gcs">
          <div class="cs-calc-grid cs-calc-grid-1">
            <label class="cs-field"><span>Mắt (E: 1–4)</span>
              <select data-k="e">
                <option value="4" selected>4 — Mở mắt tự nhiên</option>
                <option value="3">3 — Mở mắt khi gọi</option>
                <option value="2">2 — Mở mắt khi kích thích đau</option>
                <option value="1">1 — Không mở mắt</option>
              </select>
            </label>
            <label class="cs-field"><span>Lời nói (V: 1–5)</span>
              <select data-k="v">
                <option value="5" selected>5 — Trả lời đúng, định hướng tốt</option>
                <option value="4">4 — Nói lẫn lộn, mất định hướng</option>
                <option value="3">3 — Dùng từ không phù hợp</option>
                <option value="2">2 — Phát âm vô nghĩa / rên rỉ</option>
                <option value="1">1 — Không đáp ứng lời nói</option>
              </select>
            </label>
            <label class="cs-field"><span>Vận động (M: 1–6)</span>
              <select data-k="m">
                <option value="6" selected>6 — Làm theo y lệnh chính xác</option>
                <option value="5">5 — Gạt đúng vị trí kích thích đau</option>
                <option value="4">4 — Co chi rút lại khi đau</option>
                <option value="3">3 — Gấp cứng mất vỏ</option>
                <option value="2">2 — Duỗi cứng mất não</option>
                <option value="1">1 — Không đáp ứng vận động</option>
              </select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'news2':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="news2">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>Nhịp thở (/p)</span>
              <select data-k="rr">
                <option value="0" selected>12–20 (0đ)</option>
                <option value="1">9–11 (+1)</option>
                <option value="2">21–24 (+2)</option>
                <option value="3">≤ 8 hoặc ≥ 25 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>SpO2 (%)</span>
              <select data-k="spo2">
                <option value="0" selected>≥ 96% (0đ)</option>
                <option value="1">94–95% (+1)</option>
                <option value="2">92–93% (+2)</option>
                <option value="3">≤ 91% (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>Thở Oxy</span>
              <select data-k="o2">
                <option value="0" selected>Khí trời (0đ)</option>
                <option value="2">Có Oxy hỗ trợ (+2)</option>
              </select>
            </label>
            <label class="cs-field"><span>HATT (mmHg)</span>
              <select data-k="sbp">
                <option value="0" selected>111–219 (0đ)</option>
                <option value="1">101–110 (+1)</option>
                <option value="2">91–100 (+2)</option>
                <option value="3">≤ 90 hoặc ≥ 220 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>Mạch (/p)</span>
              <select data-k="hr">
                <option value="0" selected>51–90 (0đ)</option>
                <option value="1">41–50 / 91–110 (+1)</option>
                <option value="2">111–130 (+2)</option>
                <option value="3">≤ 40 hoặc ≥ 131 (+3)</option>
              </select>
            </label>
            <label class="cs-field"><span>Tri giác (ACVPU)</span>
              <select data-k="avpu">
                <option value="0" selected>Tỉnh táo A (0đ)</option>
                <option value="3">Lẫn / V / P / U (+3)</option>
              </select>
            </label>
            <label class="cs-field cs-field-wide"><span>Thân nhiệt (°C)</span>
              <select data-k="temp">
                <option value="0" selected>36.1–38.0 (0đ)</option>
                <option value="1">35.1–36.0 / 38.1–39.0 (+1)</option>
                <option value="2">≥ 39.1 (+2)</option>
                <option value="3">≤ 35.0 (+3)</option>
              </select>
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    case 'crp-pct':
      return `
        <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="crp-pct">
          <div class="cs-calc-grid">
            <label class="cs-field"><span>CRP huyết thanh</span>
              <div class="cs-input-unit">
                <input type="number" step="1" min="0" data-k="crp" value="85" />
                <select data-k="crpUnit"><option value="mgl">mg/L</option><option value="mgdl">mg/dL</option></select>
              </div>
            </label>
            <label class="cs-field"><span>PCT (ng/mL)</span>
              <input type="number" step="0.1" min="0" data-k="pct" value="1.8" />
            </label>
            <label class="cs-field cs-field-wide"><span>Thời điểm từ lúc khởi phát triệu chứng (giờ)</span>
              <input type="number" step="1" min="0" max="240" data-k="hrs" value="12" />
            </label>
          </div>
          <div class="cs-calc-result" data-calc-out="${id}"></div>
        </div>
      `;

    default:
      return '';
  }
}

function renderCheckboxCalc(
  id: string,
  type: string,
  options: { k: string; pts: number; label: string }[]
): string {
  return `
    <div class="cs-calc-box" data-calc-id="${id}" data-calc-type="${type}">
      <div class="cs-check-list">
        ${options
          .map(
            o => `
          <label class="cs-check-item">
            <input type="checkbox" data-k="${o.k}" data-pts="${o.pts}" />
            <span>${o.label}</span>
          </label>
        `
          )
          .join('')}
      </div>
      <div class="cs-calc-result" data-calc-out="${id}"></div>
    </div>
  `;
}

function computeMiniCalc(box: HTMLElement): void {
  const type = box.getAttribute('data-calc-type');
  const id = box.getAttribute('data-calc-id') || '';
  const out = box.querySelector(`[data-calc-out="${id}"]`) as HTMLElement | null;
  if (!out || !type) return;

  const num = (k: string): number => {
    const el = box.querySelector(`[data-k="${k}"]`) as HTMLInputElement | HTMLSelectElement | null;
    return el ? parseFloat(el.value) || 0 : 0;
  };
  const val = (k: string): string => {
    const el = box.querySelector(`[data-k="${k}"]`) as HTMLInputElement | HTMLSelectElement | null;
    return el ? el.value : '';
  };

  let mainText = '';
  let subText = '';
  let tone: 'ok' | 'warn' | 'danger' | 'info' = 'info';
  let emrText = '';

  if (type === 'bmi') {
    const w = num('w');
    const hCm = num('h');
    const sex = val('sex');
    if (w > 0 && hCm > 0) {
      const hM = hCm / 100;
      const bmi = w / (hM * hM);
      const ibw = (sex === 'm' ? 50 : 45.5) + 0.91 * (hCm - 152.4);
      const abw = ibw + 0.4 * (w - ibw);
      let cls = 'Bình thường (WPRO)';
      tone = 'ok';
      if (bmi < 18.5) {
        cls = 'Gầy / Thiếu năng lượng trường diễn';
        tone = 'warn';
      } else if (bmi < 23) {
        cls = 'Bình thường (Chuẩn Châu Á WPRO)';
        tone = 'ok';
      } else if (bmi < 25) {
        cls = 'Tiền béo phì (Thừa cân)';
        tone = 'warn';
      } else if (bmi < 30) {
        cls = 'Béo phì độ I';
        tone = 'danger';
      } else {
        cls = 'Béo phì độ II (Nặng)';
        tone = 'danger';
      }
      mainText = `BMI: ${bmi.toFixed(1)} kg/m² — ${cls}`;
      subText = `IBW: ${ibw.toFixed(1)} kg | ABW (nếu béo phì): ${abw.toFixed(1)} kg`;
      emrText = `BMI: ${bmi.toFixed(1)} kg/m² (${cls}); IBW: ${ibw.toFixed(1)} kg; ABW: ${abw.toFixed(1)} kg.`;
    }
  } else if (type === 'crcl') {
    const age = num('age');
    const w = num('w');
    const sex = val('sex');
    const scrRaw = num('scr');
    const unit = val('unit');
    const scrMg = unit === 'umol' ? scrRaw / 88.4 : scrRaw;
    if (age > 0 && w > 0 && scrMg > 0) {
      let crcl = ((140 - age) * w) / (72 * scrMg);
      if (sex === 'f') crcl *= 0.85;
      let stage = 'Bình thường (> 80 mL/p)';
      tone = 'ok';
      if (crcl < 10) {
        stage = 'Suy thận giai đoạn cuối (< 10) — Chỉnh liều lọc máu';
        tone = 'danger';
      } else if (crcl < 30) {
        stage = 'Suy thận nặng (10–30) — Bắt buộc giảm liều mạnh';
        tone = 'danger';
      } else if (crcl < 50) {
        stage = 'Suy thận trung bình (30–50) — Cần hiệu chỉnh liều';
        tone = 'warn';
      } else if (crcl < 80) {
        stage = 'Giảm nhẹ (50–80) — Kiểm tra thuốc thải qua thận';
        tone = 'info';
      }
      mainText = `CrCl: ${crcl.toFixed(1)} mL/phút`;
      subText = `${stage} (SCr = ${scrMg.toFixed(2)} mg/dL)`;
      emrText = `CrCl (Cockcroft-Gault): ${crcl.toFixed(1)} mL/phút — ${stage}.`;
    }
  } else if (type === 'egfr') {
    const age = num('age');
    const sex = val('sex');
    const scrRaw = num('scr');
    const unit = val('unit');
    const scrMg = unit === 'umol' ? scrRaw / 88.4 : scrRaw;
    if (age > 0 && scrMg > 0) {
      const kappa = sex === 'f' ? 0.7 : 0.9;
      const alpha = sex === 'f' ? -0.241 : -0.302;
      const ratio = scrMg / kappa;
      let egfr =
        142 *
        Math.pow(Math.min(ratio, 1), alpha) *
        Math.pow(Math.max(ratio, 1), -1.2) *
        Math.pow(0.9938, age);
      if (sex === 'f') egfr *= 1.012;
      let stage = 'G1 (≥ 90)';
      tone = 'ok';
      if (egfr < 15) {
        stage = 'G5 (< 15) — Suy thận giai đoạn cuối';
        tone = 'danger';
      } else if (egfr < 30) {
        stage = 'G4 (15–29) — Giảm nặng';
        tone = 'danger';
      } else if (egfr < 45) {
        stage = 'G3b (30–44) — Thận trọng Metformin/NSAIDs';
        tone = 'warn';
      } else if (egfr < 60) {
        stage = 'G3a (45–59) — Giảm nhẹ đến TB';
        tone = 'warn';
      } else if (egfr < 90) {
        stage = 'G2 (60–89) — Giảm nhẹ';
        tone = 'info';
      }
      mainText = `eGFR: ${egfr.toFixed(1)} mL/phút/1.73m²`;
      subText = `KDIGO ${stage} (SCr = ${scrMg.toFixed(2)} mg/dL)`;
      emrText = `eGFR (CKD-EPI 2021): ${egfr.toFixed(1)} mL/phút/1.73m² — KDIGO ${stage}.`;
    }
  } else if (type === 'unit') {
    const mode = val('mode');
    const v1 = num('v1');
    const v2 = num('v2');
    const w2 = box.querySelector('[data-u-wrap="v2"]') as HTMLElement | null;
    const l1 = box.querySelector('[data-u-lbl="v1"]') as HTMLElement | null;
    const l2 = box.querySelector('[data-u-lbl="v2"]') as HTMLElement | null;
    if (mode === 'scr') {
      if (w2) w2.style.display = 'none';
      if (l1) l1.textContent = 'Creatinine (µmol/L)';
      mainText = `${v1} µmol/L = ${(v1 / 88.4).toFixed(2)} mg/dL`;
      subText = `Ngược lại: ${v1} mg/dL = ${(v1 * 88.4).toFixed(1)} µmol/L`;
      emrText = `Creatinine: ${v1} µmol/L (${(v1 / 88.4).toFixed(2)} mg/dL).`;
    } else if (mode === 'glu') {
      if (w2) w2.style.display = 'none';
      if (l1) l1.textContent = 'Glucose (mmol/L)';
      mainText = `${v1} mmol/L = ${(v1 * 18.02).toFixed(0)} mg/dL`;
      subText = `Ngược lại: ${v1} mg/dL = ${(v1 / 18.02).toFixed(2)} mmol/L`;
      emrText = `Glucose: ${v1} mmol/L (${(v1 * 18.02).toFixed(0)} mg/dL).`;
    } else if (mode === 'bili') {
      if (w2) w2.style.display = 'none';
      if (l1) l1.textContent = 'Bilirubin (µmol/L)';
      mainText = `${v1} µmol/L = ${(v1 / 17.1).toFixed(2)} mg/dL`;
      subText = `Ngược lại: ${v1} mg/dL = ${(v1 * 17.1).toFixed(1)} µmol/L`;
      emrText = `Bilirubin: ${v1} µmol/L (${(v1 / 17.1).toFixed(2)} mg/dL).`;
    } else if (mode === 'ca') {
      if (w2) w2.style.display = '';
      if (l1) l1.textContent = 'Calci đo (mmol/L)';
      if (l2) l2.textContent = 'Albumin (g/L)';
      const caAdj = v1 + 0.02 * (40 - v2);
      tone = caAdj < 2.1 || caAdj > 2.6 ? 'warn' : 'ok';
      mainText = `Calci hiệu chỉnh: ${caAdj.toFixed(2)} mmol/L`;
      subText = `Bình thường: 2.10 – 2.60 mmol/L (Albumin chuẩn 40 g/L)`;
      emrText = `Calci hiệu chỉnh theo Albumin (${v2} g/L): ${caAdj.toFixed(2)} mmol/L.`;
    } else if (mode === 'na') {
      if (w2) w2.style.display = '';
      if (l1) l1.textContent = 'Natri đo (mmol/L)';
      if (l2) l2.textContent = 'Glucose (mmol/L)';
      const naAdj = v1 + 0.288 * Math.max(0, v2 - 5.5);
      tone = naAdj < 135 || naAdj > 145 ? 'warn' : 'ok';
      mainText = `Natri hiệu chỉnh: ${naAdj.toFixed(1)} mmol/L`;
      subText = `Bình thường: 135 – 145 mmol/L (khi tăng đường huyết)`;
      emrText = `Natri hiệu chỉnh theo Glucose (${v2} mmol/L): ${naAdj.toFixed(1)} mmol/L.`;
    }
  } else if (type === 'fluid') {
    const w = num('w');
    const tbsa = num('tbsa');
    if (w > 0) {
      let rate = 0;
      if (w <= 10) rate = w * 4;
      else if (w <= 20) rate = 40 + (w - 10) * 2;
      else rate = 60 + (w - 20) * 1;
      const day = rate * 24;
      mainText = `Duy trì (4-2-1): ${rate.toFixed(0)} mL/giờ (${day.toFixed(0)} mL/24h)`;
      if (tbsa > 0) {
        const parkTotal = 4 * w * tbsa;
        const first8h = parkTotal / 2;
        tone = 'warn';
        subText = `Parkland (${tbsa}% TBSA): Tổng ${parkTotal.toFixed(0)} mL/24h → 8h đầu: ${(first8h / 8).toFixed(0)} mL/h (${first8h.toFixed(0)} mL) | 16h sau: ${(first8h / 16).toFixed(0)} mL/h.`;
        emrText = `Dịch duy trì 4-2-1: ${rate.toFixed(0)} mL/h. Parkland (${tbsa}%): ${parkTotal.toFixed(0)} mL/24h (8h đầu ${(first8h / 8).toFixed(0)} mL/h).`;
      } else {
        tone = 'info';
        subText = `Nhập %TBSA > 0 để tính thêm bù dịch bỏng theo Parkland (4 mL × kg × %TBSA).`;
        emrText = `Dịch duy trì Holliday-Segar (${w} kg): ${rate.toFixed(0)} mL/giờ (${day.toFixed(0)} mL/24h).`;
      }
    }
  } else if (type === 'vasopressor') {
    const w = num('w');
    const mg = num('mg');
    const vol = num('vol');
    const dose = num('dose');
    if (w > 0 && mg > 0 && vol > 0 && dose > 0) {
      const concMcgPerMl = (mg * 1000) / vol;
      const mlPerHr = (dose * w * 60) / concMcgPerMl;
      tone = 'danger';
      mainText = `Tốc độ BTĐ: ${mlPerHr.toFixed(2)} mL/giờ`;
      subText = `Nồng độ pha: ${concMcgPerMl.toFixed(0)} mcg/mL (${mg} mg / ${vol} mL) | Liều: ${dose} mcg/kg/phút (${w} kg)`;
      emrText = `Pha BTĐ ${mg} mg/${vol} mL (${concMcgPerMl.toFixed(0)} mcg/mL) — Liều ${dose} mcg/kg/phút (${w} kg) → Tốc độ: ${mlPerHr.toFixed(2)} mL/giờ.`;
    }
  } else if (type === 'peds') {
    const w = num('w');
    if (w > 0) {
      const adrIm = Math.min(0.5, w * 0.01);
      const adrIv = Math.min(10, w * 0.1);
      const diaz = Math.min(10, w * 0.25);
      const paraMin = w * 10;
      const paraMax = w * 15;
      const bolus = w * 20;
      const j1 = Math.round(w * 2);
      const j2 = Math.round(w * 4);
      tone = 'danger';
      mainText = `Trẻ ${w} kg — Adrenaline IM (1:1000): ${adrIm.toFixed(2)} mL`;
      subText = `Adrenaline IV (1:10.000): ${adrIv.toFixed(1)} mL | Diazepam IV: ${diaz.toFixed(1)} mg | Paracetamol: ${paraMin.toFixed(0)}–${paraMax.toFixed(0)} mg | Bolus dịch 20 mL/kg: ${bolus.toFixed(0)} mL | Sốc điện: ${j1}J → ${j2}J.`;
      emrText = `Liều cấp cứu Nhi (${w} kg): Adrenaline IM ${adrIm.toFixed(2)} mL; IV (1:10.000) ${adrIv.toFixed(1)} mL; Diazepam IV ${diaz.toFixed(1)} mg; Bolus dịch ${bolus.toFixed(0)} mL; Sốc điện ${j1}J/${j2}J.`;
    }
  } else if (type === 'weight-bolus') {
    const w = num('w');
    const mode = box.getAttribute('data-wb-mode') || 'sepsis';
    if (w > 0) {
      if (mode === 'anaphylaxis') {
        const adr = Math.min(0.5, Math.max(0.1, w * 0.01));
        const fluidMin = w * 10;
        const fluidMax = Math.min(2000, w * 20);
        const mp = Math.min(125, w * 1.5);
        tone = 'danger';
        mainText = `Adrenaline IM (1:1000): ${w >= 50 ? '0.5 mL (1/2 ống)' : adr.toFixed(2) + ' mL'}`;
        subText = `Xả dịch NaCl 0.9%: ${fluidMin.toFixed(0)}–${fluidMax.toFixed(0)} mL | Methylprednisolone IV: ${mp.toFixed(0)} mg.`;
        emrText = `Phản vệ (${w} kg): Adrenaline IM ${w >= 50 ? '0.5 mL' : adr.toFixed(2) + ' mL'}; NaCl 0.9% ${fluidMin.toFixed(0)}–${fluidMax.toFixed(0)} mL; Methylprednisolone ${mp.toFixed(0)} mg IV.`;
      } else {
        const total = w * 30;
        tone = 'danger';
        mainText = `Bù dịch Sepsis (30 mL/kg): ${total.toFixed(0)} mL`;
        subText = `Tương đương ~${(total / 500).toFixed(1)} chai 500 mL tinh thể cân bằng (RL / NaCl 0.9%) trong 3 giờ đầu.`;
        emrText = `Hồi sức dịch Sepsis (${w} kg × 30 mL/kg): ${total.toFixed(0)} mL dịch tinh thể.`;
      }
    }
  } else if (type === 'rtpa') {
    const w = num('w');
    if (w > 0) {
      const total = Math.min(90, w * 0.9);
      const bolus = total * 0.1;
      const inf = total * 0.9;
      tone = 'danger';
      mainText = `Alteplase tổng liều: ${total.toFixed(1)} mg (max 90 mg)`;
      subText = `Tiêm IV Bolus 10% (1 phút): ${bolus.toFixed(1)} mg | Truyền IV 90% (60 phút): ${inf.toFixed(1)} mg/giờ.`;
      emrText = `Alteplase rTPA (${w} kg): Tổng ${total.toFixed(1)} mg — Bolus ${bolus.toFixed(1)} mg IV (1 phút), truyền ${inf.toFixed(1)} mg trong 60 phút.`;
    }
  } else if (type === 'insulin') {
    const w = num('w');
    if (w > 0) {
      const rate = w * 0.1;
      const maint = w * 0.05;
      tone = 'warn';
      mainText = `Khởi đầu DKA (0.1 UI/kg/h): ${rate.toFixed(1)} UI/giờ (= ${rate.toFixed(1)} mL/h)`;
      subText = `Khi Glucose ≤ 11.1 mmol/L: giảm còn ${maint.toFixed(1)} UI/giờ + thêm Glucose 5% (Pha 50 UI/50 mL).`;
      emrText = `Insulin IV (pha 1 UI/mL, ${w} kg): ${rate.toFixed(1)} mL/giờ (0.1 UI/kg/h).`;
    }
  } else if (type === 'qsofa' || type === 'curb65' || type === 'sirs' || type === 'cha2ds2') {
    const checks = Array.from(box.querySelectorAll('input[type="checkbox"]')) as HTMLInputElement[];
    let score = 0;
    checks.forEach(ch => {
      if (ch.checked) score += parseInt(ch.getAttribute('data-pts') || '1', 10);
    });
    if (type === 'qsofa') {
      tone = score >= 2 ? 'danger' : 'ok';
      mainText = `qSOFA: ${score}/3 điểm — ${score >= 2 ? 'NGUY CƠ CAO (Tiên lượng xấu)' : 'Nguy cơ thấp'}`;
      subText =
        score >= 2
          ? 'Đánh giá ngay SOFA đầy đủ, định lượng Lactate, cấy máu và khởi động Hour-1 Bundle.'
          : 'Tiếp tục theo dõi sát sinh hiệu nếu còn nghi ngờ nhiễm trùng.';
      emrText = `qSOFA: ${score}/3 điểm (${score >= 2 ? 'Nguy cơ cao Sepsis' : 'Nguy cơ thấp'}).`;
    } else if (type === 'curb65') {
      if (score <= 1) {
        tone = 'ok';
        mainText = `CURB-65: ${score}/5 — Nguy cơ thấp (Tử vong ~1.5%)`;
        subText = 'Khuyến cáo: Điều trị ngoại trú.';
      } else if (score === 2) {
        tone = 'warn';
        mainText = `CURB-65: 2/5 — Nguy cơ trung bình (Tử vong ~9.2%)`;
        subText = 'Khuyến cáo: Nhập viện điều trị nội trú.';
      } else {
        tone = 'danger';
        mainText = `CURB-65: ${score}/5 — VIÊM PHỔI NẶNG (Tử vong 22–57%)`;
        subText = 'Khuyến cáo: Nhập viện khẩn, cân nhắc ICU nếu 4–5 điểm.';
      }
      emrText = `${mainText}. ${subText}`;
    } else if (type === 'sirs') {
      tone = score >= 2 ? 'warn' : 'ok';
      mainText = `SIRS: ${score}/4 tiêu chí — ${score >= 2 ? 'DƯƠNG TÍNH' : 'Âm tính'}`;
      subText =
        score >= 2
          ? 'Có đáp ứng viêm hệ thống — Tìm ổ nhiễm trùng / nguyên nhân viêm cấp (viêm tụy, chấn thương...).'
          : 'Chưa đủ tiêu chuẩn SIRS (cần ≥ 2/4 tiêu chí).';
      emrText = `SIRS: ${score}/4 tiêu chí (${score >= 2 ? 'Dương tính' : 'Âm tính'}).`;
    } else if (type === 'cha2ds2') {
      const isFemale = (box.querySelector('input[data-k="sc"]') as HTMLInputElement | null)?.checked;
      const thresholdHigh = isFemale ? 3 : 2;
      const thresholdMid = isFemale ? 2 : 1;
      if (score >= thresholdHigh) {
        tone = 'danger';
        mainText = `CHA₂DS₂-VASc: ${score}/9 — CHỈ ĐỊNH KHÁNG ĐÔNG (Class I)`;
        subText = 'Khuyến cáo dùng thuốc kháng đông đường uống (ưu tiên NOAC/DOAC).';
      } else if (score === thresholdMid) {
        tone = 'warn';
        mainText = `CHA₂DS₂-VASc: ${score}/9 — Cân nhắc kháng đông (Class IIa)`;
        subText = 'Cân bằng lợi ích phòng đột quỵ và nguy cơ xuất huyết (HAS-BLED).';
      } else {
        tone = 'ok';
        mainText = `CHA₂DS₂-VASc: ${score}/9 — Nguy cơ thấp`;
        subText = 'Không có chỉ định kháng đông thường quy.';
      }
      emrText = `${mainText}. ${subText}`;
    }
  } else if (type === 'gcs') {
    const e = num('e');
    const v = num('v');
    const m = num('m');
    const total = e + v + m;
    if (total <= 8) {
      tone = 'danger';
      mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) — HÔN MÊ NẶNG`;
      subText = 'Cảnh báo: GCS ≤ 8 → Chỉ định đặt nội khí quản bảo vệ đường thở!';
    } else if (total <= 12) {
      tone = 'warn';
      mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) — Mức độ Trung bình`;
      subText = 'Theo dõi sát diễn tiến tri giác và chỉ định chụp CT sọ não.';
    } else {
      tone = 'ok';
      mainText = `GCS: ${total}/15 (E${e}V${v}M${m}) — Mức độ Nhẹ / Tỉnh`;
      subText = 'Theo dõi lâm sàng thường quy.';
    }
    emrText = `GCS: ${total}/15 (E${e}V${v}M${m}).`;
  } else if (type === 'news2') {
    const vals = ['rr', 'spo2', 'o2', 'sbp', 'hr', 'avpu', 'temp'].map(num);
    const total = vals.reduce((a, b) => a + b, 0);
    const hasSingle3 = vals.some(v => v === 3);
    if (total >= 7) {
      tone = 'danger';
      mainText = `NEWS2: ${total} điểm — NGUY CƠ CAO (NGUY KỊCH)`;
      subText = 'Kích hoạt ngay Đội phản ứng nhanh (RRT/MET), chuyển ICU cấp cứu!';
    } else if (total >= 5) {
      tone = 'warn';
      mainText = `NEWS2: ${total} điểm — NGUY CƠ TRUNG BÌNH`;
      subText = 'Theo dõi mỗi 1 giờ, hội chẩn khẩn bác sĩ hồi sức / cấp cứu.';
    } else if (hasSingle3) {
      tone = 'warn';
      mainText = `NEWS2: ${total} điểm (Có 1 chỉ số = 3đ) — NGUY CƠ TRUNG BÌNH ĐƠN LẺ`;
      subText = 'Bác sĩ trực thăm khám tại giường ngay trong vòng 30 phút.';
    } else {
      tone = 'ok';
      mainText = `NEWS2: ${total} điểm — NGUY CƠ THẤP`;
      subText = 'Tiếp tục theo dõi sinh hiệu thường quy mỗi 4–6 giờ.';
    }
    emrText = `${mainText}. ${subText}`;
  } else if (type === 'crp-pct') {
    const crpRaw = num('crp');
    const crpUnit = val('crpUnit');
    const crpMgL = crpUnit === 'mgdl' ? crpRaw * 10 : crpRaw;
    const pct = num('pct');
    const hrs = num('hrs');

    const crpHigh = crpMgL > 50;
    const pctHigh = pct >= 0.5;

    if (crpHigh && pctHigh) {
      tone = 'danger';
      mainText = `CRP + PCT cùng tăng cao (CRP ${crpMgL.toFixed(0)} mg/L | PCT ${pct.toFixed(2)} ng/mL)`;
      subText =
        'Gợi ý rất mạnh nhiễm khuẩn hệ thống / LRTI vi khuẩn (AUC 0.91, PPV 97%). Theo dõi động học PCT mỗi 24–48h để đánh giá đáp ứng & xuống thang kháng sinh.';
    } else if (!crpHigh && pctHigh) {
      tone = 'danger';
      mainText = `PCT tăng sớm (${pct.toFixed(2)} ng/mL) trong khi CRP chưa vượt ngưỡng (${crpMgL.toFixed(0)} mg/L)`;
      subText =
        hrs < 12
          ? `Phù hợp cửa sổ cấp tính (${hrs}h): PCT tăng sau 2–4h trong khi CRP cần 6–8h (đỉnh 24–48h). Không loại trừ nhiễm khuẩn cấp, cân nhắc khởi trị KS theo lâm sàng.`
          : 'Gợi ý nhiễm khuẩn cấp / tái kích thích mới — đối chiếu lâm sàng, lactate & kiểm tra lại CRP sau 12–24h.';
    } else if (crpHigh && !pctHigh) {
      tone = 'warn';
      mainText = `Bất tương hợp: CRP cao (${crpMgL.toFixed(0)} mg/L) nhưng PCT thấp (${pct.toFixed(2)} ng/mL)`;
      subText =
        'Cảnh giác 2 khả năng: (1) Viêm không nhiễm trùng (viêm tụy, NMCT, SLE, chấn thương) HOẶC (2) Ổ áp xe khu trú kín / đã dùng KS trước đó → cần chẩn đoán hình ảnh tìm ổ nhiễm ẩn.';
    } else {
      tone = hrs < 6 ? 'warn' : 'ok';
      mainText = `CRP (${crpMgL.toFixed(0)} mg/L) & PCT (${pct.toFixed(2)} ng/mL) dưới ngưỡng nhiễm khuẩn`;
      subText =
        hrs < 6
          ? `Cảnh báo cửa sổ quá sớm (${hrs}h): PCT cần 2–4h, CRP cần 6–8h mới tăng. Xem thêm IG%/NLR trên công thức máu và KHÔNG trì hoãn KS nếu lâm sàng nghi sepsis.`
          : 'Ít nghĩ nhiễm khuẩn hệ thống (gợi ý virus / viêm nhẹ) — hoặc đạt tiêu chuẩn cân nhắc ngừng kháng sinh nếu bệnh nhân đã ổn định (PCT < 0.5 ng/mL).';
    }
    emrText = `Biomarker viêm (${hrs}h): CRP ${crpMgL.toFixed(0)} mg/L, PCT ${pct.toFixed(2)} ng/mL — ${mainText}.`;
  }

  out.className = `cs-calc-result cs-tone-${tone}`;
  out.innerHTML = `
    <div class="cs-calc-res-body">
      <div class="cs-calc-res-main">${escapeHtml(mainText)}</div>
      <div class="cs-calc-res-sub">${escapeHtml(subText)}</div>
    </div>
    ${
      emrText
        ? `<button type="button" class="cs-emr-copy-btn" data-emr-text="${escapeHtml(emrText)}" title="Chép kết quả chuẩn EMR">
            <i class="fa-regular fa-clipboard"></i> <span>Chép EMR</span>
          </button>`
        : ''
    }
  `;

  const emrBtn = out.querySelector('.cs-emr-copy-btn') as HTMLElement | null;
  if (emrBtn) {
    emrBtn.addEventListener('click', e => {
      e.stopPropagation();
      copyToClipboard(emrText, emrBtn, 'Đã chép EMR');
    });
  }
}

// ────────────────────────────────────────────────────────────
// 4. MAIN MODAL CONTROLLER
// ────────────────────────────────────────────────────────────
export function initClinicalCheatsheetsEngine(): void {
  if (typeof window !== 'undefined') {
    if ((window as any).__cliniCheatsheetsInitialized) return;
    (window as any).__cliniCheatsheetsInitialized = true;
  }

  const modalOverlay = document.getElementById('cheatsheetsModalOverlay');
  const grid = document.getElementById('cheatsheetsGridContainer');
  const closeBtn = document.getElementById('closeCheatsheetModalBtn');
  const searchInput = document.getElementById('cheatsheetSearchInput') as HTMLInputElement | null;
  const filterControls = document.getElementById('cheatsheetsFilterControls');
  const compactToggleBtn = document.getElementById('cheatsheetCompactToggle');

  let currentFilter = 'all';
  let currentQuery = '';
  let compactMode = true; // Emergency UX default: Compact to prevent wall-of-text
  let focusedCardId: string | null = null;
  const expandedCards = new Set<string>();
  const calcModeCards = new Set<string>();
  const diagramOpenCards = new Set<string>();
  let pinnedIds: string[] = [];

  try {
    pinnedIds = JSON.parse(localStorage.getItem('cliniportal_pinned_cheatsheets') || '[]');
  } catch {
    pinnedIds = [];
  }

  // Update tab counts dynamically
  function updateTabCounts(): void {
    if (!filterControls) return;
    const data = CLINICAL_CHEATSHEETS_DATA;
    const counts: Record<string, number> = {
      all: data.length,
      redflags: data.filter(i => i.category === 'Red flags').length,
      theory: data.filter(i => i.category === 'Lý thuyết nhanh').length,
      protocol: data.filter(i => i.category === 'Phác đồ nhanh').length,
      drugs: data.filter(i => i.category === 'Thuốc & Pha BTĐ').length,
      labs: data.filter(i => i.category === 'Xét nghiệm & Báo động').length,
      tool: data.filter(i => i.category === 'Công cụ').length,
      score: data.filter(i => i.category === 'Thang điểm').length,
      pinned: pinnedIds.length
    };
    filterControls.querySelectorAll('.cheatsheet-filter-btn').forEach(btn => {
      const f = btn.getAttribute('data-filter') || 'all';
      const badge = btn.querySelector('.cs-tab-count');
      if (badge && counts[f] !== undefined) {
        badge.textContent = String(counts[f]);
      }
    });
  }

  function openCheatsheetModal(): void {
    if (!modalOverlay) return;
    modalOverlay.style.display = 'flex';
    requestAnimationFrame(() => {
      modalOverlay.classList.add('active');
    });
    document.body.style.overflow = 'hidden';
    updateTabCounts();
    renderCheatsheets();
    if (searchInput) {
      setTimeout(() => searchInput.focus(), 120);
    }
  }

  function closeCheatsheetModal(): void {
    if (!modalOverlay) return;
    focusedCardId = null;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalOverlay.style.display = 'none';
    }, 220);
  }

  function matchesQuery(item: ClinicalCheatsheetItem, rawQuery: string): boolean {
    const q = normalizeVi(rawQuery);
    if (!q) return true;
    const tokens = q.split(' ').filter(Boolean);
    const haystack = normalizeVi(
      [
        item.title,
        item.category,
        item.badge,
        item.summary,
        ...item.tags,
        ...(item.synonyms || []),
        item.details.firstLine,
        ...item.details.dosing,
        ...(item.details.secondary || [])
      ].join(' ')
    );
    return tokens.every(tok => haystack.includes(tok));
  }

  function renderCheatsheets(): void {
    if (!grid) return;
    updateTabCounts();

    const data = CLINICAL_CHEATSHEETS_DATA;
    let items = [...data];

    if (focusedCardId) {
      items = items.filter(i => i.id === focusedCardId);
      grid.classList.add('cs-focus-grid');
    } else {
      grid.classList.remove('cs-focus-grid');

      if (currentFilter !== 'all') {
        items = items.filter(item => {
          if (currentFilter === 'pinned') return pinnedIds.includes(item.id);
          if (currentFilter === 'redflags') return item.category === 'Red flags';
          if (currentFilter === 'theory') return item.category === 'Lý thuyết nhanh';
          if (currentFilter === 'protocol') return item.category === 'Phác đồ nhanh';
          if (currentFilter === 'drugs') return item.category === 'Thuốc & Pha BTĐ';
          if (currentFilter === 'labs') return item.category === 'Xét nghiệm & Báo động';
          if (currentFilter === 'tool') return item.category === 'Công cụ';
          if (currentFilter === 'score') return item.category === 'Thang điểm';
          return true;
        });
      }

      if (currentQuery.trim() !== '') {
        items = items.filter(item => matchesQuery(item, currentQuery));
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
          <p>Không tìm thấy phác đồ / công thức phù hợp</p>
          <small>Thử gõ không dấu: "phan ve", "stemi", "norad", "tang kali", "crcl", "curb65", "pals", "gcs"...</small>
        </div>
      `;
      return;
    }

    const focusBanner = focusedCardId
      ? `<div class="cs-focus-bar">
          <button type="button" class="cs-focus-back-btn" id="csExitFocusBtn">
            <i class="fa-solid fa-arrow-left"></i> Quay lại danh sách (${data.length} thẻ)
          </button>
          <span class="cs-focus-hint">Chế độ Tập trung (Focus Mode) • Bấm <kbd>Esc</kbd> để quay lại</span>
        </div>`
      : '';

    grid.innerHTML =
      focusBanner +
      items
        .map(item => {
          const isPinned = pinnedIds.includes(item.id);
          const isFocus = focusedCardId === item.id;
          const isTheory = item.category === 'Lý thuyết nhanh';
          const isRedFlag = item.category === 'Red flags';
          const isExpanded = isFocus || !compactMode || expandedCards.has(item.id) || currentQuery.trim().length >= 2;
          const hasCalc = Boolean(item.calcType);
          const isCalcView = hasCalc && calcModeCards.has(item.id);
          const hasDiagram = Boolean(item.diagramSvg);
          const showDiagram = hasDiagram && (isFocus || diagramOpenCards.has(item.id));

          const visibleDosing = isExpanded
            ? item.details.dosing
            : item.details.dosing.slice(0, isTheory ? 5 : isRedFlag ? 3 : 2);
          const hiddenCount =
            (item.details.dosing.length - visibleDosing.length) +
            (!isExpanded && item.details.secondary ? item.details.secondary.length : 0);

          const dosingHtml = visibleDosing
            .map(d => `<li>${highlightMatch(d, currentQuery)}</li>`)
            .join('');

          const secondaryTitle = isTheory
            ? 'Mẹo nhớ &amp; Cạm bẫy dễ nhầm:'
            : isRedFlag
              ? 'Bệnh lý nguy hiểm cần loại trừ &amp; Định hướng:'
              : 'Lưu ý &amp; Hướng dẫn lâm sàng:';

          const secondaryHtml =
            isExpanded && item.details.secondary && item.details.secondary.length > 0
              ? `
                <div class="cheatsheet-secondary-box">
                  <span class="cheatsheet-secondary-title"><i class="fa-solid fa-circle-exclamation"></i> ${secondaryTitle}</span>
                  <ul class="cheatsheet-secondary-list">
                    ${item.details.secondary.map(s => `<li>${highlightMatch(s, currentQuery)}</li>`).join('')}
                  </ul>
                </div>
              `
              : '';

          const expandToggleHtml =
            !isFocus && (hiddenCount > 0 || (compactMode && expandedCards.has(item.id)))
              ? `<button type="button" class="cs-expand-btn" data-expand-id="${item.id}">
                  ${
                    isExpanded
                      ? '<i class="fa-solid fa-chevron-up"></i> Thu gọn'
                      : isTheory
                        ? `<i class="fa-solid fa-lightbulb"></i> Mẹo nhớ &amp; Cạm bẫy (+${hiddenCount})`
                        : isRedFlag
                          ? `<i class="fa-solid fa-flag"></i> Xem đủ cờ đỏ &amp; bệnh lý loại trừ (+${hiddenCount})`
                          : `<i class="fa-solid fa-chevron-down"></i> Xem đầy đủ (+${hiddenCount} mục)`
                  }
                </button>`
              : '';

          const diagramToggleHtml =
            hasDiagram && !isFocus
              ? `<button type="button" class="cs-diagram-toggle-btn ${showDiagram ? 'active' : ''}" data-diagram-id="${item.id}">
                  <i class="fa-solid fa-diagram-project"></i> ${showDiagram ? 'Ẩn sơ đồ' : 'Xem sơ đồ'}
                </button>`
              : '';

          const modeSwitchHtml = hasCalc
            ? `
              <div class="cs-mode-switch" role="tablist">
                <button type="button" class="cs-mode-tab ${!isCalcView ? 'active' : ''}" data-mode-id="${item.id}" data-mode="info">
                  <i class="fa-solid fa-book-medical"></i> Phác đồ
                </button>
                <button type="button" class="cs-mode-tab cs-mode-calc ${isCalcView ? 'active' : ''}" data-mode-id="${item.id}" data-mode="calc">
                  <i class="fa-solid fa-calculator"></i> Tính nhanh
                </button>
              </div>
            `
            : '';

          const tagsHtml = item.tags
            .slice(0, isFocus ? item.tags.length : 4)
            .map(t => `<span class="cheatsheet-tag">#${escapeHtml(t)}</span>`)
            .join('');

          const actionLinkHtml = item.actionUrl
            ? `
              <a href="${item.actionUrl}" class="cheatsheet-action-link" title="Mở trang công cụ chi tiết">
                <span>${escapeHtml(item.actionText || 'Mở chi tiết')}</span>
                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.65rem;"></i>
              </a>
            `
            : '';

          return `
            <div class="cheatsheet-card ${isFocus ? 'cs-card-focused' : ''} ${isCalcView ? 'cs-card-calc-active' : ''} ${isTheory ? 'cs-card-theory' : ''} ${isRedFlag ? 'cs-card-redflag' : ''}" data-id="${item.id}">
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
                    <button type="button" class="cs-icon-btn" data-focus-id="${item.id}" title="${isFocus ? 'Thu nhỏ về lưới' : 'Phóng to Focus Mode'}">
                      <i class="fa-solid ${isFocus ? 'fa-compress' : 'fa-expand'}"></i>
                    </button>
                    <button type="button" class="cheatsheet-pin-btn ${isPinned ? 'pinned' : ''}" data-pin-id="${item.id}" title="${isPinned ? 'Bỏ ghim' : 'Ghim lên đầu'}">
                      <i class="${isPinned ? 'fa-solid' : 'fa-regular'} fa-star"></i>
                    </button>
                  </div>
                </div>
                <h4 class="cs-card-title">${highlightMatch(item.title, currentQuery)}</h4>
              </div>

              <p class="cheatsheet-summary">${highlightMatch(item.summary, currentQuery)}</p>

              ${
                showDiagram
                  ? `
                    <div class="cs-diagram-card ${isFocus ? 'cs-diagram-focused' : ''}" data-focus-id="${item.id}" title="${isFocus ? 'Đang xem phóng to' : 'Bấm để phóng to sơ đồ'}">
                      <div class="cs-diagram-head">
                        <span><i class="fa-solid fa-diagram-project"></i> ${escapeHtml(item.diagramCaption || 'Sơ đồ trực quan')}</span>
                        ${!isFocus ? '<span class="cs-diagram-zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Phóng to</span>' : ''}
                      </div>
                      <div class="cs-diagram-viewport">${item.diagramSvg}</div>
                    </div>
                  `
                  : ''
              }

              ${renderTimerHtml(item)}
              ${modeSwitchHtml}

              ${
                isCalcView
                  ? renderMiniCalcHtml(item)
                  : `
                    <div class="cheatsheet-details-box">
                      <span class="cheatsheet-first-line">${highlightMatch(item.details.firstLine, currentQuery)}</span>
                      <ul class="cheatsheet-dosing-list">${dosingHtml}</ul>
                      ${secondaryHtml}
                      <div class="cs-card-inline-actions">
                        ${expandToggleHtml}
                        ${diagramToggleHtml}
                      </div>
                    </div>
                  `
              }

              <div class="cheatsheet-card-footer">
                <div class="cheatsheet-tags">${tagsHtml}</div>
                <div class="cheatsheet-card-actions">
                  ${actionLinkHtml}
                  <button type="button" class="cheatsheet-copy-btn" data-copy-id="${item.id}" title="Sao chép nội dung">
                    <i class="fa-regular fa-copy"></i>
                    <span>Chép</span>
                  </button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

    bindCardEvents();
  }

  function bindCardEvents(): void {
    if (!grid) return;

    // Exit Focus Mode
    const exitFocus = document.getElementById('csExitFocusBtn');
    if (exitFocus) {
      exitFocus.addEventListener('click', () => {
        focusedCardId = null;
        renderCheatsheets();
      });
    }

    // Focus toggle
    grid.querySelectorAll('[data-focus-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.getAttribute('data-focus-id');
        focusedCardId = focusedCardId === id ? null : id;
        renderCheatsheets();
      });
    });

    // Pin toggle
    grid.querySelectorAll('.cheatsheet-pin-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pinId = btn.getAttribute('data-pin-id');
        if (!pinId) return;
        if (pinnedIds.includes(pinId)) {
          pinnedIds = pinnedIds.filter(id => id !== pinId);
        } else {
          pinnedIds.push(pinId);
        }
        try {
          localStorage.setItem('cliniportal_pinned_cheatsheets', JSON.stringify(pinnedIds));
        } catch {
          // ignore
        }
        renderCheatsheets();
      });
    });

    // Expand / Collapse per card
    grid.querySelectorAll('[data-expand-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.getAttribute('data-expand-id');
        if (!id) return;
        if (expandedCards.has(id)) expandedCards.delete(id);
        else expandedCards.add(id);
        renderCheatsheets();
      });
    });

    // Diagram toggle per card (keeps Quick Theory cards uncluttered by default)
    grid.querySelectorAll('[data-diagram-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.getAttribute('data-diagram-id');
        if (!id) return;
        if (diagramOpenCards.has(id)) diagramOpenCards.delete(id);
        else diagramOpenCards.add(id);
        renderCheatsheets();
      });
    });

    // Mode switch (Phác đồ <-> Tính nhanh)
    grid.querySelectorAll('[data-mode-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.getAttribute('data-mode-id');
        const mode = btn.getAttribute('data-mode');
        if (!id) return;
        if (mode === 'calc') calcModeCards.add(id);
        else calcModeCards.delete(id);
        renderCheatsheets();
      });
    });

    // Mini-Calculator live bindings
    grid.querySelectorAll('.cs-calc-box').forEach(boxEl => {
      const box = boxEl as HTMLElement;
      computeMiniCalc(box);

      box.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', () => {
          // Mutual exclusion for CHA2DS2 age >=75 vs 65-74
          const k = input.getAttribute('data-k');
          if (k === 'a75' && (input as HTMLInputElement).checked) {
            const other = box.querySelector('input[data-k="a65"]') as HTMLInputElement | null;
            if (other) other.checked = false;
          } else if (k === 'a65' && (input as HTMLInputElement).checked) {
            const other = box.querySelector('input[data-k="a75"]') as HTMLInputElement | null;
            if (other) other.checked = false;
          }
          computeMiniCalc(box);
        });
        input.addEventListener('change', () => computeMiniCalc(box));
      });

      // Vasopressor preset chips
      box.querySelectorAll('.cs-preset-chip').forEach(chip => {
        chip.addEventListener('click', e => {
          e.stopPropagation();
          box.querySelectorAll('.cs-preset-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          const mgIn = box.querySelector('input[data-k="mg"]') as HTMLInputElement | null;
          const volIn = box.querySelector('input[data-k="vol"]') as HTMLInputElement | null;
          if (mgIn) mgIn.value = chip.getAttribute('data-vp-mg') || '4';
          if (volIn) volIn.value = chip.getAttribute('data-vp-vol') || '50';
          computeMiniCalc(box);
        });
      });
    });

    // Emergency Timer controls
    grid.querySelectorAll('.cs-timer-preset').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const tid = btn.getAttribute('data-timer-id') || '';
        const idx = parseInt(btn.getAttribute('data-preset-idx') || '0', 10);
        const item = CLINICAL_CHEATSHEETS_DATA.find(i => i.id === tid);
        const st = timerStates.get(tid);
        if (!item?.timerPresets || !st) return;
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

    grid.querySelectorAll('[data-timer-action]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const tid = btn.getAttribute('data-timer-id') || '';
        const action = btn.getAttribute('data-timer-action') || '';
        const st = timerStates.get(tid);
        if (!st) return;

        if (action === 'toggle') {
          if (st.running) {
            if (st.intervalId) clearInterval(st.intervalId);
            st.intervalId = null;
            st.running = false;
          } else {
            if (st.remaining <= 0) st.remaining = st.duration;
            st.running = true;
            st.logs.unshift(`${nowTimeStr()} — Bắt đầu đếm (${formatMMSS(st.duration)})`);
            st.intervalId = window.setInterval(() => {
              st.remaining = Math.max(0, st.remaining - 1);
              const disp = document.querySelector(`[data-timer-display="${tid}"]`);
              if (disp) disp.textContent = formatMMSS(st.remaining);
              if (st.remaining === 0) {
                if (st.intervalId) clearInterval(st.intervalId);
                st.intervalId = null;
                st.running = false;
                st.logs.unshift(`${nowTimeStr()} — HẾT GIỜ: ${st.label}`);
                renderCheatsheets();
              }
            }, 1000);
          }
          renderCheatsheets();
        } else if (action === 'reset') {
          if (st.intervalId) clearInterval(st.intervalId);
          st.intervalId = null;
          st.running = false;
          st.remaining = st.duration;
          renderCheatsheets();
        } else if (action === 'log') {
          st.logs.unshift(`${nowTimeStr()} — ${st.label}`);
          renderCheatsheets();
        } else if (action === 'copy-log') {
          copyToClipboard(st.logs.slice().reverse().join('\n'), btn as HTMLElement, 'Đã chép');
        }
      });
    });

    // Action links close modal
    grid.querySelectorAll('.cheatsheet-action-link').forEach(link => {
      link.addEventListener('click', () => closeCheatsheetModal());
    });

    // Copy card content
    grid.querySelectorAll('.cheatsheet-copy-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const cardId = btn.getAttribute('data-copy-id');
        const item = CLINICAL_CHEATSHEETS_DATA.find(d => d.id === cardId);
        if (!item) return;

        const copyText = stripInlineBold(
          [
            `[${item.title}]`,
            item.summary,
            '---',
            item.details.firstLine,
            ...item.details.dosing.map(d => `• ${d}`),
            ...(item.details.secondary
              ? ['Lưu ý:', ...item.details.secondary.map(s => `- ${s}`)]
              : []),
            '---',
            'Nguồn: CliniPortal MedLens — Tra Cứu Nhanh Lâm Sàng'
          ].join('\n')
        );

        copyToClipboard(copyText, btn as HTMLElement);
      });
    });
  }

  // Trigger buttons
  document.addEventListener('click', e => {
    const trigger = (e.target as HTMLElement).closest(
      '#header-cheatsheets-btn, .open-cheatsheet-btn, .cheatsheet-trigger-btn, #openCheatsheetModalBtn'
    );
    if (trigger) {
      e.preventDefault();
      openCheatsheetModal();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeCheatsheetModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeCheatsheetModal();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentQuery = searchInput.value;
      if (focusedCardId && currentQuery.trim() !== '') {
        focusedCardId = null;
      }
      renderCheatsheets();
    });
  }

  if (filterControls) {
    filterControls.querySelectorAll('.cheatsheet-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterControls.querySelectorAll('.cheatsheet-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter') || 'all';
        focusedCardId = null;
        renderCheatsheets();
      });
    });
  }

  if (compactToggleBtn) {
    compactToggleBtn.addEventListener('click', () => {
      compactMode = !compactMode;
      expandedCards.clear();
      compactToggleBtn.classList.toggle('active', !compactMode);
      compactToggleBtn.innerHTML = compactMode
        ? '<i class="fa-solid fa-compress-arrows-alt"></i> <span>Gọn</span>'
        : '<i class="fa-solid fa-maximize"></i> <span>Đầy đủ</span>';
      renderCheatsheets();
    });
  }

  // Global keyboard shortcuts: Alt+Q to toggle modal, Esc exits Focus Mode first
  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 'q' || e.key === 'Q')) {
      e.preventDefault();
      if (modalOverlay?.classList.contains('active')) {
        closeCheatsheetModal();
      } else {
        openCheatsheetModal();
      }
      return;
    }

    if (e.key === 'Escape' && modalOverlay?.classList.contains('active')) {
      if (focusedCardId) {
        e.stopImmediatePropagation();
        focusedCardId = null;
        renderCheatsheets();
      } else {
        closeCheatsheetModal();
      }
    }
  });

  if (typeof window !== 'undefined') {
    (window as any).openCheatsheetModal = openCheatsheetModal;
    (window as any).closeCheatsheetModal = closeCheatsheetModal;
  }
}

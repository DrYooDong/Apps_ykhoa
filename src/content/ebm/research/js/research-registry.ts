/**
 * CliniPortal 2.0 — CliniResearch Studio Static Registry
 * Path: src/content/ebm/research/js/research-registry.ts
 *
 * AUTO-GENERATED FROM MDX FRONTMATTER (Single Source of Truth)
 * Total Research Studies: 22
 * DO NOT EDIT MANUALLY — Run: npm run sync:research
 */

import type { ResearchStudyRecord } from './research-types';

export const KHO_RESEARCH_STATIC: ResearchStudyRecord[] = [
  {
    "id": "2026-aic-furosemide-stress-test-de-resuscitation",
    "slug": "2026-aic-furosemide-stress-test-de-resuscitation",
    "code": "STUDY-2026-AIC-FST-DERESUSCITATION",
    "trialAcronym": "FST-DRT",
    "title": "Annals of Intensive Care 2026: Khung Lý Thuyết Và Ứng Dụng Lâm Sàng Của Nghiệm Pháp Furosemide (FST) Trong Giải Hồi Sức (De-Resuscitation)",
    "titleEn": "Furosemide stress test and de-resuscitation",
    "authors": "Prashant Nasa, Saikat Mitra, Jean-Louis Teboul, Manu L.N.G. Malbrain",
    "journal": "Ann Intensive Care",
    "organization": "Annals of Intensive Care (International Critical Care Expert Panel)",
    "year": 2026,
    "doi": "10.1016/j.aicoj.2026.100202",
    "sourceUrl": "https://dx.doi.org/10.1016/j.aicoj.2026.100202",
    "file": "2026-aic-furosemide-stress-test-de-resuscitation.mdx",
    "specialty": "icu",
    "specialty2": "renal",
    "conditionKey": "aki-fluid-overload",
    "problemLabels": [
      "fluid-accumulation-syndrome",
      "de-resuscitation",
      "aki-progression",
      "furosemide-stress-test",
      "rrt-prediction"
    ],
    "icd10": [
      "N17.9",
      "E87.7",
      "R65.21"
    ],
    "design": "clinical-review",
    "phase": "State-of-the-Art Narrative Review & Hypothesis-Generating Framework",
    "blinding": "not-applicable",
    "centerScope": "multicenter-intl",
    "hypothesisType": "conceptual-framework",
    "sampleSize": null,
    "followUpDuration": "Đánh giá đáp ứng bài niệu trong 2 giờ (liên kết tiên lượng RRT & MAKE 30 ngày)",
    "asianData": false,
    "populationTags": [
      "icu-adults",
      "aki-fluid-overload",
      "resolving-septic-shock",
      "adults"
    ],
    "population": "Bệnh nhân người lớn nằm Khoa Hồi sức tích cực (ICU) có Hội chứng tích tụ dịch (Fluid Accumulation Syndrome — FAS) hoặc Hội chứng tăng tính thấm mao mạch toàn thể (GIPS), đang trong giai đoạn huyết động ổn định/thoái triển sốc (resolving shock), có hoặc chưa có Tổn thương thận cấp (AKI).",
    "interventionClass": "fluid-electrolyte-acidbase",
    "drug": "Furosemide IV (liều thấp 0.25–0.5 mg/kg không AKI; liều chuẩn 1.0–1.5 mg/kg có AKI), Albumin 20%, CRRT",
    "intervention": "Chuyển đổi Nghiệm pháp Furosemide Stress Test (FST) thành Nghiệm pháp Giải hồi sức (De-resuscitation Test — DRT) 4 bước tích hợp đánh giá đa mô thức tại giường (PLR âm tính, VExUS/CVP/EVLWI, phân tầng liều FST, theo dõi nước tiểu 2 giờ & chỉ số FRI).",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "organ-protection",
    "primaryEndpoint": "Xác định dự trữ chức năng ống thận và trạng thái sẵn sàng giải hồi sức an toàn bằng lợi tiểu quai (Responder: UO > 200 mL/2h hoặc FRI > 4 mL/mg/2h) so với không đáp ứng (Negative DRT: UO ≤ 200 mL/2h) cùng năng lực dự báo nhu cầu lọc máu (RRT).",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "hypothesis-generating",
    "keyResults": "Đề xuất giao thức DRT 4 bước phân tầng liều FST theo trạng thái AKI & tiền sử dùng Furosemide trong 7 ngày (Không AKI: 0.25 vs 0.5 mg/kg; Có AKI: 1.0 vs 1.5 mg/kg) | Ngưỡng đáp ứng Responder: UO > 200 mL/2h hoặc FRI > 4 mL/mg/2h → khởi động giải hồi sức lợi tiểu; Negative DRT (≤ 200 mL/2h) → KHÔNG bù dịch mù quáng, rà soát kháng lợi tiểu / chuyển CRRT | Bằng chứng phân tích gộp (Zhao 2026; 14 nghiên cứu, > 3,500 BN): FST dự đoán nhu cầu RRT với AUROC 0.83, độ nhạy 0.76 (95% CI 0.67–0.83), độ đặc hiệu 0.77 (95% CI 0.69–0.84).",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "AUROC 0.83 (Zhao 2026 • 14 nghiên cứu, > 3,500 BN)",
      "controlRate": "Ngưỡng Responder: UO > 200 mL/2h hoặc FRI > 4 mL/mg/2h",
      "rawDiffText": "Dự báo nhu cầu RRT: AUROC 0.83 | Độ nhạy 0.76 (95% CI 0.67–0.83) • Độ đặc hiệu 0.77 (95% CI 0.69–0.84)",
      "pValue": "N/A (Tổng quan khung lý thuyết)"
    },
    "safetyHighlight": "Nghịch lý an toàn cốt lõi (Core Safety Paradox): FST chẩn đoán AKI kinh điển (Chawla 2013) bù lại 1:1 toàn bộ lượng nước tiểu trong 6 giờ đầu để tránh tụt thể tích, trong khi DRT cố tình KHÔNG bù dịch để đạt bilan âm. Vì vậy dữ liệu an toàn từ FST chẩn đoán không thể suy rộng trực tiếp sang DRT.",
    "robOverall": "not-applicable",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "giai-hoi-suc",
      "furosemide-stress-test",
      "ton-thuong-than-cap",
      "qua-tai-dich",
      "sepsis"
    ],
    "tags": [
      "Ann Intensive Care",
      "2026",
      "FST",
      "DRT",
      "De-resuscitation",
      "Fluid Accumulation Syndrome",
      "AKI",
      "VExUS",
      "ICU",
      "Evidence-Based Medicine"
    ],
    "summary": "Bài tổng quan chuyên sâu của Nasa và cộng sự (Ann Intensive Care 2026) tái định vị Furosemide Stress Test (FST) từ công cụ tiên lượng AKI thành Nghiệm pháp Giải hồi sức (DRT) 4 bước tích hợp đánh giá đa mô thức (PLR, VExUS, CVP, EVLWI). Tuy FST đạt AUROC 0.83 dự báo nhu cầu RRT (> 3,500 bệnh nhân), nhóm tác giả nhấn mạnh khung DRT mang tính gợi mở giả thuyết và vạch rõ Nghịch lý an toàn do không bù lại nước tiểu 1:1 như FST chẩn đoán.",
    "detailedConclusion": "FST là công cụ đánh giá dự trữ chức năng ống thận tại giường đầy triển vọng để định hướng giải hồi sức, nhưng bắt buộc lồng ghép trong khung đa mô thức (chứng minh không còn đáp ứng bù dịch qua PLR âm tính và có sung huyết rõ qua VExUS/CVP/EVLWI). Kết quả DRT âm tính (UO ≤ 200 mL/2h) là tín hiệu rà soát nguyên nhân kháng lợi tiểu hoặc cân nhắc CRRT sớm — tuyệt đối không phải chỉ định bù thêm dịch mù quáng.",
    "description": "Phân tích chuyên sâu bài tổng quan của Nasa, Mitra, Teboul & Malbrain (Ann Intensive Care 2026): Chuyển đổi Nghiệm pháp Furosemide Stress Test (FST) thành Nghiệm pháp Giải hồi sức (DRT) 4 bước tại ICU và cảnh báo Nghịch lý an toàn cốt lõi.",
    "keyRecommendations": [
      "Chuyển dịch tư duy từ FST chẩn đoán AKI sang giao thức Giải hồi sức DRT 4 bước: (1) Thỏa điều kiện đa mô thức (FAS + resolving shock + PLR âm tính + sung huyết VExUS/CVP/EVLWI); (2) Phân tầng liều FST theo AKI và tiền sử dùng thuốc 7 ngày; (3) Đo nước tiểu giờ trong 2h, tính FRI và theo dõi điện giải; (4) Quyết định rút dịch lợi tiểu hay rà soát kháng lợi tiểu/CRRT.",
      "Phân tầng liều FST chính xác: Không AKI rõ rệt dùng liều thấp 0.25 mg/kg IV (chưa dùng 7 ngày) hoặc 0.5 mg/kg IV (đã dùng); đã có AKI dùng liều chuẩn 1.0 mg/kg IV (chưa dùng) hoặc 1.5 mg/kg IV (đã dùng).",
      "Ngưỡng Responder là thể tích nước tiểu > 200 mL trong 2 giờ hoặc chỉ số FRI > 4 mL/mg/2h; kết quả Negative DRT (≤ 200 mL/2h) KHÔNG phải chống chỉ định rút dịch và CÀNG KHÔNG ĐƯỢC tự động bù thêm dịch mù quáng.",
      "Cảnh giác cao độ với Nghịch lý an toàn cốt lõi: Khác với FST chẩn đoán kinh điển có bù nước tiểu 1:1 trong 6 giờ đầu, DRT cố tình tạo bilan dịch âm nên không được suy rộng trực tiếp hồ sơ an toàn cũ và chưa thay thế cho các RCT kiểm chứng tương lai."
    ],
    "clinicalPearls": [
      "Phân biệt 2 kiểu hình tích tụ dịch trước khi dùng lợi tiểu: Sung huyết do tăng áp lực (CVP cao, VExUS 2–3) dung nạp rút dịch tốt, còn tích tụ dịch do tăng tính thấm mao mạch (GIPS) có giảm thể tích tuần hoàn hiệu dụng rất dễ tụt huyết áp nếu rút dịch thô bạo.",
      "Cơ chế dược lý cốt lõi: Furosemide gắn > 95% Albumin máu và được bơm chủ động vào lòng ống thận gần qua kênh vận chuyển anion hữu cơ (OATs) trước khi ức chế NKCC2 ở nhánh lên dày quai Henle — do đó hạ Albumin máu nặng hoặc thuốc cạnh tranh OATs là nguyên nhân kháng lợi tiểu có thể đảo ngược.",
      "Tích tụ dịch quá mức và sung huyết tĩnh mạch thận làm tăng áp lực mô kẽ thận và khoang Bowman, sụt giảm áp lực lọc cầu thận xuyên màng và tăng gấp đôi nguy cơ biến cố thận nặng 30 ngày (MAKE-30).",
      "Khi bệnh nhân âm tính với DRT (UO ≤ 200 mL/2h) dù đang quá tải dịch đe dọa chức năng sống, cần đánh giá Albumin máu, tối ưu áp lực tưới máu thận và xem xét khởi động siêu lọc chủ động qua CRRT sớm thay vì cố nâng đơn độc liều lợi tiểu quai."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Sinh Lý Bệnh Tích Tụ Dịch & Dược Lý FST",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Giao Thức DRT 4 Bước & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Bằng Chứng Dự Báo & Nghịch Lý An Toàn",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định Bằng Chứng",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2026-ccm-samu-save-sepsis-prehospital-1h-bundle",
    "slug": "2026-ccm-samu-save-sepsis-prehospital-1h-bundle",
    "code": "STUDY-2026-CCM-SAMU-SAVE-SEPSIS",
    "trialAcronym": "SAMU Save Sepsis",
    "title": "Critical Care Medicine 2026 (SAMU Save Sepsis): Hiệu Quả Của Gói Hồi Sức 1 Giờ Tiền Viện Ở Bệnh Nhân Sốc Nhiễm Khuẩn",
    "titleEn": "A 1-hour resuscitation bundle for prehospital management of septic shock",
    "authors": "Romain Jouffroy, Djillali Annane, Caroline Elie, Jean-Paul Mira, Léa Jilet, Papa Gueye, Benoît Vivien; SAMU Save Sepsis Study Group",
    "journal": "Crit Care Med",
    "organization": "SAMU Save Sepsis Study Group / AP-HP (Pháp) / Critical Care Medicine",
    "year": 2026,
    "doi": "10.1097/CCM.0000000000007283",
    "sourceUrl": "https://doi.org/10.1097/CCM.0000000000007283",
    "file": "2026-ccm-samu-save-sepsis-prehospital-1h-bundle.mdx",
    "specialty": "icu",
    "specialty2": "infect",
    "conditionKey": "sepsis",
    "problemLabels": [
      "septic-shock-prehospital",
      "resuscitation-bundle-1h",
      "mortality-28d",
      "mortality-90d",
      "protocol-adherence"
    ],
    "icd10": [
      "R65.21",
      "A41.9",
      "J22"
    ],
    "design": "rct",
    "phase": "Multicenter Open-Label Cluster-Randomized Trial",
    "blinding": "open-label",
    "centerScope": "multicenter-national",
    "hypothesisType": "superiority",
    "sampleSize": 381,
    "followUpDuration": "Tử vong ngày 28 (chính) & ngày 90 (phụ) • Tuyển mẫu 09/05/2016–02/11/2018",
    "asianData": false,
    "populationTags": [
      "prehospital-micu",
      "septic-shock",
      "adults"
    ],
    "population": "381 bệnh nhân người lớn (≥ 18 tuổi, trong tổng số 398 bệnh nhân tuyển vào; tuổi trung bình 67 ± 15) nghi ngờ sốc nhiễm khuẩn có tụt huyết áp (HATT < 90 mmHg hoặc MBP < 65 mmHg trước bù dịch, lactate > 4 mmol/L nếu có, GCS < 13, hoặc nổi vân tím > 2) kèm rối loạn ≥ 1 cơ quan được đội cấp cứu lưu động (MICU) thuộc 22 trung tâm SAMU tại Pháp tiếp nhận tiền viện.",
    "interventionClass": "vasopressor-hemodynamics",
    "drug": "Ceftriaxone 2 g / Piperacillin-Tazobactam 4.5 g IV, Dịch tinh thể đẳng trương (1,000 mL đến 35 mL/kg IBW), Norepinephrine, Hydrocortisone hemisuccinate 100 mg IV",
    "intervention": "Triển khai tuần tự trọn vẹn Gói hồi sức 1 giờ ngay tại hiện trường từ thời điểm 0: (1) Cấy máu + Ceftriaxone 2 g hoặc Piperacillin-Tazobactam 4.5 g IV; (2) Truyền nhanh ≥ 1,000 mL trong 30 phút và tối đa 35 mL/kg IBW trong 60 phút; (3) Norepinephrine liên tục nếu MBP < 65 hoặc HATTr < 40 mmHg; (4) Hydrocortisone 100 mg IV nếu MBP < 65 dù Norepinephrine ≥ 1.5 mg/giờ.",
    "comparatorType": "standard-of-care",
    "primaryEndpointCategory": "mortality",
    "primaryEndpoint": "Tỷ lệ tử vong do mọi nguyên nhân tại ngày thứ 28 (28-day all-cause mortality) phân tích theo nguyên tắc ý định điều trị (ITT); tiêu chí phụ: tử vong ngày 90, tử vong tại ICU/xuất viện, số ngày sống không lệ thuộc máy thở/RRT/vận mạch, thời gian nằm ICU và nằm viện.",
    "outcomeDirection": "neutral-null",
    "impactVerdict": "practice-informing",
    "keyResults": "Tử vong 28 ngày (ITT, N = 381): 22% (23/103) nhóm Gói 1 giờ vs 27% (76/278) nhóm Điều trị thông thường → RR 0.81 (95% CI 0.61–1.08; p = 0.16; ICC 0.005 ± 0.002) | Per-protocol: RR 0.78 (95% CI 0.59–1.04; p = 0.10) | Tiêu chí phụ không khác biệt: Tử vong 90 ngày RR 0.93 (0.72–1.21), tử vong ICU RR 1.13 (0.83–1.53), tử vong xuất viện RR 0.81 (0.63–1.05) | Rào cản triển khai lớn: chỉ 25.6% (20/78) tuân thủ trọn vẹn Gói 1 giờ (40% đạt ≥ 1,000 mL trong 30 phút), 35% nhóm đối chứng vẫn được cho kháng sinh tiền viện, dừng sớm ở 72% cỡ mẫu (381/554) vì thiếu kinh phí AP-HP.",
    "primaryMetric": {
      "measure": "RR",
      "interventionRate": "22% (23/103)",
      "controlRate": "27% (76/278)",
      "effectEstimate": 0.81,
      "ciLower": 0.61,
      "ciUpper": 1.08,
      "rawDiffText": "Tử vong 28d (ITT): 22% vs 27% • RR 0.81 (95% CI 0.61–1.08; p = 0.16) | Per-protocol: RR 0.78 (0.59–1.04; p = 0.10)",
      "pValue": "0.16"
    },
    "safetyHighlight": "Chỉ 2% (8/398 bệnh nhân) ghi nhận biến cố bất lợi (giảm EtCO2, nhịp tim chậm, suy thận, da tái xám, nổi vân tím lan rộng, tụt huyết áp, thuyên tắc phổi hai bên và ARDS). Tuy nhiên thử nghiệm dừng sớm (72% mẫu), mất cân bằng cụm nghiêm trọng (103 vs 278) và tuân thủ gói đầy đủ rất thấp (25.6%).",
    "robOverall": "high",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "soc-nhiem-khuan",
      "cap-cuu-tien-vien",
      "goi-hoi-suc-1-gio",
      "ket-qua-am-tinh",
      "sepsis"
    ],
    "tags": [
      "Crit Care Med",
      "2026",
      "SAMU Save Sepsis",
      "Septic Shock",
      "Prehospital",
      "MICU",
      "1-Hour Bundle",
      "Cluster RCT",
      "Evidence-Based Medicine"
    ],
    "summary": "Thử nghiệm ngẫu nhiên phân cụm đa trung tâm SAMU Save Sepsis tại 22 trung tâm SAMU Pháp (N = 381 ITT) cho thấy áp dụng cứng nhắc Gói hồi sức 1 giờ tiền viện cho bệnh nhân sốc nhiễm khuẩn không làm giảm có ý nghĩa thống kê tử vong ngày 28 (22% vs 27%; RR 0.81; 95% CI 0.61–1.08; p = 0.16) hay ngày 90 (RR 0.93). Dừng sớm do thiếu kinh phí (72% cỡ mẫu), lệch cụm (103 vs 278), tuân thủ gói thấp (25.6%) và nhiễm chéo kháng sinh 35% ở nhóm đối chứng là các yếu tố giải mã then chốt.",
    "detailedConclusion": "Không nên cố gắng hoàn tất cứng nhắc toàn bộ Gói hồi sức 1 giờ phức tạp ngay trên xe cấp cứu (đặc biệt khâu truyền nhanh 35 mL/kg dịch vốn có tỷ lệ thất bại kỹ thuật cao và dễ kéo dài thời gian vận chuyển). Thay vào đó, cấp cứu tiền viện nên áp dụng chiến lược tinh gọn tác động cao: khởi động sớm kháng sinh tĩnh mạch phổ rộng và thuốc vận mạch khi huyết áp không đáp ứng, đồng thời nhanh chóng bàn giao bệnh nhân an toàn cho khoa Cấp cứu hoặc ICU.",
    "description": "Phân tích chuyên sâu thử nghiệm ngẫu nhiên phân cụm SAMU Save Sepsis (Crit Care Med 2026, N = 381): Gói hồi sức 1 giờ tiền viện không làm giảm có ý nghĩa tử vong 28 ngày (22% vs 27%; RR 0.81; p = 0.16) với tỷ lệ tuân thủ trọn gói chỉ 25.6%.",
    "keyRecommendations": [
      "Gói hồi sức 1 giờ tiền viện không tạo khác biệt có ý nghĩa thống kê về tử vong 28 ngày theo phân tích ITT (22% vs 27%; RR 0.81; 95% CI 0.61–1.08; p = 0.16) cũng như theo đúng giao thức per-protocol (RR 0.78; 95% CI 0.59–1.04; p = 0.10).",
      "Tất cả tiêu chí phụ — gồm tử vong 90 ngày (RR 0.93), tử vong tại ICU (RR 1.13), tử vong khi xuất viện (RR 0.81), ngày không máy thở/RRT/vận mạch và thời gian nằm viện — đều không khác biệt giữa hai nhánh.",
      "Rào cản thực thi tại hiện trường cực lớn: Chỉ 25.6% (20/78) bệnh nhân nhóm can thiệp tuân thủ trọn vẹn Gói 1 giờ, chủ yếu vướng khâu truyền nhanh dịch lớn trên xe cấp cứu đang di chuyển (chỉ 40% đạt ≥ 1,000 mL trong 30 phút đầu).",
      "Ưu tiên chuyển dịch từ hoàn thành gói cứng nhắc sang chiến lược tiền viện đơn giản, tác động cao: dùng sớm kháng sinh IV thích hợp và thuốc vận mạch khi tụt huyết áp kháng dịch, không trì hoãn vận chuyển về ED/ICU chỉ để truyền đủ 35 mL/kg."
    ],
    "clinicalPearls": [
      "Sức mạnh thống kê thực tế bị bào mòn bởi 4 yếu tố đồng thời: dừng sớm ở 72% mẫu (381/554) vì thiếu kinh phí AP-HP, mất cân bằng cụm nghiêm trọng (103 vs 278), tuân thủ gói chỉ 25.6% và nhóm đối chứng đã chủ động dùng kháng sinh tiền viện tới 35%.",
      "Khác với PHANTASi vốn tuyển bệnh nhân nhiễm khuẩn nhẹ hơn, SAMU Save Sepsis tuyển đúng quần thể sốc nhiễm khuẩn rất nặng với tỷ lệ tử vong 28 ngày lên tới 22–27% (gấp đôi các thử nghiệm tiền viện trước đó).",
      "Mất cân bằng dữ liệu Lactate nền (73% nhóm đối chứng có đo Lactate so với chỉ 20% nhóm Gói 1 giờ) phản ánh thói quen thực hành của một trung tâm đối chứng tuyển mẫu áp đảo, làm khó kiểm soát yếu tố nhiễu về độ nặng nền.",
      "Hồ sơ an toàn của can thiệp tiền viện tích cực tương đối chấp nhận được (chỉ 8/398 ca [2%] có biến cố bất lợi), nhưng lợi ích sinh tồn tăng thêm so với bác sĩ MICU xử trí linh hoạt chuẩn chưa được chứng minh."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Mục Tiêu Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế Phân Cụm, Quy Trình & PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Hiệu Quả, An Toàn & Rào Cản",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB 2.0",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2026-frontepid-nlr-dengue-meta-analysis",
    "slug": "2026-frontepid-nlr-dengue-meta-analysis",
    "code": "STUDY-2026-FRONTEPID-NLR-DENGUE",
    "trialAcronym": "NLR-DENGUE SR/MA",
    "title": "Frontiers in Epidemiology 2026: Giá Trị Chẩn Đoán Phân Biệt Và Tiên Lượng Của Tỷ Số Neutrophil/Lymphocyte (NLR) Trong Quản Lý Sốt Xuất Huyết Dengue",
    "titleEn": "Neutrophil-to-lymphocyte ratio for the clinical management of dengue: a systematic review and meta-analysis",
    "authors": "M. Cabanillas-Lazo, I. Alegre-Cordero, L. D. Mera-Lojano, G. Luna-Peralta, C. Cruzalegui-Bazan, P. Castro-Suárez, C. Quispe-Vicuña, F. Mayta-Tovalino",
    "journal": "Front Epidemiol",
    "organization": "Frontiers in Epidemiology (PROSPERO CRD42024538357)",
    "year": 2026,
    "doi": "10.3389/fepid.2026.1877646",
    "sourceUrl": "https://www.frontiersin.org/articles/10.3389/fepid.2026.1877646/full",
    "file": "2026-frontepid-nlr-dengue-meta-analysis.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "nlr-mlr-biomarker",
      "acute-fever-triage",
      "severe-dengue-prognosis",
      "mortality"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "A97.2",
      "R50.9"
    ],
    "design": "meta-analysis",
    "phase": "Systematic Review & Meta-Analysis (PRISMA • PROSPERO CRD42024538357)",
    "blinding": "not-applicable",
    "centerScope": "multicenter-intl",
    "hypothesisType": "diagnostic-prognostic-synthesis",
    "sampleSize": 6166,
    "followUpDuration": "Tìm kiếm đến 04/2024 • 15 nghiên cứu quan sát (11 cắt ngang, 2 đoàn hệ, 2 bệnh-chứng) tại Châu Á & Mỹ La-tinh",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "adults-pooled",
      "asian-cohort",
      "endemic-population"
    ],
    "population": "6.166 người tham gia từ 15 nghiên cứu quan sát phân tích (11 nghiên cứu cắt ngang, 2 nghiên cứu đoàn hệ, 2 nghiên cứu bệnh-chứng) tại khu vực Châu Á và Mỹ La-tinh; bao gồm bệnh nhân nhiễm virus Dengue xác định bằng xét nghiệm (NS1, IgM/IgG hoặc tiêu chuẩn WHO) có đo lường chỉ số NLR, đối chiếu với người khỏe mạnh và các căn nguyên sốt cấp tính khác.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Tỷ lệ Bạch cầu Trung tính trên Lympho (NLR) từ Công thức máu toàn bộ (CBC)",
    "intervention": "Phân tích gộp mô hình hiệu ứng ngẫu nhiên biến thiên ngược (MD, 95% CI) và mô hình hiệu ứng ngẫu nhiên hai biến (SROC AUC, độ nhạy, độ đặc hiệu) đánh giá vai trò chẩn đoán phân biệt và tiên lượng của chỉ số NLR trong quản lý lâm sàng sốt xuất huyết Dengue.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Hiệu năng chẩn đoán phân biệt sốt xuất huyết Dengue với người khỏe mạnh, sốt không rõ nguyên nhân (FUE), COVID-19, sốt rét, sốt mò; phân tầng mức độ nặng theo WHO (không dấu hiệu cảnh báo, có dấu hiệu cảnh báo, Dengue nặng) và tiên lượng tử vong.",
    "outcomeDirection": "mixed-coprimary",
    "impactVerdict": "practice-informing",
    "keyResults": "Dengue vs COVID-19 (5 NC, n = 1.114): NLR thấp hơn rõ rệt với MD = -3.13 (95% CI -5.99 đến -0.27; I² = 99%); SROC (2 NC, n = 226) đạt AUC = 0.907 (0.802–0.965), độ nhạy 83.9%, độ đặc hiệu 83.9% (GRADE Trung bình) | Dengue vs Sốt rét (1 NC, n = 683): MD = -3.06 (-3.47 đến -2.65; Sens 71.5%, Spec 64.9%; GRADE Trung bình) | Dengue vs FUE (3 NC, n = 948): Không khác biệt (MD = -0.22; 95% CI -3.71 đến 3.27; I² = 99.0%; GRADE Rất thấp) | Dengue vs Người khỏe mạnh (n = 348): MD = +1.29 (0.87–1.71) | Dengue vs Sốt mò: MD = +0.44 (0.10–0.78; aOR = 0.68) | Phân tầng độ nặng: Dengue nặng vs Cảnh báo MD = -0.54 (-0.91 đến -0.17; n = 135; I² = 0%; GRADE Rất thấp); các cặp so sánh độ nặng khác không đạt ý nghĩa (I² 87–94%) | Tiên lượng tử vong (1 NC, n = 540): MD = +0.33 (0.10–0.56; AUC = 0.909; Sens 60.0%, Spec 91.2%; GRADE Trung bình).",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "SROC AUC 0.907 (Dengue vs COVID-19 • Sens 83.9% / Spec 83.9%)",
      "controlRate": "Dengue vs FUE: MD −0.22 (95% CI −3.71 đến 3.27; I² = 99%)",
      "rawDiffText": "Dengue vs COVID-19: MD −3.13 (AUC 0.907) | Dengue vs Sốt rét: MD −3.06 | Dengue nặng vs Cảnh báo: MD −0.54 (GRADE Rất thấp) | Tử vong: AUC 0.909",
      "pValue": "< 0.05 (COVID-19, Sốt rét, Tử vong) • NS (FUE & Cảnh báo vs Không cảnh báo)"
    },
    "safetyHighlight": "Độ dị biệt cực kỳ cao ở hầu hết phân tích gộp (I² = 87%–99%) do thiếu chuẩn hóa điểm cắt và thời điểm lấy máu giữa 3 pha bệnh; động học NLR đảo chiều theo pha (giảm ở pha nguy kịch nhưng tăng ngược ở pha muộn/sốc) và mức độ tin cậy GRADE cho tiên lượng độ nặng chỉ đạt Rất thấp — tuyệt đối không dùng NLR đơn độc để loại trừ Dengue hay phân tầng nhập viện.",
    "robOverall": "low",
    "gradeCertainty": "very-low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "nlr-mlr",
      "dau-an-sinh-hoc",
      "chan-doan-sot",
      "tien-luong",
      "meta-analysis",
      "tong-quan-prisma"
    ],
    "tags": [
      "Front Epidemiol",
      "2026",
      "Dengue",
      "NLR",
      "Meta-Analysis",
      "PRISMA",
      "PROSPERO",
      "SROC",
      "GRADE",
      "COVID-19",
      "Malaria",
      "Evidence-Based Medicine"
    ],
    "summary": "Tổng quan hệ thống và phân tích gộp đầu tiên trên 15 nghiên cứu quan sát (N = 6.166 bệnh nhân tại Châu Á & Mỹ La-tinh; PROSPERO CRD42024538357) cho thấy NLR ở sốt xuất huyết Dengue thấp hơn rõ rệt so với COVID-19 (MD = -3.13; SROC AUC = 0.907) và sốt rét (MD = -3.06), đồng thời có liên quan với tử vong (AUC = 0.909). Tuy nhiên, NLR không phân biệt được Dengue với sốt không rõ nguyên nhân (MD = -0.22; I² = 99%) và không đủ bằng chứng chắc chắn để tiên lượng tiến triển nặng (GRADE Rất thấp).",
    "detailedConclusion": "Tỷ lệ bạch cầu trung tính trên lympho (NLR) chỉ nên giữ vai trò công cụ hỗ trợ bổ sung (adjunctive tool) chi phí thấp từ công thức máu tại tuyến cơ sở — đặc biệt hữu ích khi cần phân định sơ bộ Dengue với các căn nguyên tăng bạch cầu trung tính ưu thế như COVID-19 hoặc sốt rét. Bác sĩ lâm sàng tuyệt đối không dùng giá trị NLR đơn độc (như NLR = 1.20 ở ngày 3) để loại trừ sốt cấp không rõ nguyên nhân hay quyết định phân tầng nhập viện; việc quản lý vẫn phải dựa vào dấu hiệu cảnh báo theo WHO cùng động học tiểu cầu và dung tích hồng cầu (HCT).",
    "description": "Phân tích gộp đầu tiên của Cabanillas-Lazo et al. (Front Epidemiol 2026; 15 nghiên cứu, N = 6.166): NLR phân biệt tốt Dengue vs COVID-19 (AUC 0.907) và Sốt rét (MD −3.06), nhưng thất bại trước FUE (I² = 99%) và không đủ căn cứ tiên lượng độ nặng độc lập (GRADE Rất thấp).",
    "keyRecommendations": [
      "Chẩn đoán phân biệt chọn lọc: NLR ở bệnh nhân Dengue thấp hơn rõ rệt so với COVID-19 (MD = −3.13; 95% CI: −5.99 đến −0.27; SROC AUC = 0.907; độ nhạy 83.9%; độ đặc hiệu 83.9%; GRADE Trung bình) và sốt rét (MD = −3.06; độ nhạy 71.5%; độ đặc hiệu 64.9%; GRADE Trung bình).",
      "Không dùng đơn độc để phân biệt hội chứng sốt không rõ nguyên nhân (FUE): Không có sự khác biệt có ý nghĩa thống kê giữa Dengue và FUE (MD = −0.22; 95% CI: −3.71 đến 3.27; I² = 99.0%; GRADE Rất thấp).",
      "Chưa đủ bằng chứng tiên lượng tiến triển nặng độc lập: Dù nhóm Dengue nặng có NLR giảm nhẹ so với nhóm có dấu hiệu cảnh báo (MD = −0.54; I² = 0%), mức độ tin cậy GRADE chỉ đạt Rất thấp (n = 135) và mọi so sánh độ nặng khác đều không có ý nghĩa (I² = 87%–94%).",
      "Quản lý thực hành theo WHO: Tại ngày 3 của bệnh, bác sĩ cần theo dõi sát dấu hiệu cảnh báo lâm sàng (đau bụng, nôn ói, xuất huyết niêm mạc, lừ đừ), động học tiểu cầu và HCT thay vì dựa vào NLR đơn lẻ."
    ],
    "clinicalPearls": [
      "Hiểu bản chất động học đảo chiều hai pha của NLR trong Dengue: Ở pha nguy kịch, giảm trung tính tương đối kết hợp tăng lympho phản ứng kéo NLR xuống thấp; nhưng ở pha muộn hoặc khi sốc/suy đa cơ quan, phản ứng viêm toàn thân và stress chuyển hóa đẩy trung tính tăng thứ phát làm NLR vọt ngược lên.",
      "Sự chênh lệch NLR mạnh giữa Dengue và COVID-19 (MD = −3.13; AUC = 0.907) xuất phát từ việc COVID-19 điển hình gây giảm lympho kéo dài kèm tăng bạch cầu trung tính, trái ngược với hiện tượng tăng lympho phản ứng trong Dengue.",
      "Dù tất cả 15 nghiên cứu gốc đều đạt NOS ≥ 6 sao (nguy cơ sai lệch thấp ở từng nghiên cứu), mức độ dị biệt gộp I² = 87%–99% và cỡ mẫu nhỏ (n < 300 ở nhóm độ nặng) khiến độ tin cậy GRADE bị giáng xuống mức Rất thấp.",
      "Tại tuyến y tế cơ sở / tài nguyên hạn chế, NLR '0 đồng' từ CBC có thể lồng ghép vào khung giám sát WHO (APSED III hoặc IMCI) như công cụ sàng lọc bổ trợ, chờ các nghiên cứu tiến cứu chuẩn hóa thời điểm lấy máu theo mốc ngày 1–3, 4–6 và 7–9."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Tiền Đề Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế PRISMA, Thống Kê & PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Phân Tích Gộp & Biểu Đồ MD/AUC",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật, NOS & GRADE",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-29"
  },
  {
    "id": "2026-plosntd-ferritin-kinetics-ratios-dengue",
    "slug": "2026-plosntd-ferritin-kinetics-ratios-dengue",
    "code": "STUDY-2026-PLOSNTD-FERRITIN-DENGUE",
    "trialAcronym": "SMIMER FERRITIN",
    "title": "PLOS NTD 2026: Động Học Ferritin Chuỗi Và Các Chỉ Số Tỷ Lệ FPR / FLR Ở Người Lớn Sốt Xuất Huyết Dengue — Dấu Ấn Độ Nặng Đồng Thời Hay Công Cụ Tiên Lượng?",
    "titleEn": "Serum ferritin kinetics and ferritin-derived ratios in hospitalised adults with dengue: A prospective serial biomarker study",
    "authors": "V. Dandge, M. R. Chaudhary",
    "journal": "PLoS Negl Trop Dis",
    "organization": "PLOS Neglected Tropical Diseases / SMIMER Hospital (Surat, Gujarat, Ấn Độ)",
    "year": 2026,
    "doi": "10.1371/journal.pntd.0014867",
    "sourceUrl": "https://doi.org/10.1371/journal.pntd.0014867",
    "file": "2026-plosntd-ferritin-kinetics-ratios-dengue.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "severe-dengue-prognosis",
      "dengue-thrombocytopenia",
      "platelet-dynamics"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "A97.2",
      "D69.6"
    ],
    "design": "prospective-cohort",
    "phase": "Single-Center Prospective Serial Biomarker Cohort (SMIMER Surat, India)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "prognostic-incremental-value",
    "sampleSize": 100,
    "followUpDuration": "Định lượng chuỗi Sandwich ELISA Ngày 1, Ngày 3 & Ngày 5 nằm viện (06/2020–11/2021)",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "asian-cohort",
      "adults",
      "endemic-population"
    ],
    "population": "100 bệnh nhân người lớn (≥ 18 tuổi; tuổi TB 30.19 ± 12.67, nhóm 18–30 tuổi chiếm 61%; 61% nam, tỷ lệ Nam:Nữ 1.56:1) nhập viện tại Bệnh viện SMIMER (Surat, Gujarat, Ấn Độ) với chẩn đoán Dengue xác định theo WHO 2009 (NS1 Ag ngày 1–5 hoặc IgM sau ngày 5; 68% không nặng, 32% nặng, 0% tử vong); loại trừ bệnh viêm mạn, ứ sắt, thiếu máu nặng (Hb < 10 g/dl) và bệnh gan/thận/đông máu nền.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Ferritin huyết thanh chuỗi (Ngày 1, 3, 5) & Chỉ số tỷ lệ FPR (Ferritin/Tiểu cầu), FLR (Ferritin/ALT), FAR (Ferritin/AST)",
    "intervention": "Định lượng Ferritin huyết thanh chuỗi bằng Sandwich ELISA vào Ngày 1, Ngày 3 và Ngày 5 nằm viện; xây dựng các chỉ số tỷ lệ kết hợp FPR, FLR, FAR; kiểm chứng phản biện bằng Paired DeLong, NRI, IDI và Decision Curve Analysis (DCA) trên 4 kết cục độc lập không vòng lặp.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "severity-prognosis",
    "primaryEndpoint": "4 kết cục lâm sàng độc lập không vòng lặp (non-circular endpoints): Sốc Dengue (DSS, 22%), Giảm tiểu cầu nặng (< 20 × 10⁹/L, 28%), Viêm gan nặng (AST/ALT ≥ 1.000 IU/L, 18%) và Xuất huyết mọi mức độ (26%); cùng giá trị tiên lượng tăng thêm (DeLong, NRI, IDI, DCA) so với tiểu cầu và ALT thường quy.",
    "outcomeDirection": "neutral-null",
    "impactVerdict": "practice-informing",
    "keyResults": "Động học Tăng–Đỉnh–Giảm: Ferritin tăng từ 695 ± 246 (N1) lên đỉnh 955 ± 177 (N3, TV 950) rồi giảm 782 ± 189 ng/ml (N5; Friedman p < 10⁻¹⁶); tỷ lệ > 900 ng/ml: 29% → 74% → 33% | Tương quan nghịch độc lập với tiểu cầu ở cả 3 mốc (rho = -0.409, -0.399, -0.415; p < 0.001, FDR q < 0.001; hiệu chỉnh tuổi/giới rho = -0.392) | Hiệu năng Ferritin N1: DSS AUC 0.789 (cut-off 925 ng/ml: Sens 77.3%, Spec 84.6%, LR+ 5.02, DOR 18.7); Giảm tiểu cầu < 20 AUC 0.727 (OR 1.003/ng/ml, p = 0.002); Viêm gan nặng AUC 0.539; Xuất huyết AUC 0.604 | Phản biện cốt lõi (Zero Incremental Value): FPR N1 (AUC 0.801) KHÔNG hơn tiểu cầu đơn độc (AUC 0.784; DeLong p = 0.41); FLR N1 (AUC 0.995) KHÔNG hơn ALT đơn độc (AUC 1.000; DeLong p = 0.23); thêm Ferritin vào (Tiểu cầu + Tuổi) cho NRI = 0.143 (95% CI -0.167 đến +0.236), IDI = 0.000, DCA trùng lặp hoàn toàn; đo chuỗi (velocity/trapezoidal AUC 0.571–0.589; DeLong p > 0.38) không mang lại lợi ích.",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "Ferritin N1 (DSS): AUC 0.789 • FPR N1: AUC 0.801",
      "controlRate": "Tiểu cầu đơn độc (DSS): AUC 0.784 (DeLong p = 0.41)",
      "rawDiffText": "DSS: Ferritin N1 AUC 0.789 (ngưỡng 925 ng/ml, DOR 18.7) | Giá trị tăng thêm = 0 (NRI 0.143 [−0.167 đến +0.236], IDI = 0.000) | Serial AUC 0.571–0.589",
      "pValue": "0.41 (FPR vs PLT) • 0.23 (FLR vs ALT) • > 0.38 (Serial)"
    },
    "safetyHighlight": "Ferritin ngày 1 và các tỷ lệ FPR/FLR thực chất chỉ là dấu ấn phản ánh độ nặng đồng thời tại thời điểm nằm viện (concurrent severity markers), không mang lại lợi ích dự báo tăng thêm so với tiểu cầu và ALT thường quy (IDI = 0.000; DCA trùng khít), và xét nghiệm Ferritin lặp lại nhiều lần không có giá trị lâm sàng (AUC 0.571–0.589).",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "dau-an-sinh-hoc",
      "tien-luong",
      "giam-tieu-cau",
      "ket-qua-am-tinh"
    ],
    "tags": [
      "PLoS Negl Trop Dis",
      "2026",
      "Dengue",
      "Ferritin",
      "FPR",
      "FLR",
      "DeLong",
      "NRI",
      "IDI",
      "DCA",
      "Prospective Cohort",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đoàn hệ tiến cứu trên 100 người lớn nhập viện vì Dengue tại Surat, Ấn Độ (Dandge & Chaudhary, PLoS Negl Trop Dis 2026) ghi nhận Ferritin huyết thanh diễn tiến theo đường cong Tăng–Đỉnh–Giảm (đỉnh ngày 3: 955 ± 177 ng/ml) và tương quan nghịch độc lập với tiểu cầu (rho = −0.409). Dù Ferritin ngày 1 đạt AUC 0.789 đối với sốc Dengue (cut-off 925 ng/ml), kiểm định DeLong cặp, NRI (0.143, CI chứa 0), IDI (0.000) và DCA chứng minh Ferritin chuỗi cùng các chỉ số FPR/FLR không hề vượt trội hay bổ sung thêm giá trị so với tiểu cầu và ALT thường quy.",
    "detailedConclusion": "Không nên lạm dụng xét nghiệm Ferritin huyết thanh chuỗi (Ngày 1–3–5) hoặc tính toán các chỉ số tỷ lệ phức tạp (FPR/FLR) trong quản lý sốt xuất huyết Dengue. Dù Ferritin ngày 1 > 925 ng/ml có giá trị tham khảo mức khá về phản ứng viêm mạnh/nguy cơ sốc (AUC 0.789), nó chỉ là dấu ấn phản ánh độ nặng đồng thời và không tạo lợi ích tăng thêm (IDI = 0.000) so với công thức máu (tiểu cầu, HCT) và men gan ALT thường quy.",
    "description": "Phân tích chuyên sâu nghiên cứu đoàn hệ tiến cứu của Dandge & Chaudhary (PLoS Negl Trop Dis 2026, N = 100 tại Ấn Độ): Ferritin tăng–đỉnh–giảm (đỉnh ngày 3), ngưỡng 925 ng/ml phân biệt DSS (AUC 0.789) nhưng FPR/FLR và đo chuỗi KHÔNG mang lại giá trị gia tăng so với tiểu cầu & ALT (DeLong p = 0.41, IDI = 0.000).",
    "keyRecommendations": [
      "Ferritin huyết thanh diễn tiến theo quỹ đạo Tăng–Đỉnh–Giảm rõ rệt (695 → 955 → 782 ng/ml vào Ngày 1–3–5; Friedman p < 10⁻¹⁶) và tương quan nghịch độc lập với tiểu cầu ở cả 3 mốc (rho = −0.409 đến −0.415; hiệu chỉnh tuổi/giới rho = −0.392).",
      "Ferritin Ngày 1 (ngưỡng 925 ng/ml) đạt hiệu năng khá với sốc Dengue (AUC 0.789; Sens 77.3%; Spec 84.6%; LR+ 5.02; DOR 18.7) và giảm tiểu cầu < 20 × 10⁹/L (AUC 0.727; OR 1.003/ng/ml), nhưng vô giá trị với viêm gan nặng (AUC 0.539) và kém với xuất huyết (AUC 0.604).",
      "Bác bỏ lợi ích vượt trội của chỉ số tỷ lệ phức tạp: Kiểm định DeLong cặp chứng minh FPR Ngày 1 (AUC 0.801) không hơn tiểu cầu đơn độc (AUC 0.784; p = 0.41) và FLR Ngày 1 (AUC 0.995) không hơn ALT đỉnh đơn độc (AUC 1.000; p = 0.23).",
      "Bác bỏ giá trị gia tăng và đo Ferritin chuỗi: Thêm Ferritin vào mô hình (Tiểu cầu + Tuổi) cho NRI = 0.143 (95% CI: −0.167 đến +0.236), IDI = 0.000, DCA trùng lặp hoàn toàn; tốc độ biến thiên và diện tích dưới đường cong chuỗi đạt AUC 0.571–0.589 (DeLong p > 0.38)."
    ],
    "clinicalPearls": [
      "Cảnh giác với 'ảo giác tỷ lệ ghép' (composite ratio illusion): FLR đạt AUC 0.995 cho viêm gan nặng trông rất ấn tượng nhưng thực chất hoàn toàn bị chi phối bởi mẫu số ALT (bản thân ALT đỉnh đã đạt AUC 1.000; DeLong p = 0.23) — không hề cần thêm Ferritin.",
      "Tương tự, FPR ngày 1 ở nhóm nặng cao gấp 5 lần nhóm không nặng (39.01 vs 7.54; AUC 0.801) nhưng không đánh bại được con số tiểu cầu thấp nhất đơn thuần (AUC 0.784; DeLong p = 0.41).",
      "Phân biệt rõ 'Concurrent Severity Marker' (dấu ấn phản ánh độ nặng đồng thời trong đợt nằm viện) với 'Prospective Predictor' (dấu ấn tiên đoán biến chứng xảy ra sau đó) khi đọc bất kỳ nghiên cứu biomarker nào về Dengue.",
      "Tối ưu hóa chi phí y tế lâm sàng: Công thức máu thường quy (tiểu cầu, HCT), men gan ALT và bám sát dấu hiệu cảnh báo WHO vẫn là nền tảng vừa chính xác nhất vừa tiết kiệm nhất — không chỉ định đo lặp Ferritin ngày 3 hay ngày 5."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Tiền Đề Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế SMIMER, Non-Circular Endpoints & PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Động Học Ferritin, ROC AUC & Kiểm Chứng DeLong",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật, NRI/IDI/DCA & RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-29"
  },
  {
    "id": "2026-tmid-doxycycline-hospitalized-dengue",
    "slug": "2026-tmid-doxycycline-hospitalized-dengue",
    "code": "STUDY-2026-TMID-DOXYCYCLINE-DENGUE",
    "trialAcronym": "DOXY-DENGUE PERU",
    "title": "Trop Med Infect Dis 2026: Hiệu Quả Lâm Sàng & Tốc Độ Hồi Phục Tiểu Cầu Của Doxycycline Ở Bệnh Nhân Sốt Xuất Huyết Dengue Nhập Viện — Nghiên Cứu Quan Sát Hồi Cứu",
    "titleEn": "Doxycycline in Hospitalized Patients with Dengue",
    "authors": "Roberto Alfonso Accinelli, C. E. Malca-Polo, K. J. Salas-Espinoza, W. J. Ramos-Mamani",
    "journal": "Trop Med Infect Dis",
    "organization": "Tropical Medicine and Infectious Disease (MDPI) • Phòng Khám Fátima, Trujillo, Peru",
    "year": 2026,
    "doi": "10.3390/tropicalmed11100277",
    "sourceUrl": "https://doi.org/10.3390/tropicalmed11100277",
    "file": "2026-tmid-doxycycline-hospitalized-dengue.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "dengue-antiviral-therapy",
      "dengue-thrombocytopenia",
      "length-of-stay",
      "platelet-dynamics"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "D69.6"
    ],
    "design": "retrospective-cohort",
    "phase": "Observational Retrospective Comparative Study (Compassionate-Use Real-World Cohort)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "superiority",
    "sampleSize": 64,
    "followUpDuration": "Theo dõi nội viện liên tục từ nhập viện đến khi xuất viện (dữ liệu năm 2024)",
    "asianData": false,
    "populationTags": [
      "hospitalized-dengue",
      "adults",
      "endemic-population"
    ],
    "population": "64 bệnh nhân nhập viện vì sốt xuất huyết Dengue (31 nữ, 33 nam; tuổi trung bình 30,8 tuổi) có giảm tiểu cầu kèm sốt, đau đầu và đau cơ tại Phòng khám Fátima (Trujillo, Peru) năm 2024.",
    "interventionClass": "antiviral-immunomodulatory",
    "drug": "Doxycycline đường uống (liều nạp 200 mg, sau đó 100 mg mỗi 12 giờ đến xuất viện)",
    "intervention": "Phối hợp phác đồ hỗ trợ chuẩn Bộ Y tế Peru (MINSA) kèm Doxycycline đường uống theo chỉ định nhân đạo (n = 47) so với điều trị hỗ trợ triệu chứng chuẩn MINSA đơn thuần (n = 17).",
    "comparatorType": "standard-of-care",
    "primaryEndpointCategory": "clinical-recovery",
    "primaryEndpoint": "Thời gian nằm viện (giờ), thời gian kéo dài sốt/đau đầu/đau cơ trong viện (giờ) và tốc độ hồi phục tiểu cầu ngoại vi (×10³/µL·h⁻¹).",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "hypothesis-generating",
    "keyResults": "Thời gian nằm viện: 26,30 ± 13,72 h vs 93,18 ± 25,29 h (∆ −66,88 h [−82,29 đến −51,47]; p < 0,0001; Hedges' g = −4,29) | Thời gian sốt trong viện: 13,79 vs 127,08 h (∆ −113,29 h; g = −3,81; p < 0,0001) | Đau đầu: 16,30 vs 94,59 h (g = −3,36) • Đau cơ: 23,94 vs 120,24 h (g = −5,99) | Tốc độ hồi phục tiểu cầu: 0,54 ± 0,49 vs 0,23 ± 0,29 ×10³/µL·h⁻¹ (gấp ~2,3 lần; ∆ +0,31 [+0,14 đến +0,48]; p = 0,003; Hedges' g = +0,75) | 0 biến cố bất lợi phải ngưng thuốc.",
    "primaryMetric": {
      "measure": "MD",
      "effectEstimate": -66.88,
      "ciLower": -82.29,
      "ciUpper": -51.47,
      "interventionRate": "LOS 26,30 ± 13,72 h • Tốc độ PLT +0,54 ± 0,49 ×10³/µL·h⁻¹",
      "controlRate": "LOS 93,18 ± 25,29 h • Tốc độ PLT +0,23 ± 0,29 ×10³/µL·h⁻¹",
      "rawDiffText": "Giảm −66,88 h nằm viện [−82,29 đến −51,47] (g = −4,29; p < 0,0001) • Tốc độ hồi phục PLT +0,31 ×10³/µL·h⁻¹ (p = 0,003)",
      "pValue": "< 0,0001 (LOS & triệu chứng) • 0,003 (PLT rate)"
    },
    "safetyHighlight": "Không ghi nhận biến cố bất lợi (AEs) nào buộc ngưng Doxycycline; tuy nhiên do là nghiên cứu hồi cứu không ngẫu nhiên cỡ mẫu nhỏ (n = 64, nhóm chứng n = 17) nên nguy cơ sai lệch chọn lựa cao và chỉ mang tính gợi mở giả thuyết.",
    "robOverall": "high",
    "gradeCertainty": "very-low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "khang-virus-dengue",
      "giam-tieu-cau"
    ],
    "tags": [
      "Trop Med Infect Dis",
      "2026",
      "Dengue",
      "Doxycycline",
      "Drug Repurposing",
      "NS2B-NS3 Protease",
      "Platelet Recovery",
      "Retrospective Cohort",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu quan sát hồi cứu so sánh của Accinelli và cộng sự (Trop Med Infect Dis 2026; n = 64 tại Trujillo, Peru) đánh giá bổ sung Doxycycline đường uống (200 mg liều nạp, sau đó 100 mg mỗi 12 giờ; n = 47) so với điều trị hỗ trợ chuẩn MINSA (n = 17) ở bệnh nhân Dengue nhập viện. Nhóm Doxycycline giảm trung bình 66,88 giờ nằm viện (26,30 vs 93,18 h; p < 0,0001), rút ngắn vượt trội thời gian sốt, đau đầu, đau cơ và tăng tốc độ hồi phục tiểu cầu gần gấp 2,3 lần (0,54 vs 0,23 ×10³/µL·h⁻¹; p = 0,003) mà không ghi nhận biến cố bất lợi ngưng thuốc; song cỡ mẫu nhỏ và phân bổ nhân đạo không ngẫu nhiên đòi hỏi RCT pha III xác thực.",
    "detailedConclusion": "Doxycycline nổi lên như một ứng viên tái sử dụng thuốc (drug repurposing) đầy triển vọng với cơ chế kép kháng virus DENV (chẹn túi kỵ nước E protein, ức chế protease NS2B-NS3) và điều hòa bão cytokin (giảm TNF-α, IL-6, IL-1β). Tuy kết quả đời thực rất ấn tượng và hồ sơ an toàn thuận lợi, đây là bằng chứng quan sát hồi cứu cỡ mẫu nhỏ (ROBINS-I nguy cơ cao) — chưa đủ để thay đổi phác đồ chuẩn WHO/MINSA và cần cá thể hóa thận trọng trong khi chờ RCT pha III.",
    "description": "Nghiên cứu hồi cứu so sánh của Accinelli et al. (Trop Med Infect Dis 2026; n = 64): Doxycycline giảm 66,88 giờ nằm viện (g = −4,29), cắt sốt sau 13,8 giờ và tăng tốc độ hồi phục tiểu cầu gấp 2,3 lần ở BN Dengue nhập viện.",
    "keyRecommendations": [
      "Duy trì nền tảng bù dịch chuẩn theo phác đồ WHO/MINSA, theo dõi sát Hematocrit và tuyệt đối chống chỉ định NSAIDs ở mọi bệnh nhân Dengue nhập viện.",
      "Trong bối cảnh cá thể hóa hoặc nghiên cứu lâm sàng, phác đồ Doxycycline đường uống (liều nạp 200 mg, sau đó 100 mg mỗi 12 giờ đến khi xuất viện) liên quan đến giảm 66,88 giờ nằm viện và tăng tốc độ hồi phục tiểu cầu lên 0,54 ×10³/µL·h⁻¹ (p = 0,003).",
      "Diễn giải kích thước hiệu ứng lớn (Hedges' g từ −3,36 đến −5,99) một cách hết sức thận trọng: Thiết kế hồi cứu đơn trung tâm, phân bổ nhân đạo không ngẫu nhiên (47 vs 17) và bất tương đồng thời gian đau đầu/đau cơ nền dễ khuếch đại hiệu ứng.",
      "Chờ đợi các thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT) pha III đa trung tâm, mù đôi trước khi đưa Doxycycline vào khuyến cáo điều trị thường quy cho sốt xuất huyết Dengue."
    ],
    "clinicalPearls": [
      "Đặc tính dược lực học nhạy nhiệt đặc biệt: Hiệu lực ức chế enzym serine protease NS2B-NS3 của Doxycycline tăng gần gấp đôi ở nhiệt độ sốt 40°C (IC50 = 26,7 µM) so với 37°C (IC50 = 52,3 µM).",
      "Cơ chế chèn ép không gian (steric hindrance): Doxycycline gắn vào túi kỵ nước thể tích 359–495 Å (~481 Å) trên protein vỏ E của DENV (IC50 = 55,6 µM), ngăn virus hòa màng xâm nhập tế bào chủ.",
      "Ngoài tác dụng kháng virus trực tiếp, Doxycycline giảm các cytokin viêm cấp tính TNF-α, IL-6 và IL-1β — góp phần giải thích khả năng cắt sốt, giảm đau cơ khớp và bảo vệ nội mô.",
      "Cảnh giác bẫy sai lệch chọn lựa (selection bias) trong nghiên cứu compassionate-use: Quyền quyết định kê Doxycycline thuộc bác sĩ điều trị làm mất tính cân bằng giữa nhóm can thiệp (n = 47) và nhóm chứng (n = 17)."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Thiết Kế Nghiên Cứu & Đặc Điểm Quần Thể",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Cơ Chế Sinh Học Phân Tử & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Lâm Sàng, Hedges' g & Động Học PLT",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định ROBINS-I",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-19"
  },
  {
    "id": "2025-nmni-dengue-platelet-dynamics-shenzhen",
    "slug": "2025-nmni-dengue-platelet-dynamics-shenzhen",
    "code": "STUDY-2025-NMNI-DENGUE-PLATELET",
    "trialAcronym": "SHENZHEN DENV-2",
    "title": "New Microbes New Infect 2025: Động Học Giảm Tiểu Cầu Hai Pha, Tải Lượng Virus (NS5 Ct) Và Vai Trò Truyền Tiểu Cầu Dự Phòng Trong Sốt Xuất Huyết Dengue",
    "titleEn": "Platelet dynamics and thrombocytopenia in dengue fever: A prospective cohort study from Shenzhen, China",
    "authors": "L. Guo, Y. Gu, Y. Zhang, H. Zhang, W. Weng, S. Wu, J. Yuan",
    "journal": "New Microbes New Infect",
    "organization": "New Microbes and New Infections / The Third People's Hospital of Shenzhen (Trung Quốc)",
    "year": 2025,
    "doi": "10.1016/j.nmni.2025.101624",
    "sourceUrl": "https://doi.org/10.1016/j.nmni.2025.101624",
    "file": "2025-nmni-dengue-platelet-dynamics-shenzhen.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "dengue-thrombocytopenia",
      "platelet-dynamics",
      "prophylactic-platelet-transfusion",
      "viral-load-ct",
      "severe-dengue-prognosis"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "D69.6"
    ],
    "design": "prospective-cohort",
    "phase": "Single-Center Prospective Cohort Study (with 2014–2023 Retrospective Comparison)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "prognostic-dynamics",
    "sampleSize": 135,
    "followUpDuration": "Lấy mẫu máu ngoại vi định kỳ 1–3 ngày/lần xuyên suốt chu kỳ bệnh (Ngày 0–16 • 3 pha)",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "asian-cohort",
      "adults"
    ],
    "population": "135 bệnh nhân nhiễm virus Dengue serotype 2 (DENV-2) xác định nhập viện tại Bệnh viện Nhân dân thứ Ba Thâm Quyến năm 2024 (tuổi trung vị 37, IQR 28–53; nam giới 68.89% [93/135 ca]), đối chiếu dữ liệu hồi cứu 2014–2023; loại trừ đồng nhiễm Flavivirus khác (Zika, Chikungunya), bệnh lý huyết học nền (ITP) hoặc đang dùng thuốc ức chế miễn dịch.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Theo dõi dọc PLT, HCT, MPV, P-LCR, PDW, PCT, Bạch cầu và RT-PCR tải lượng virus gen NS5 (Ct)",
    "intervention": "Đo lường dọc định kỳ 1–3 ngày/lần động học tế bào máu, các chỉ số hình thái tiểu cầu chuyên sâu (MPV, P-LCR, PDW, PCT), đáp ứng miễn dịch tế bào (% Lympho, % Trung tính) và tải lượng virus (NS5 Ct) theo 3 pha thời gian (Ngày 0–2, 3–9, 10–16) và 4 tầng tiểu cầu.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "severity-prognosis",
    "primaryEndpoint": "Động học giảm tiểu cầu hai pha (ngày đạt đáy nadir, mốc tự phục hồi), phân bố mức độ giảm tiểu cầu (≤ 49 vs 50–99 × 10⁹/L), nguy cơ giảm tiểu cầu rất thấp theo tải lượng virus (NS5 Ct < 25 vs ≥ 25) và tỷ lệ tiến triển Sốt xuất huyết Dengue nặng / xuất huyết nghiêm trọng.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Động học hai pha: Tiểu cầu giảm nhanh từ ngày 3, đạt đáy (nadir) ngày 6 (trung bình 97.65 × 10⁹/L; 95% CI 91.81–103.5 × 10⁹/L) và tự phục hồi về mức bình thường vào ngày 9 | Phân bố (n = 128): Giảm trung bình (50–99 × 10⁹/L) phổ biến nhất 50.0% (64/128), giảm rất thấp (≤ 49 × 10⁹/L) chiếm 14.8% (19/128) | Diễn tiến lâm sàng: 0% ca tiến triển Dengue nặng hay xuất huyết nghiêm trọng | Tải lượng virus cao (NS5 Ct < 25, n = 46) tăng gấp 3.25 lần nguy cơ giảm tiểu cầu ≤ 49 × 10⁹/L so với Ct ≥ 25 (n = 34): 26.1% vs 8.8% (RR 3.25; 95% CI 1.07–9.84; NNH = 5.1; R = 0.25, p = 0.028) | Tương quan cực mạnh với PCT (R = 0.97), P-LCR (R = -0.57), MPV (R = -0.55), PDW (R = -0.50; p < 2.2 × 10⁻¹⁶) và HCT (R = -0.25, p = 2.1 × 10⁻⁵) | Giai đoạn ngày 3–9: Lympho tăng 40.0% vs 17.80%, Neutrophil giảm 46.59% vs 68.34% (p < 0.001).",
    "primaryMetric": {
      "measure": "RR",
      "interventionRate": "26.1% (NS5 Ct < 25, n = 46)",
      "controlRate": "8.8% (NS5 Ct ≥ 25, n = 34)",
      "effectEstimate": 3.25,
      "ciLower": 1.07,
      "ciUpper": 9.84,
      "rawDiffText": "Nguy cơ tiểu cầu ≤ 49 × 10⁹/L khi Ct < 25: RR 3.25 (95% CI 1.07–9.84; NNH = 5.1) | 0% Dengue nặng",
      "pValue": "0.028",
      "nnh": 5.1
    },
    "safetyHighlight": "Không ghi nhận ca nào (0%) tiến triển thành Sốt xuất huyết Dengue nặng hoặc xuất huyết nghiêm trọng dù 14.8% bệnh nhân có tiểu cầu ≤ 49 × 10⁹/L. Tuy nhiên, nghiên cứu đơn trung tâm trên một chủng duy nhất (DENV-2), cỡ mẫu n = 135 và không có ca nặng nên chưa thể trực tiếp định lượng giá trị tiên đoán tử vong hay xuất huyết ồ ạt.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "giam-tieu-cau",
      "truyen-tieu-cau",
      "tai-luong-virus",
      "tien-luong",
      "dau-an-sinh-hoc"
    ],
    "tags": [
      "New Microbes New Infect",
      "2025",
      "Dengue",
      "DENV-2",
      "Thrombocytopenia",
      "Platelet Dynamics",
      "NS5 Ct",
      "MPV",
      "P-LCR",
      "PCT",
      "Prospective Cohort",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đoàn hệ tiến cứu trên 135 bệnh nhân nhiễm DENV-2 tại Thâm Quyến (Guo et al., 2025) khắc họa đường cong giảm tiểu cầu hai pha điển hình: sụt giảm từ ngày 3, chạm đáy vào ngày 6 (trung bình 97.65 × 10⁹/L) và tự phục hồi về bình thường vào ngày 9. Tải lượng virus cao lúc nhập viện (NS5 Ct < 25) làm tăng gấp 3.25 lần nguy cơ giảm tiểu cầu rất thấp (≤ 49 × 10⁹/L; NNH = 5.1), nhưng đặc biệt có 0% bệnh nhân tiến triển Dengue nặng hay xuất huyết nghiêm trọng — củng cố bằng chứng chống lại việc truyền khối tiểu cầu dự phòng theo ngưỡng số đếm đơn độc.",
    "detailedConclusion": "Ở bệnh nhân Sốt xuất huyết Dengue chưa có xuất huyết hoạt động và huyết động ổn định, không có chỉ định truyền khối tiểu cầu dự phòng chỉ vì ngưỡng tiểu cầu giảm sâu (≤ 49 × 10⁹/L). Thực hành lâm sàng nên chuyển từ phản xạ 'hoảng loạn theo con số tiểu cầu đơn độc' sang theo dõi động học có chủ đích trong cửa sổ ngày 3–9 (đáy ngày 6, hồi phục ngày 9), kết hợp tải lượng virus sớm (NS5 Ct < 25), chỉ số tiểu cầu (PCT, MPV, P-LCR), HCT và dấu hiệu cảnh báo rò rỉ huyết tương.",
    "description": "Phân tích chuyên sâu nghiên cứu đoàn hệ tiến cứu của Guo et al. (New Microbes New Infect 2025, N = 135 DENV-2 tại Thâm Quyến): Động học tiểu cầu hai pha (đáy ngày 6, hồi phục ngày 9), NS5 Ct < 25 tăng gấp 3.25 lần nguy cơ tiểu cầu ≤ 49 × 10⁹/L nhưng 0% ca tiến triển Dengue nặng.",
    "keyRecommendations": [
      "Động học giảm tiểu cầu trong DENV-2 tuân theo mô hình hai pha có thể dự báo trước: giảm nhanh từ ngày 3, đạt đáy (nadir) vào ngày 6 (trung bình 97.65 × 10⁹/L; 95% CI: 91.81–103.5 × 10⁹/L) và tự phục hồi về bình thường vào ngày 9.",
      "Giảm tiểu cầu mức độ trung bình (50–99 × 10⁹/L) là hình thái phổ biến nhất (50.0%; 64/128 ca), trong khi nhóm giảm rất thấp (≤ 49 × 10⁹/L) chiếm 14.8% (19/128 ca) nhưng có 0% ca tiến triển Dengue nặng hoặc xuất huyết nghiêm trọng.",
      "Tải lượng virus cao lúc nhập viện (NS5 Ct < 25) tăng gấp 3.25 lần nguy cơ giảm tiểu cầu rất thấp (26.1% vs 8.8%; RR = 3.25; 95% CI: 1.07–9.84; NNH = 5.1), giúp nhận diện sớm nhóm cần giám sát sát trong cửa sổ ngày 3–9.",
      "Số lượng tiểu cầu tương quan cực mạnh với PCT (R = 0.97) và tương quan nghịch mạnh với P-LCR (R = -0.57), MPV (R = -0.55), PDW (R = -0.50; p < 2.2 × 10⁻¹⁶), phản ánh sự tiêu thụ tiểu cầu ngoại vi kèm đáp ứng tạo tiểu cầu non kích thước lớn từ tủy xương."
    ],
    "clinicalPearls": [
      "Đừng hoảng loạn trước một con số tiểu cầu đơn lẻ ở ngày 4 (như 45 × 10⁹/L) khi bệnh nhân không có xuất huyết hoạt động và sinh hiệu ổn định: truyền tiểu cầu dự phòng không mang lại lợi ích lâm sàng và không ngăn được rò rỉ huyết tương.",
      "Sự gia tăng đồng thời của MPV, P-LCR và PDW khi số lượng tiểu cầu giảm sâu là dấu hiệu gián tiếp cho thấy tủy xương đang huy động phóng thích tiểu cầu trẻ kích thước lớn có hoạt tính cầm máu mạnh hơn.",
      "Trong pha giảm tiểu cầu (ngày 3–9), sự đảo ngược công thức bạch cầu — tăng vọt tỷ lệ Lympho (40.0% vs 17.80%; p < 0.001) và giảm Trung tính (46.59% vs 68.34%; p < 0.001) — là dấu ấn miễn dịch tế bào song hành đặc trưng của Dengue.",
      "Ranh giới ngoại suy: Dữ liệu rút ra từ 135 ca DENV-2 đơn trung tâm không có ca Dengue nặng, do đó vẫn bắt buộc cảnh giác cao độ với dấu hiệu cô đặc máu (tăng HCT), tụt huyết áp kẹp và xuất huyết niêm mạc ở các chủng khác hoặc nhiễm thứ phát."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Khoảng Trống Tri Thức",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế Đoàn Hệ, Phân Tầng & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Động Học Hai Pha, Vi Rút Học & Tương Quan",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-29"
  },
  {
    "id": "2025-scirep-ns1-anti-ns1-igg-kinetics-dengue",
    "slug": "2025-scirep-ns1-anti-ns1-igg-kinetics-dengue",
    "code": "STUDY-2025-SCIREP-NS1-IMMUNE-COMPLEX",
    "trialAcronym": "OUCRU NS1 KINETICS",
    "title": "Scientific Reports 2025: Động Học NS1 Tự Do Và Anti-NS1 IgG Trong Sốt Xuất Huyết Dengue — Giải Mã Hiện Tượng NS1 Âm Tính Sớm & Hình Thành Phức Hợp Miễn Dịch Ở Nhiễm Thứ Phát",
    "titleEn": "Kinetics of NS1 and anti-NS1 IgG following dengue infection reveals likely early formation of immune complexes in secondary infected patients",
    "authors": "D. A. Muller, J. J. Y. Choo, C. McElnea, H. T. L. Duyen, B. Wills, P. R. Young",
    "journal": "Sci Rep",
    "organization": "Scientific Reports / Bệnh viện Bệnh Nhiệt đới TP. Hồ Chí Minh & OUCRU (Việt Nam)",
    "year": 2025,
    "doi": "10.1038/s41598-025-91099-5",
    "sourceUrl": "https://doi.org/10.1038/s41598-025-91099-5",
    "file": "2025-scirep-ns1-anti-ns1-igg-kinetics-dengue.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "severe-dengue-prognosis",
      "acute-fever-triage"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "A97.2"
    ],
    "design": "prospective-cohort",
    "phase": "Prospective Daily Longitudinal Biomarker Cohort (HTD & OUCRU Ho Chi Minh City)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "pathophysiological-kinetics",
    "sampleSize": 51,
    "followUpDuration": "Lấy mẫu dọc hàng ngày giai đoạn cấp (Ngày 1–9/10) & hồi phục (Ngày 16–45) • 303 mẫu huyết thanh (2005–2007)",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "asian-cohort",
      "endemic-population",
      "seropositive-and-seronegative"
    ],
    "population": "51 bệnh nhân (303 mẫu huyết thanh theo dõi dọc hàng ngày) xác định nhiễm Dengue bằng RT-qPCR nhập viện tại Bệnh viện Bệnh Nhiệt đới TP. Hồ Chí Minh & OUCRU (2005–2007): 19 ca nhiễm sơ cấp (14 DENV-1, 5 DENV-2), 29 ca nhiễm thứ cấp (15 Sốt Dengue DF, 14 DHF/DSS) và 3 đối chứng âm tính.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Kháng nguyên NS1 tự do (quantitative capture ELISA), Anti-NS1 IgG (indirect ELISA 50% titre), Anti-E IgM & Anti-E IgG",
    "intervention": "Định lượng đồng thời và liên tục hàng ngày cả 4 dấu ấn sinh học (NS1 tự do, anti-NS1 IgG, anti-E IgM, anti-E IgG) trên cùng một tập bệnh nhân xuyên suốt giai đoạn cấp (ngày 1–9/10) đến hồi phục (ngày 16–45) để đối sánh động học sơ cấp vs thứ cấp và kiểm định tương quan Pearson.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Động học nồng độ & tỷ lệ phát hiện NS1 tự do, tương quan nghịch giữa anti-NS1 IgG và NS1 tự do ở nhiễm thứ cấp (bằng chứng hình thành phức hợp miễn dịch), và độ nhạy cửa sổ chẩn đoán khi phối hợp NS1 + anti-E IgM/IgG.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "NS1 tự do (Sơ cấp vs Thứ cấp): Sơ cấp phát hiện kéo dài đến ngày 9 (tỷ lệ > 80% trong 4 ngày đầu; 100% ngày 1–3 ở DENV-1; đỉnh 7.8 µg/ml ngày 1–4) | Thứ cấp đạt đỉnh 5.5 µg/ml (DENV-2) ngày 3–4 nhưng tỷ lệ phát hiện chỉ 50–63% trong 4 ngày đầu và sụt nhanh về 0% từ ngày 8 | Anti-NS1 IgG: Sơ cấp hầu như vắng mặt (chỉ 1 ca ngày 4, 8% giai đoạn hồi phục); Thứ cấp tăng vọt sớm từ ngày 4 nhờ đáp ứng gợi nhớ và đạt 88% ở giai đoạn hồi phục | Tương quan Pearson (95% CI): Anti-NS1 IgG tăng tỷ lệ nghịch có ý nghĩa thống kê với sự sụt giảm NS1 tự do ở nhiễm thứ cấp (p < 0.05) | Anti-E IgM/IgG: Ở nhiễm thứ cấp, IgM tăng 26.67% (N3) → 78.95% (N4) → ≥ 80%; IgG tăng 6.67% (N3) → ≥ 87% (N5–10) → 100% (hồi phục) | Chiến lược chẩn đoán: Phối hợp NS1 + Anti-E IgM/IgG đạt độ nhạy > 80% xuyên suốt pha cấp và phân định rõ sơ cấp vs thứ cấp.",
    "primaryMetric": {
      "measure": "Prevalence",
      "interventionRate": "NS1 tự do N1–4: Sơ cấp > 80% (DENV-1: 100%, đỉnh 7.8 µg/ml)",
      "controlRate": "Thứ cấp: 50–63% (0% từ ngày 8) • Anti-NS1 IgG hồi phục 88% vs 8%",
      "rawDiffText": "Phối hợp NS1 + Anti-E IgM/IgG đạt độ nhạy > 80% suốt pha cấp | Tương quan nghịch Anti-NS1 IgG vs NS1 tự do ở nhiễm thứ cấp (Pearson p < 0.05)",
      "pValue": "< 0.05"
    },
    "safetyHighlight": "NS1 capture ELISA tiêu chuẩn chỉ đo được NS1 dạng tự do nên dễ 'âm tính giả' từ ngày 4 trở đi ở nhiễm thứ cấp do phức hợp miễn dịch NS1/anti-NS1 IgG che lấp epitope — tuyệt đối không loại trừ Dengue hay xem là bệnh đang thoái lui dựa trên NS1 âm tính đơn độc. Cỡ mẫu nhỏ (51 BN, 14 DHF/DSS) và chưa đo trực tiếp NS1 phân ly từ phức hợp.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "dau-an-sinh-hoc",
      "chan-doan-sot",
      "tien-luong"
    ],
    "tags": [
      "Sci Rep",
      "2025",
      "Dengue",
      "NS1",
      "Anti-NS1 IgG",
      "Immune Complex",
      "Anti-E IgM",
      "Anti-E IgG",
      "OUCRU",
      "Vascular Leakage",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đoàn hệ tiến cứu đầu tiên theo dõi dọc hàng ngày đồng thời 4 dấu ấn (NS1 tự do, anti-NS1 IgG, anti-E IgM, anti-E IgG) trên 303 mẫu huyết thanh từ 51 bệnh nhân tại BV Bệnh Nhiệt đới TP. HCM & OUCRU (Muller et al., Sci Rep 2025). Trong nhiễm thứ cấp, kháng thể anti-NS1 IgG tăng vọt sớm từ ngày 4 nhờ đáp ứng gợi nhớ (đạt 88% hồi phục vs 8% sơ cấp) và tương quan nghịch có ý nghĩa (p < 0.05) với sự sụt giảm đột ngột NS1 tự do (0% từ ngày 8), hé lộ cơ chế hình thành phức hợp miễn dịch NS1/anti-NS1 IgG trùng khớp pha nguy kịch ngày 4–6.",
    "detailedConclusion": "Kết quả NS1 capture ELISA âm tính ở ngày thứ 4 trong bối cảnh nghi nhiễm Dengue thứ cấp KHÔNG đồng nghĩa virus đã sạch hay bệnh đang hồi phục, mà là hệ quả của kháng thể anti-NS1 IgG gắn chặt che lấp epitope NS1 tạo phức hợp miễn dịch — cơ chế trùng khớp với khởi phát thất thoát huyết tương ngày 4–6. Bác sĩ bắt buộc phối hợp bộ xét nghiệm Combo NS1 + anti-E IgM/IgG từ ngày 3–4 trở đi (độ nhạy > 80%) để tránh bỏ sót chẩn đoán và nhập viện theo dõi sát HCT, tiểu cầu, dấu hiệu cảnh báo.",
    "description": "Phân tích chuyên sâu nghiên cứu dọc hàng ngày tại BV Bệnh Nhiệt đới TP. HCM & OUCRU (Muller et al., Sci Rep 2025; 51 BN / 303 mẫu): Anti-NS1 IgG gợi nhớ xuất hiện từ ngày 4 tạo phức hợp miễn dịch làm 'mất tích' NS1 tự do ở nhiễm thứ cấp (p < 0.05); phối hợp NS1 + IgM/IgG giữ độ nhạy > 80%.",
    "keyRecommendations": [
      "Hiểu đúng hiện tượng NS1 âm tính sớm ở nhiễm thứ cấp: Tỷ lệ phát hiện NS1 tự do trong 4 ngày đầu chỉ đạt 50–63% (so với > 80% ở nhiễm sơ cấp và 100% ngày 1–3 ở DENV-1 sơ cấp) và rơi về 0% từ ngày 8 do phức hợp miễn dịch NS1/anti-NS1 IgG che lấp vị trí gắn ELISA.",
      "Nhận diện động học đối lập của anti-NS1 IgG: Kháng thể này hầu như vắng mặt ở nhiễm sơ cấp (8% hồi phục) nhưng xuất hiện sớm từ ngày thứ 4 ở nhiễm thứ cấp (88% hồi phục) và tương quan nghịch có ý nghĩa thống kê với nồng độ NS1 tự do (Pearson p < 0.05).",
      "Bắt buộc dùng bộ xét nghiệm phối hợp (Combo NS1 + Anti-E IgM/IgG): Ở nhiễm thứ cấp, anti-E IgM nhảy vọt lên 78.95% ở ngày 4 và anti-E IgG đạt ≥ 87% từ ngày 5–10; kết hợp cùng NS1 giúp bao phủ toàn bộ cửa sổ pha cấp với độ nhạy > 80% và phân biệt rõ sơ cấp vs thứ cấp.",
      "Cảnh giác cao độ trong cửa sổ ngày 4–6: Sự xuất hiện anti-NS1 IgG và lắng đọng phức hợp miễn dịch NS1/anti-NS1 IgG trùng khớp giai đoạn nguy kịch, thúc đẩy kích hoạt bổ thể, rối loạn nội mô và thất thoát huyết tương."
    ],
    "clinicalPearls": [
      "Đừng bao giờ loại trừ sốt xuất huyết Dengue hay cho bệnh nhân về nhà chỉ vì 'NS1 ngày 4 âm tính' — đặc biệt ở bệnh nhân từng mắc Dengue trước đây: chính sự 'mất tích' nhanh của NS1 tự do lại là tín hiệu gián tiếp của đáp ứng miễn dịch gợi nhớ mạnh đang tạo phức hợp miễn dịch.",
      "Cơ chế kỹ thuật cốt lõi: Xét nghiệm NS1 capture ELISA tiêu chuẩn chỉ bắt được phân tử NS1 tự do lưu hành (free NS1); khi anti-NS1 IgG bám kín epitope, NS1 vẫn tồn tại trong máu dưới dạng phức hợp miễn dịch nhưng 'tàng hình' trước que test/ELISA thường.",
      "Động học anti-E IgG là chìa khóa phân định nhanh sơ cấp vs thứ cấp tại giường: ngày 5–10 nhiễm thứ cấp có anti-E IgG ≥ 87% (100% hồi phục), trong khi nhiễm sơ cấp chỉ đạt 19% vào ngày 6.",
      "Ranh giới bằng chứng cần nhớ: Vì kỹ thuật chưa đo trực tiếp NS1 sau phân ly phức hợp (immune-complex-dissociated NS1) và cỡ mẫu còn nhỏ (51 BN, 14 DHF/DSS), bằng chứng về quan hệ nhân quả trực tiếp giữa chuẩn độ phức hợp và độ nặng sốc vẫn cần xác nhận thêm trên đoàn hệ lớn hơn."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Vai Trò Độc Tố Virus NS1",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Đoàn Hệ Dọc OUCRU (303 Mẫu) & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Động Học 4 Dấu Ấn, Phức Hợp Miễn Dịch & Combo Test",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-29"
  },
  {
    "id": "2025-virulence-dengue-antiviral-immunomodulatory-platelet-sr",
    "slug": "2025-virulence-dengue-antiviral-immunomodulatory-platelet-sr",
    "code": "STUDY-2025-VIRULENCE-DENGUE-THERAPEUTICS-SR",
    "trialAcronym": "DENGUE-RX SR",
    "title": "Virulence 2025: Hiệu Quả Của Thuốc Kháng Virus, Điều Hòa Miễn Dịch Và Tăng Tiểu Cầu Trong Điều Trị Sốt Xuất Huyết Dengue Người Lớn — Tổng Quan Hệ Thống PRISMA",
    "titleEn": "Effectiveness of antiviral, immunomodulatory and platelet-enhancing agents for treatment of dengue infection: A systematic review",
    "authors": "D. G. A. Mersha, F. Duijff, T. Langerak, M. S. Hakim, B. Martina, M. Goeijenbier, V. A. S. H. Dalm, S. F. L. van Lelyveld, E. C. M. van Gorp",
    "journal": "Virulence",
    "organization": "Virulence / Erasmus MC Rotterdam (Hà Lan) — PRISMA Systematic Review",
    "year": 2025,
    "doi": "10.1080/21505594.2025.2587491",
    "sourceUrl": "https://doi.org/10.1080/21505594.2025.2587491",
    "file": "2025-virulence-dengue-antiviral-immunomodulatory-platelet-sr.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "dengue-antiviral-therapy",
      "dengue-thrombocytopenia",
      "length-of-stay",
      "severe-dengue-prognosis"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "A97.2",
      "D69.6"
    ],
    "design": "systematic-review",
    "phase": "PRISMA Systematic Review (26 Clinical Studies: 22 RCTs + 4 Observational)",
    "blinding": "mixed",
    "centerScope": "multicenter-intl",
    "hypothesisType": "therapeutic-evidence-synthesis",
    "sampleSize": null,
    "followUpDuration": "Tìm kiếm 4 CSDL từ khởi tạo đến 02/09/2024 • 26 nghiên cứu (2009–2024) tại Châu Á & Mỹ La-tinh",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "adults-pooled",
      "asian-cohort",
      "endemic-population"
    ],
    "population": "26 nghiên cứu lâm sàng (22 thử nghiệm đối chứng ngẫu nhiên RCTs và 4 nghiên cứu quan sát; giai đoạn 2009–2024 tại Châu Á và Mỹ La-tinh) trên bệnh nhân người lớn nhiễm DENV xác định (PCR, IgM hoặc NS1); loại trừ nghiên cứu thuần nhi khoa, cỡ mẫu < 25 bệnh nhân và các can thiệp hỗ trợ thuần túy (bù dịch, truyền tiểu cầu, vitamin).",
    "interventionClass": "antiviral-immunomodulatory",
    "drug": "Doxycycline ± Carica papaya, Ivermectin, Celgosivir, Balapiravir, Chloroquine, Lovastatin, Oseltamivir, Ganjhuvirr, Propoelix™, Corticosteroids, Rupatadine, Montelukast, Eltrombopag, Anti-D, rhIL-11",
    "intervention": "Tổng hợp hệ thống 3 nhóm can thiệp dược lý (kháng virus/kháng khuẩn/thảo dược, điều hòa miễn dịch và kích thích tạo tiểu cầu) đánh giá trên 2 tiêu chí chính (thời gian nằm viện, phục hồi tiểu cầu) và 3 tiêu chí phụ (IL-6, thời gian thải sạch NS1, giảm tải lượng virus VLR), thẩm định bằng Cochrane RoB 2.0 và ROBINS-I.",
    "comparatorType": "placebo-or-standard",
    "primaryEndpointCategory": "clinical-recovery",
    "primaryEndpoint": "Tiêu chí chính: Thời gian nằm viện (10 nghiên cứu) và sự cải thiện số lượng tiểu cầu (16 nghiên cứu); Tiêu chí phụ: Nồng độ IL-6 (4 nghiên cứu), thời gian thải sạch NS1 (4 nghiên cứu) và giảm tải lượng virus theo log (VLR — 2 nghiên cứu).",
    "outcomeDirection": "mixed-coprimary",
    "impactVerdict": "practice-informing",
    "keyResults": "Doxycycline + Carica papaya: Rút ngắn nằm viện còn 7,3 ngày vs 8,2 ngày Doxy đơn độc (p < 0,01) vs 9,1 ngày chứng (p = 0,01) và tăng tiểu cầu N7 +145,1 × 10⁹/L (cuối 179,3 ± 26,8) vs +104,7 vs +66,0 (p = 0,04) | Ganjhuvirr: LOS 3,65 ± 0,97 vs 6,20 ± 0,98 ngày (p < 0,01) • Propoelix™: 4,69 vs 5,46 ngày (p < 0,05) | Rupatadine (chẹn PAF): PLT N7 129,77 vs 103,20 × 10⁹/L (p = 0,01) | Eltrombopag (25–50 mg/ngày): PLT N7 332–371 vs 194 × 10⁹/L (p < 0,001) • Anti-D/rhIL-11 tăng PLT sau 12–24h | Ivermectin: KHÔNG giảm LOS/VLR (−2,38 vs −2,45 log10/ngày) nhưng rút ngắn thải sạch NS1 còn 71,5h vs 95,8h (p < 0,05) | Corticosteroids toàn thân (Dexamethasone, Prednisolone): THẤT BẠI hoàn toàn trên tiểu cầu & NS1 | RoB 2.0 trên 22 RCTs: chỉ 4 thấp (18,2%), 7 trung bình (31,8%) và 11 nguy cơ sai lệch cao (50,0%).",
    "primaryMetric": {
      "measure": "MD",
      "interventionRate": "Doxy + Carica papaya: LOS 7,3 ngày • PLT N7 +145,1 × 10⁹/L | Eltrombopag: 332–371 × 10⁹/L",
      "controlRate": "Đối chứng: LOS 9,1 ngày • PLT N7 +66,0 × 10⁹/L | Eltrombopag chứng: 194 × 10⁹/L",
      "rawDiffText": "Doxy + Carica papaya giảm 1,8 ngày nằm viện (p = 0,01) & tăng PLT (p = 0,04) | Rupatadine: PLT N7 129,77 vs 103,20 (p = 0,01) | Steroid: Vô hiệu | 11/22 RCTs High RoB",
      "pValue": "< 0,01 đến 0,04 (chỉ số thay thế) • NS (Steroids, Celgosivir, VLR)"
    },
    "safetyHighlight": "11/22 RCTs (50%) có nguy cơ sai lệch cao theo Cochrane RoB 2.0, chủ yếu đánh giá tiêu chí thay thế (số lượng tiểu cầu) thay vì kết cục lâm sàng cứng (xuất huyết nặng, thoát huyết tương, tử vong). Corticosteroids toàn thân hoàn toàn vô hiệu; hiện chưa có thuốc điều trị đặc hiệu nào đủ chuẩn đưa vào phác đồ quốc tế.",
    "robOverall": "high",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "khang-virus-dengue",
      "corticoid-dengue",
      "giam-tieu-cau",
      "tong-quan-prisma"
    ],
    "tags": [
      "Virulence",
      "2025",
      "Dengue",
      "Systematic Review",
      "PRISMA",
      "Doxycycline",
      "Carica papaya",
      "Rupatadine",
      "Ivermectin",
      "Eltrombopag",
      "Corticosteroids",
      "RoB 2.0",
      "Evidence-Based Medicine"
    ],
    "summary": "Bài tổng quan hệ thống tuân thủ PRISMA của Mersha và cộng sự (Virulence 2025; 26 nghiên cứu gồm 22 RCTs và 4 nghiên cứu quan sát ở người lớn, loại trừ thuần nhi khoa và cỡ mẫu < 25) đánh giá toàn diện 3 nhóm thuốc kháng virus, điều hòa miễn dịch và kích thích tạo tiểu cầu trong Dengue. Dù phối hợp Doxycycline + Carica papaya (LOS 7,3 vs 9,1 ngày; PLT N7 +145,1 × 10⁹/L), Rupatadine (PLT 129,77 vs 103,20) và Eltrombopag cải thiện các chỉ số thay thế, việc 50% RCTs có nguy cơ sai lệch cao, thiếu kết cục lâm sàng cứng và thất bại hoàn toàn của Corticosteroids khẳng định bù dịch theo WHO vẫn là nền tảng cốt lõi.",
    "detailedConclusion": "Hiện chưa có bất kỳ liệu pháp dược lý đặc hiệu nào đủ chất lượng bằng chứng để khuyến cáo thường quy trong điều trị sốt xuất huyết Dengue người lớn. Tuyệt đối không sử dụng Corticosteroids toàn thân (Dexamethasone, Prednisolone) vì đã chứng minh vô hiệu; không lạm dụng chất kích thích tiểu cầu đắt tiền (Eltrombopag, rhIL-11) khi chưa chứng minh giảm xuất huyết thực tế; và bám sát theo dõi dấu hiệu cảnh báo cùng bù dịch chuẩn WHO.",
    "description": "Tổng quan hệ thống PRISMA của Mersha et al. (Virulence 2025; 26 nghiên cứu: 22 RCTs + 4 quan sát): Doxycycline + Carica papaya, Rupatadine và Eltrombopag cải thiện chỉ số thay thế, Corticosteroids thất bại hoàn toàn, nhưng 11/22 RCTs có RoB cao nên chưa có thuốc đặc hiệu chuẩn.",
    "keyRecommendations": [
      "Tuyệt đối KHÔNG chỉ định Corticosteroids đường toàn thân (Dexamethasone liều thấp/cao, Prednisolone): Các thử nghiệm RCT khẳng định thuốc hoàn toàn không làm tăng tiểu cầu hay rút ngắn thời gian thải sạch kháng nguyên NS1.",
      "Các tín hiệu hứa hẹn nhất trên chỉ số thay thế thuộc về phối hợp Doxycycline + Carica papaya (rút ngắn nằm viện 7,3 vs 9,1 ngày, p = 0,01; tiểu cầu ngày 7 tăng +145,1 vs +66,0 × 10⁹/L, p = 0,04; giảm IL-6) và thuốc chẹn thụ thể PAF Rupatadine (tiểu cầu ngày 7 đạt 129,77 vs 103,20 × 10⁹/L, p = 0,01).",
      "Ivermectin rút ngắn thời gian thải sạch NS1 (71,5 vs 95,8 giờ; p < 0,05) nhưng KHÔNG rút ngắn thời gian nằm viện hay giảm tải lượng virus VLR (−2,38 vs −2,45 log10 copies/mL/ngày); Celgosivir, Lovastatin và Carica papaya đơn độc đều không giảm nằm viện.",
      "Thận trọng với chất lượng bằng chứng gốc: Chỉ 4/22 RCTs đạt nguy cơ sai lệch thấp theo Cochrane RoB 2.0 (11/22 RCTs có nguy cơ sai lệch cao) và hầu hết chưa đánh giá kết cục lâm sàng cứng — do đó bù dịch và theo dõi sát theo WHO vẫn là phác đồ bắt buộc."
    ],
    "clinicalPearls": [
      "Cơ chế cộng hưởng Doxycycline + Carica papaya: Doxycycline vừa ức chế nhân lên DENV vừa ức chế men metalloproteinase MMP-9 và giảm IL-6 huyết thanh, trong khi hoạt chất Carpaine trong lá đu đủ kích thích sản sinh thrombopoietin (TPO).",
      "Bẫy 'điều trị con số tiểu cầu' (Treating the number): Eltrombopag (332–371 vs 194 × 10⁹/L; p < 0,001), Anti-D và rhIL-11 đẩy tiểu cầu tăng vọt nhanh chóng nhưng chi phí rất cao và chưa chứng minh làm giảm nguy cơ xuất huyết thực sự trên lâm sàng.",
      "Lý giải thất bại của thuốc kháng virus kinh điển (Celgosivir, Balapiravir, Ivermectin trên VLR): Cửa sổ điều trị trễ (Delayed Treatment Window) — tải lượng DENV giảm tự nhiên rất nhanh ngay sau 2 ngày đầu khởi phát, nên nhập viện vào ngày 3–4 đã qua mất thời điểm vàng kháng virus.",
      "Không hoảng loạn trước mức tiểu cầu 42 × 10⁹/L đơn độc ở ngày 3 khi chưa có xuất huyết hay dấu hiệu cảnh báo; tuyệt đối không truyền tiểu cầu dự phòng và cần giải thích rõ cho gia đình bệnh nhân về bằng chứng EBM."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh Toàn Cầu & Khoảng Trống Thuốc Đặc Hiệu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế PRISMA, 3 Nhóm Can Thiệp & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Hiệu Quả Theo 3 Nhóm Thuốc & Biểu Đồ So Sánh",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật, Cochrane RoB 2.0 & Cửa Sổ Trễ",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-02"
  },
  {
    "id": "2024-medicine-lactate-bicarbonate-ratio-pediatric-dss",
    "slug": "2024-medicine-lactate-bicarbonate-ratio-pediatric-dss",
    "code": "STUDY-2024-MEDICINE-LB-RATIO-DSS",
    "trialAcronym": "NHI DONG 2 DSS",
    "title": "Medicine (Baltimore) 2024: Giá Trị Tiên Lượng Tử Vong 28 Ngày Của Tỷ Lệ Lactate/Bicarbonate (L/B Ratio) Và Lactate Ở Trẻ Em Sốc Sốt Xuất Huyết Dengue Tại PICU",
    "titleEn": "Prognostic values of serum lactate-to-bicarbonate ratio and lactate for predicting 28-day in-hospital mortality in children with dengue shock syndrome",
    "authors": "T. Nguyen Tat, N. Vo Hoang-Thien, D. Nguyen Tat, P. H. Nguyen, L. T. Ho, D. H. Doan, D. T. Phan, Y. N.-H. Duong, T. H. Nguyen, T. K. Nguyen, H. T.-T. Dinh, T. T.-D. Dinh, A. T.-M. Pham, V. Do Chau, T. H. Trinh, L. Vo Thanh",
    "journal": "Medicine (Baltimore)",
    "organization": "Medicine (Baltimore) / Bệnh viện Nhi Đồng 2 (TP. Hồ Chí Minh, Việt Nam)",
    "year": 2024,
    "doi": "10.1097/MD.0000000000038000",
    "sourceUrl": "https://doi.org/10.1097/MD.0000000000038000",
    "file": "2024-medicine-lactate-bicarbonate-ratio-pediatric-dss.mdx",
    "specialty": "pedia",
    "specialty2": "icu",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "severe-dengue-prognosis",
      "mortality-28d",
      "mortality"
    ],
    "icd10": [
      "A97.2",
      "E87.2",
      "K72.0"
    ],
    "design": "retrospective-cohort",
    "phase": "Single-Center Retrospective PICU Cohort with LASSO & Bootstrap Validation (n = 500)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "prognostic-model-calibration",
    "sampleSize": 492,
    "followUpDuration": "Sàng lọc 01/2013–2022 (1.994 trẻ DSS) • Đo trong 24h đầu nhập PICU • Kết cục tử vong nội viện 28 ngày",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "pediatric-adolescent",
      "asian-cohort",
      "endemic-population"
    ],
    "population": "492 trẻ em bị Sốt xuất huyết Dengue có sốc (DSS) có đủ dữ liệu Lactate và Bicarbonate (từ 1.994 trẻ DSS được sàng lọc; tỷ lệ 24.7%) nhập Khoa Hồi sức Tích cực Nhi (PICU) Bệnh viện Nhi Đồng 2 (TP. Hồ Chí Minh, Việt Nam) giai đoạn 01/2013–giữa 2022 (HĐĐĐ số 391/BVNĐ2). Tuổi trung vị 7.6 tuổi (IQR 5–10); nữ 51.6%; sốc còn bù 87% (428/492), sốc mất bù 13% (64/492); xuất huyết nặng 13.6%; thở máy 24.2%; PALF 8.7%.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Tỷ lệ Lactate/Bicarbonate (L/B ratio), Lactate máu, Bicarbonate (HCO₃⁻), Chỉ số vận mạch VIS, Mô hình LASSO + Bootstrap",
    "intervention": "Đo lường Lactate huyết thanh, Bicarbonate (HCO₃⁻) và tính toán tỷ lệ L/B ratio trong 24 giờ đầu nhập PICU; xây dựng và thẩm định nội bộ (LASSO, AIC, Bootstrap n = 500) 3 mô hình tiên lượng tử vong 28 ngày: Lâm sàng thuần túy vs Lâm sàng + Lactate vs Lâm sàng + L/B ratio.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "mortality",
    "primaryEndpoint": "Tỷ lệ tử vong nội viện trong vòng 28 ngày (28-day in-hospital mortality) ở trẻ em sốc Dengue nhập PICU; hiệu năng phân tách (ROC AUC, C-statistic), Brier score và độ hiệu chỉnh mô hình (calibration slope).",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Tử vong nội viện 28 ngày: 5.3% (26/492 ca) | Hiệu năng đơn lẻ: Lactate máu đạt AUC 0.876 (95% CI 0.807–0.944; cut-off ≥ 4.2 mmol/L: Sens 73.1%, Spec 86.7%, Youden 0.60); Tỷ lệ L/B ratio đạt AUC tương đương 0.867 (0.800–0.934; cut-off ≥ 0.25: Sens 73.0%, Spec 83.1%, Youden 0.56); Bicarbonate đơn độc kém rõ rệt (AUC 0.672; 0.567–0.777) | Đa biến độc lập: VIS > 30 (aOR 36.2; 95% CI 10.7–122.3; p < 0.001; OR 31.3 trong mô hình phối hợp), Xuất huyết nặng (aOR 4.14; 1.25–13.7; p = 0.02), Tổng thể tích dịch truyền chuẩn hóa căn bậc hai (aOR 1.18; 1.04–1.34; p = 0.01), L/B ratio ≥ 0.25 (aOR 8.66; 1.96–38.3; p < 0.01), Lactate (aOR 1.35; 1.15–1.58; p < 0.001) | Thẩm định Bootstrap 500 lần: Mô hình lâm sàng thuần túy (C-stat 0.946) có đường cong hiệu chỉnh rất kém; bổ sung L/B ratio đạt C-stat 0.924, Brier 0.029 và ĐƯỜNG CONG HIỆU CHỈNH TỐI ƯU NHẤT.",
    "primaryMetric": {
      "measure": "aOR",
      "interventionRate": "L/B ratio ≥ 0.25: AUC 0.867 (Sens 73.0% / Spec 83.1%)",
      "controlRate": "Lactate ≥ 4.2 mmol/L: AUC 0.876 • HCO₃⁻: AUC 0.672",
      "effectEstimate": 8.66,
      "ciLower": 1.96,
      "ciUpper": 38.3,
      "rawDiffText": "Tử vong 28d (5.3%, 26/492): L/B ≥ 0.25 aOR 8.66 (95% CI 1.96–38.3; p < 0.01) | VIS > 30 aOR 36.2 | Bootstrap C-stat 0.924, Brier 0.029, hiệu chỉnh tối ưu",
      "pValue": "< 0.01"
    },
    "safetyHighlight": "Đoàn hệ hồi cứu đơn trung tâm tại Bệnh viện Nhi Đồng 2 với tỷ lệ thiếu dữ liệu cao (chỉ 492/1.994 trẻ [24.7%] có đủ cặp Lactate & Bicarbonate — tiềm ẩn sai lệch chọn lọc), chưa có đoàn hệ thẩm định độc lập bên ngoài và mới đánh giá mốc tĩnh 24 giờ đầu (chưa đo động học thải trừ Lactate).",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "dau-an-sinh-hoc",
      "tien-luong"
    ],
    "tags": [
      "Medicine (Baltimore)",
      "2024",
      "Dengue Shock Syndrome",
      "DSS",
      "PICU",
      "Lactate",
      "Bicarbonate",
      "L/B Ratio",
      "VIS",
      "PALF",
      "LASSO",
      "Bootstrap",
      "Bệnh viện Nhi Đồng 2",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đầu tiên trên thế giới đánh giá tỷ lệ Lactate/Bicarbonate (L/B ratio) ở trẻ sốc sốt xuất huyết Dengue (N = 492 trẻ tại PICU Bệnh viện Nhi Đồng 2, TP. HCM; tử vong 28 ngày 5.3%). Cả Lactate ≥ 4.2 mmol/L (AUC 0.876) và L/B ratio ≥ 0.25 (AUC 0.867; aOR 8.66) đều vượt trội Bicarbonate đơn độc (AUC 0.672). Quan trọng nhất, qua thẩm định Bootstrap 500 lần, kết hợp L/B ratio với các yếu tố lâm sàng (VIS > 30, xuất huyết nặng, tổng dịch truyền) mang lại đường cong hiệu chỉnh (calibration) tối ưu nhất (C-stat 0.924, Brier 0.029).",
    "detailedConclusion": "Đưa tỷ lệ L/B ratio (ngưỡng ≥ 0.25) cùng Lactate máu (ngưỡng ≥ 4.2 mmol/L) vào bảng kiểm đánh giá bắt buộc tại giường trong 24 giờ đầu nhập PICU cho mọi trẻ sốc Dengue. Khi L/B ratio ≥ 0.25 đi kèm VIS > 30, xuất huyết nặng và thể tích dịch truyền lớn, trẻ thuộc nhóm nguy cơ tử vong 28 ngày cực cao — đòi hỏi tối ưu hóa tức thì vận mạch, siết chặt kiểm soát quá tải dịch phòng ARDS, dự trù chế phẩm máu và hỗ trợ chức năng gan phòng ngừa PALF/suy đa cơ quan.",
    "description": "Phân tích chuyên sâu nghiên cứu đoàn hệ PICU Bệnh viện Nhi Đồng 2 (Nguyen Tat et al., Medicine 2024; N = 492 trẻ DSS): Tỷ lệ Lactate/Bicarbonate ≥ 0.25 đạt AUC 0.867, aOR 8.66 dự báo tử vong 28 ngày và khắc phục lỗi hiệu chỉnh nghiêm trọng của mô hình lâm sàng thuần túy.",
    "keyRecommendations": [
      "Đánh giá bắt buộc trong 24 giờ đầu nhập PICU: Lactate máu (ngưỡng tối ưu ≥ 4.2 mmol/L; AUC 0.876; Sens 73.1%; Spec 86.7%) và Tỷ lệ L/B ratio (ngưỡng tối ưu ≥ 0.25; AUC 0.867; Sens 73.0%; Spec 83.1%) đều tiên lượng tử vong 28 ngày vượt trội so với Bicarbonate đơn độc (AUC 0.672).",
      "Ba yếu tố lâm sàng độc lập nguy hiểm nhất tại PICU: Chỉ số vận mạch VIS > 30 (aOR = 36.2; 95% CI: 10.7–122.3; p < 0.001), xuất huyết nghiêm trọng (aOR = 4.14; p = 0.02) và tổng thể tích dịch truyền tích lũy chuẩn hóa căn bậc hai (aOR = 1.18; p = 0.01).",
      "Lợi thế đắt giá của L/B ratio là tối ưu hóa độ hiệu chỉnh mô hình (Calibration): Mô hình lâm sàng thuần túy (C-stat 0.946) bị lệch hiệu chỉnh rất kém; bổ sung L/B ratio ≥ 0.25 (aOR = 8.66; p < 0.01) giữ C-stat 0.924, Brier 0.029 và tạo đường cong hiệu chỉnh sát thực tế nhất.",
      "Phiên giải thận trọng với giới hạn dữ liệu: Chỉ 24.7% (492/1.994) trẻ DSS có đủ xét nghiệm Lactate/Bicarbonate, thiếu đoàn hệ thẩm định ngoài và chưa đánh giá động học thanh thải Lactate theo thời gian."
    ],
    "clinicalPearls": [
      "Hiểu trục sinh lý bệnh đa cơ quan Gan – Phổi – Thận của L/B ratio: Tổn thương gan do Dengue làm giảm thanh thải Lactate, trong khi suy hô hấp và giảm tưới máu thận làm cạn kiệt Bicarbonate — tích hợp thành chỉ số L/B ratio phản ánh đồng thời độ nặng đa tạng.",
      "Cảnh giác với 'cái bẫy C-statistic cao nhưng calibration kém': Một mô hình chỉ gồm dấu hiệu lâm sàng (VIS, xuất huyết, dịch truyền) có C-statistic tới 0.946 vẫn có thể tiên đoán sai lệch xác suất tử vong thực tế nếu thiếu dấu ấn sinh học toan chuyển hóa/tưới máu như L/B ratio.",
      "Chỉ số vận mạch VIS > 30 là cờ đỏ mạnh nhất trong toàn bộ đoàn hệ (tăng nguy cơ tử vong 31.3–36.2 lần), cần song hành quản lý chặt chẽ bilan dịch truyền tích lũy để tránh ARDS và hỗ trợ gan sớm ngăn tiến triển PALF.",
      "Tại giường PICU, phép chia tức thì L/B ratio = Lactate (mmol/L) ÷ HCO₃⁻ (mEq/L) không tốn thêm bất kỳ chi phí nào từ khí máu động mạch và ngay lập tức phát tín hiệu báo động khi ≥ 0.25."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng PICU",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh DSS & Trục Sinh Lý Bệnh Gan–Phổi–Thận",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Đoàn Hệ Nhi Đồng 2 (N = 492) & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: ROC AUC, Hồi Quy LASSO & Hiệu Chỉnh Bootstrap",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-29"
  },
  {
    "id": "2024-scirep-crp-pct-saa-bioscore-trauma-sepsis",
    "slug": "2024-scirep-crp-pct-saa-bioscore-trauma-sepsis",
    "code": "STUDY-2024-SCIREP-BIOSCORE-SEPSIS",
    "trialAcronym": "BIOSCORE TRAUMA",
    "title": "Scientific Reports 2024: Bảng Chỉ Dấu Sinh Học Đa Thông Số CRP, PCT & SAA (Bioscore) Dự Báo Sớm Nhiễm Khuẩn Huyết Sau Chấn Thương Nặng",
    "titleEn": "A biomarker panel of C-reactive protein, procalcitonin and serum amyloid A is a predictor of sepsis in severe trauma patients",
    "authors": "M. Li, Y. J. Qin, X. L. Zhang, C. H. Zhang, R. J. Ci, W. Chen, D. Z. Hu, S. M. Dong",
    "journal": "Sci Rep",
    "organization": "Scientific Reports / Third Hospital of Hebei Medical University (Trung Quốc)",
    "year": 2024,
    "doi": "10.1038/s41598-024-51414-y",
    "sourceUrl": "https://doi.org/10.1038/s41598-024-51414-y",
    "file": "2024-scirep-crp-pct-saa-bioscore-trauma-sepsis.mdx",
    "specialty": "icu",
    "specialty2": "infect",
    "conditionKey": "sepsis",
    "problemLabels": [
      "post-traumatic-sepsis",
      "multimarker-bioscore",
      "sterile-sirs-vs-sepsis",
      "bacterial-vs-noninfectious",
      "mortality"
    ],
    "icd10": [
      "A41.9",
      "T07",
      "R65.20"
    ],
    "design": "diagnostic-accuracy",
    "phase": "Prospective Observational Diagnostic Cohort",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "diagnostic-discrimination",
    "sampleSize": 100,
    "followUpDuration": "16 tháng thu tuyển (08/2021–11/2022) • Lấy máu 8 giờ sáng hằng ngày (5 mốc cắt ngang)",
    "asianData": true,
    "populationTags": [
      "icu-adults",
      "severe-trauma",
      "asian-cohort",
      "adults"
    ],
    "population": "100 bệnh nhân đa chấn thương nặng người lớn (≥ 18 tuổi, ISS ≥ 16) nhập Khoa Hồi sức Tích cực Cấp cứu (EICU) Bệnh viện Số 3, Đại học Y Hà Bắc (Trung Quốc); loại trừ thai kỳ, dùng corticoid/ức chế miễn dịch mạn, ngưng tuần hoàn và DNR. Gồm 52 ca nhiễm khuẩn huyết xác nhận vi khuẩn theo Sepsis-3 và 48 ca đối chứng.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Bioscore (SAA + CRP + PCT), Interleukin-6 (IL-6), POCT Immunofluorescence / ELISA",
    "intervention": "Định lượng đồng thời huyết tương 4 chỉ dấu (SAA, CRP, PCT, IL-6) bằng miễn dịch huỳnh quang khô/ELISA tại 5 mốc cắt ngang và xây dựng thuật toán đa biến Bioscore = -4.760 + 0.007 × SAA + 0.004 × CRP + 0.102 × PCT (chuyển đổi xác suất logistic, ngưỡng cắt 0.28).",
    "comparatorType": "crp-wbc-standard",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Hiệu năng phân định chẩn đoán sớm nhiễm khuẩn huyết sau chấn thương (ROC AUC, độ nhạy, độ đặc hiệu) và giá trị dự báo độc lập trong hồi quy đa biến (so với từng chỉ dấu đơn lẻ CRP, PCT, SAA, IL-6 và thang điểm ISS, SOFA, APACHE II).",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Bioscore (SAA + CRP + PCT) đạt AUC 0.89 (95% CI 0.82–0.95; P < 0.001), cut-off 0.28 cho độ nhạy 77% & độ đặc hiệu 90% — vượt trội hoàn toàn từng chỉ dấu đơn lẻ: CRP (AUC 0.82; cut-off 270.84 mg/L; Sens 71% / Spec 90%), PCT (AUC 0.77; cut-off 7.27 ng/mL; Sens 60% / Spec 92%), SAA (AUC 0.75; cut-off 319.70 mg/L; Sens 79% / Spec 73%) và IL-6 (AUC 0.75; bị loại ở đa biến P = 0.238) | 3 yếu tố nguy cơ độc lập duy nhất: Bioscore (OR 3.067; P = 0.021), ISS (OR 1.265; P = 0.004), SOFA (OR 1.184; P = 0.043) | Tử vong nhóm nhiễm khuẩn huyết cao gấp > 2.3 lần (44.2% vs 18.8%; P = 0.006).",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "Bioscore AUC 0.89 (Sens 77% / Spec 90%)",
      "controlRate": "Đơn lẻ: CRP 0.82 • PCT 0.77 • SAA 0.75 • IL-6 0.75",
      "rawDiffText": "AUC Bioscore = 0.89 (95% CI 0.82–0.95; P < 0.001) | aOR Bioscore = 3.067 (95% CI 1.187–7.925; P = 0.021)",
      "pValue": "< 0.001"
    },
    "safetyHighlight": "Cỡ mẫu đơn trung tâm nhỏ (N = 100), phân tích trên 5 mốc cắt ngang cố định và chưa có quần thể thẩm định ngoài; chỉ áp dụng cho quần thể nhiễm khuẩn huyết sau chấn thương nặng (ISS ≥ 16), không tự động ngoại suy sang sepsis nội khoa hay hậu phẫu chương trình.",
    "robOverall": "some-concerns",
    "gradeCertainty": "moderate",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dau-an-sinh-hoc",
      "sepsis",
      "da-chan-thuong",
      "bioscore-saa-crp-pct",
      "poct-icu"
    ],
    "tags": [
      "Sci Rep",
      "2024",
      "Bioscore",
      "CRP",
      "PCT",
      "SAA",
      "IL-6",
      "Polytrauma",
      "Sepsis-3",
      "EICU",
      "POCT",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu quan sát tiến cứu trên 100 bệnh nhân đa chấn thương nặng (ISS ≥ 16) tại EICU chứng minh mô hình đa chỉ dấu Bioscore (phối hợp SAA, CRP và PCT) đạt AUC 0.89 (độ nhạy 77%, độ đặc hiệu 90% tại ngưỡng 0.28), vượt trội rõ rệt so với từng chỉ dấu đơn lẻ. Trong hồi quy đa biến toàn diện, chỉ có 3 yếu tố dự báo độc lập nhiễm khuẩn huyết sau chấn thương là Bioscore (OR 3.067), ISS (OR 1.265) và SOFA (OR 1.184).",
    "detailedConclusion": "Ở bệnh nhân đa chấn thương nặng (ISS ≥ 16) xuất hiện sốt và đáp ứng viêm tại EICU, không nên dựa vào một chỉ dấu đơn lẻ để phân định SIRS vô khuẩn hay nhiễm khuẩn huyết. Thang điểm phối hợp Bioscore (SAA + CRP + PCT; cut-off 0.28; AUC 0.89; Spec 90%) kết hợp đánh giá ISS và SOFA tạo bằng chứng tin cậy giúp kích hoạt sớm gói điều trị nhiễm khuẩn huyết và kháng sinh phổ rộng mà không chờ 48–72 giờ cấy máu, đồng thời mở ra hướng triển khai POCT trả kết quả trong 30–60 phút tại giường.",
    "description": "Phân tích chuyên sâu nghiên cứu của Li et al. (Scientific Reports 2024, N = 100): Mô hình đa chỉ dấu Bioscore phối hợp SAA + CRP + PCT đạt AUC 0.89 (độ đặc hiệu 90%, OR 3.067) giúp phân biệt sớm nhiễm khuẩn huyết sau đa chấn thương nặng với SIRS vô khuẩn tại EICU.",
    "keyRecommendations": [
      "Mô hình đa chỉ dấu Bioscore = -4.760 + 0.007 × SAA + 0.004 × CRP + 0.102 × PCT (chuyển đổi xác suất logistic, ngưỡng cắt 0.28) đạt AUC 0.89 (95% CI 0.82–0.95; P < 0.001), độ nhạy 77% và độ đặc hiệu 90% trong dự báo sớm nhiễm khuẩn huyết sau chấn thương nặng.",
      "Ba chỉ dấu tạo sức mạnh hiệp đồng bổ trợ: SAA tăng rất nhanh và đạt độ nhạy đơn lẻ cao nhất (79%, cut-off 319.70 mg/L), CRP đạt AUC đơn lẻ cao nhất (0.82, cut-off 270.84 mg/L) và PCT đạt độ đặc hiệu cao nhất (92%, cut-off 7.27 ng/mL); trong khi IL-6 mất ý nghĩa thống kê ở mô hình đa biến (P = 0.238).",
      "Hồi quy logistic đa biến toàn diện xác nhận đúng 3 yếu tố dự báo độc lập: Bioscore (OR 3.067; P = 0.021), ISS (OR 1.265; P = 0.004) và SOFA (OR 1.184; P = 0.043) — chứng minh SOFA vượt trội APACHE II trong tiên lượng sepsis ở quần thể chấn thương.",
      "Nhiễm khuẩn huyết sau đa chấn thương làm tăng vọt tử vong EICU (44.2% vs 18.8%; P = 0.006) và kéo dài gấp gần đôi thời gian nằm ICU (21.0 vs 11.5 ngày; P = 0.002), với ổ nhiễm phổ biến nhất là đường hô hấp (35%) và dòng máu (23%)."
    ],
    "clinicalPearls": [
      "Không tồn tại 'viên đạn thần kỳ' (magic bullet) đơn lẻ ở bệnh nhân đa chấn thương vì bản thân dập mô và tụ máu đã đẩy CRP/PCT tăng nền; phối hợp 3 trục sinh học SAA (nhạy sớm) + CRP (pha cấp toàn thân) + PCT (đặc hiệu vi khuẩn) giúp phá vỡ vùng xám sterile SIRS vs Sepsis.",
      "Nhớ bước chuyển đổi logistic khi tính Bioscore tại giường: giá trị tuyến tính Raw Score = -4.760 + 0.007(SAA) + 0.004(CRP) + 0.102(PCT) phải quy đổi sang xác suất P = 1 / (1 + e^(-Raw Score)) rồi mới đối chiếu với ngưỡng cắt 0.28.",
      "Khi Bioscore > 0.28 ở bệnh nhân đa chấn thương nặng tại EICU, phổ kháng sinh kinh nghiệm cần bao phủ ngay trực khuẩn Gram âm đường hô hấp và tụ cầu (K. pneumoniae, P. aeruginosa, A. baumannii, S. aureus, E. coli) thay vì chờ 48–72 giờ cấy vi sinh.",
      "Ranh giới ngoại suy chặt chẽ: Công thức Bioscore xây dựng trên đoàn hệ đơn trung tâm N = 100 bệnh nhân đa chấn thương (ISS ≥ 16), chưa có thẩm định ngoài và không áp dụng tự động cho nhiễm khuẩn huyết nội khoa hay hậu phẫu chương trình."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Thách Thức Sinh Lý Bệnh",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Quần Thể & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Hiệu Năng Chỉ Dấu & Thuật Toán Bioscore",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2023-nejm-cape-cod-hydrocortisone-severe-cap",
    "slug": "2023-nejm-cape-cod-hydrocortisone-severe-cap",
    "code": "GDL-2023-NEJM-CAPE-COD-HYDROCORTISONE-SEVERE-CAP",
    "trialAcronym": "CAPE COD",
    "title": "CAPE COD (NEJM 2023): Hydrocortisone Truyền Liên Tục Sớm Trong Viêm Phổi Mắc Phải Cộng Đồng Nặng (sCAP) Tại ICU",
    "titleEn": "Hydrocortisone in Severe Community-Acquired Pneumonia (CAPE COD Trial)",
    "authors": "Pierre-François Dequin, Ferhat Meziani, Jean-Pierre Quenot, et al. (CRICS-TriGGERSep Network)",
    "journal": "N Engl J Med",
    "organization": "Mạng lưới Nghiên cứu CRICS-TriGGERSep (Pháp) / NEJM",
    "year": 2023,
    "doi": "10.1056/NEJMoa2215145",
    "nctId": "NCT02517489",
    "sourceUrl": "https://doi.org/10.1056/NEJMoa2215145",
    "file": "2023-nejm-cape-cod-hydrocortisone-severe-cap.mdx",
    "specialty": "pulmo",
    "specialty2": "icu",
    "conditionKey": "pneumonia",
    "problemLabels": [
      "severe-cap",
      "icu-respiratory-failure",
      "mortality-28d"
    ],
    "icd10": [
      "J18.9",
      "J18.0",
      "J96.0"
    ],
    "design": "rct",
    "phase": "Phase III",
    "blinding": "double-blind",
    "centerScope": "multicenter-national",
    "hypothesisType": "superiority",
    "sampleSize": 795,
    "followUpDuration": "28 ngày & 90 ngày",
    "asianData": false,
    "populationTags": [
      "icu-adults",
      "severe-cap-non-septic-shock"
    ],
    "population": "795 bệnh nhân người lớn (≥ 18 tuổi) nhập 31 trung tâm ICU tại Pháp do viêm phổi mắc phải cộng đồng nặng (sCAP) đạt ≥ 1/4 tiêu chuẩn độ nặng (thở máy PEEP ≥ 5, HFNC PaO2/FiO2 < 300 & FiO2 ≥ 50%, mặt nạ túi dự trữ PaO2/FiO2 < 300, hoặc PSI > 130 Class V), loại trừ sốc nhiễm trùng ban đầu và viêm phổi do cúm.",
    "interventionClass": "systemic-corticosteroid",
    "drug": "Hydrocortisone, Insulin",
    "intervention": "Hydrocortisone 200 mg/ngày truyền tĩnh mạch liên tục (8.3 mg/giờ) khởi đầu trong 24 giờ đầu (trung vị 15.3 giờ sau nhập ICU), đánh giá lại vào ngày thứ 4 để điều trị tổng 8 hoặc 14 ngày kèm giảm liều dần (tapering).",
    "comparatorType": "placebo",
    "primaryEndpointCategory": "mortality",
    "primaryEndpoint": "Tử vong do mọi nguyên nhân tại ngày thứ 28 (Day-28 all-cause mortality)",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-changing",
    "keyResults": "Giảm tuyệt đối 5.6% tử vong ngày 28 (6.2% vs 11.9%; 95% CI -9.6 đến -1.7; P = 0.006; RRR ~49%; NNT = 18) và duy trì đến ngày 90 (9.3% vs 14.7%; ARR -5.4%) | Giảm 41% nguy cơ đặt nội khí quản (18.0% vs 29.5%; HR 0.59) | Giảm 41% nguy cơ khởi đầu vận mạch (15.3% vs 25.0%; HR 0.59) | Rút ngắn nằm ICU (HR 1.33) | Không tăng nhiễm trùng bệnh viện (9.8% vs 11.1%) hay xuất huyết tiêu hóa (2.2% vs 3.3%), chỉ tăng nhu cầu Insulin tuần đầu (35.5 vs 20.5 UI/ngày; P < 0.001).",
    "primaryMetric": {
      "measure": "RR",
      "interventionRate": "6.2% (25/400)",
      "controlRate": "11.9% (47/395)",
      "effectEstimate": 0.53,
      "ciLower": 0.33,
      "ciUpper": 0.84,
      "rawDiffText": "ARR -5.6% (95% CI -9.6% đến -1.7%) | Đặt NKQ: HR 0.59 | Vận mạch: HR 0.59",
      "pValue": "0.006",
      "nnt": 18
    },
    "safetyHighlight": "Tăng đường huyết cần liều Insulin cao hơn trong 7 ngày đầu (trung vị 35.5 vs 20.5 UI/ngày; P < 0.001); không làm tăng nhiễm trùng bệnh viện (P = 0.54) hay xuất huyết tiêu hóa (P = 0.38).",
    "robOverall": "low",
    "gradeCertainty": "high",
    "fragilityIndex": 7,
    "fundingSource": "public-academic",
    "topicTags": [
      "corticoid-icu",
      "viem-phoi-nang",
      "giam-dat-nkq"
    ],
    "tags": [
      "NEJM",
      "2023",
      "CAPE COD",
      "Hydrocortisone",
      "sCAP",
      "ICU",
      "Corticosteroid",
      "Evidence-Based Medicine"
    ],
    "summary": "Thử nghiệm pha 3 ngẫu nhiên mù đôi bản lề tại 31 ICU Pháp (N = 795) chứng minh Hydrocortisone 200 mg/ngày truyền tĩnh mạch liên tục khởi đầu sớm (trung vị 15.3 giờ sau nhập ICU) giúp giảm mạnh tử vong ngày 28 (6.2% vs 11.9%, P = 0.006), giảm 41% đặt nội khí quản và 41% tiến triển sốc cần vận mạch ở bệnh nhân sCAP chưa có sốc nhiễm trùng hay cúm.",
    "detailedConclusion": "Thiết lập chuẩn mực điều trị mới tại ICU: Khởi đầu ngay Hydrocortisone 200 mg/24 giờ truyền tĩnh mạch liên tục trong 24 giờ đầu cho bệnh nhân sCAP nặng (PaO2/FiO2 < 300 trên HFNC/thở máy hoặc PSI > 130) chưa có sốc nhiễm trùng và không phải viêm phổi cúm; đánh giá lại ngày thứ 4 để hoàn tất liệu trình 8 hoặc 14 ngày kèm giảm liều dần và chủ động kiểm soát đường huyết bằng Insulin.",
    "description": "CAPE COD (NEJM 2023) — Thử nghiệm Pha 3 mù đôi trên 795 bệnh nhân sCAP tại 31 ICU Pháp: Hydrocortisone 200 mg/ngày truyền liên tục sớm giảm 5.6% tử vong ngày 28 (P = 0.006), giảm 41% đặt nội khí quản và 41% nhu cầu vận mạch.",
    "keyRecommendations": [
      "Khởi đầu sớm Hydrocortisone tĩnh mạch truyền liên tục 200 mg/24 giờ (8.3 mg/giờ) trong vòng 24 giờ đầu ở bệnh nhân sCAP nhập ICU chưa có sốc nhiễm trùng giúp giảm tuyệt đối 5.6% tử vong ngày 28 (6.2% vs 11.9%; P = 0.006; NNT = 18).",
      "Lợi ích bảo vệ bền vững đến ngày 90 (9.3% vs 14.7%; ARR -5.4%), giảm 41% nguy cơ phải đặt nội khí quản (HR 0.59; 95% CI 0.40–0.86) và giảm 41% nguy cơ khởi đầu thuốc vận mạch (HR 0.59; 95% CI 0.43–0.82).",
      "Đánh giá đáp ứng lâm sàng vào ngày thứ 4 để chọn tổng thời gian điều trị 8 ngày (cải thiện tốt) hoặc 14 ngày (cải thiện chậm) kèm phác đồ giảm liều dần (tapering) nhằm tránh dội ngược viêm.",
      "Hồ sơ an toàn rất cao (không tăng nhiễm trùng bệnh viện hay xuất huyết tiêu hóa), nhưng bắt buộc chủ động thiết lập phác đồ Insulin kiểm soát tăng đường huyết trong 7 ngày đầu (liều trung vị 35.5 vs 20.5 UI/ngày; P < 0.001)."
    ],
    "clinicalPearls": [
      "Bí quyết vượt trội của CAPE COD nằm ở 4 trụ cột: cân bằng Glucocorticoid/Mineralocorticoid của Hydrocortisone truyền liên tục 200 mg/ngày, cửa sổ vàng < 15 giờ sau nhập ICU, loại trừ sốc nhiễm trùng ban đầu và tỷ lệ nữ giới 30.6%.",
      "Truyền tĩnh mạch liên tục (8.3 mg/giờ) ổn định nồng độ huyết tương, giảm dao động đỉnh đường huyết cấp tính và hạn chế hiện tượng dội ngược viêm (inflammatory rebound) so với tiêm bolus ngắt quãng.",
      "Tuyệt đối không tự động ngoại suy sang viêm phổi do Virus Cúm (Influenza) vì nhóm này bị loại trừ khỏi thử nghiệm do lo ngại nguy cơ bất lợi của corticosteroid.",
      "Thận trọng khi đánh giá hiệu quả tuyệt đối: Tỷ lệ tử vong nhóm giả dược thực tế (11.9%) thấp hơn nhiều so với giả định cỡ mẫu ban đầu (27%), và 44.9% ca không phân lập được căn nguyên vi sinh."
    ],
    "subgroups": {
      "Kết cục lâm sàng chính tại ngày thứ 28": "Hydrocortisone: Tử vong 6.2%, Đặt nội khí quản 18.0%, Dùng thuốc vận mạch 15.3% | Giả dược: Tử vong 11.9%, Đặt nội khí quản 29.5%, Dùng thuốc vận mạch 25.0%",
      "Tần suất các biến cố an toàn và tác dụng phụ": "COL: Nhiễm trùng bệnh viện (Hydrocortisone): 9.8% | Nhiễm trùng bệnh viện (Giả dược): 11.1% | Xuất huyết tiêu hóa (Hydrocortisone): 2.2% | Xuất huyết tiêu hóa (Giả dược): 3.3%",
      "Liều lượng insulin trung vị sử dụng trong tuần đầu (UI/ngày)": "COL: Nhóm Hydrocortisone: 35.5% | Nhóm Giả dược: 20.5%"
    },
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh Khoa Học & Giả Thuyết",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Phác Đồ & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Hiệu Quả & Hồ Sơ An Toàn",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Bình Luận Phản Biện & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2023-frontimmunol-lcr-mortality-hemodialysis-cohort",
    "slug": "2023-frontimmunol-lcr-mortality-hemodialysis-cohort",
    "code": "STUDY-2023-FRONTIMMUNOL-LCR-HD",
    "trialAcronym": "LCR-BEIJING-HD",
    "title": "Frontiers in Immunology 2023: Chỉ Số Lymphocyte/CRP (LCR) Tiên Lượng Tử Vong Do Mọi Nguyên Nhân Ở Bệnh Nhân Lọc Máu Chu Kỳ — Đoàn Hệ Đa Trung Tâm (N = 3.856)",
    "titleEn": "Lymphocyte-to-C reactive protein ratio as novel inflammatory marker for predicting outcomes in hemodialysis patients: A multicenter observational study",
    "authors": "Chen X, Guo W, Diao Z, Huang H, Liu W",
    "journal": "Front Immunol",
    "organization": "Frontiers in Immunology / Beijing Hemodialysis Quality Control and Improvement Project (138 Trung tâm)",
    "year": 2023,
    "doi": "10.3389/fimmu.2023.1101222",
    "sourceUrl": "https://doi.org/10.3389/fimmu.2023.1101222",
    "file": "2023-frontimmunol-lcr-mortality-hemodialysis-cohort.mdx",
    "specialty": "renal",
    "specialty2": "cardio",
    "conditionKey": "esrd-hemodialysis",
    "problemLabels": [
      "lcr-biomarker",
      "mics-syndrome",
      "uremic-chronic-inflammation",
      "all-cause-mortality"
    ],
    "icd10": [
      "N18.6",
      "Z99.2",
      "E46"
    ],
    "design": "retrospective-cohort",
    "phase": "Multicenter Retrospective Cohort Study (138 Centers • Beijing HD Registry • 7:3 Internal Validation)",
    "blinding": "open-label",
    "centerScope": "multicenter-national",
    "hypothesisType": "diagnostic-prognostic-synthesis",
    "sampleSize": 3856,
    "followUpDuration": "Theo dõi trung vị 75.1 tháng (01/01/2012 – 31/12/2019; 1.129 ca tử vong)",
    "asianData": true,
    "populationTags": [
      "maintenance-hemodialysis",
      "asian-cohort",
      "adults"
    ],
    "population": "3.856 bệnh nhân bệnh thận giai đoạn cuối (ESRD) lọc máu chu kỳ (tuyển từ 6.126 ca ban đầu tại 138 trung tâm lọc máu thuộc Dự án Quản lý Chất lượng Lọc máu Bắc Kinh, 2012–2019); tuổi trung vị 62 (IQR 53–73), 41.0% nữ; loại trừ lọc máu < 3 tháng, thẩm phân phúc mạc, ghép tạng, ác tính, tự miễn và nhiễm trùng cấp/mạn.",
    "interventionClass": "prognostic-scoring",
    "drug": "Chỉ số Tỷ lệ Lymphocyte trên CRP nền — LCR = [Lympho (10⁹/L) / CRP (mg/L)] × 10⁴ (ngưỡng cắt 1513.1)",
    "intervention": "Đánh giá mối quan hệ phi tuyến dạng chữ L (Restricted Cubic Spline) và phân tầng nguy cơ tử vong theo điểm cắt tối ưu LCR = 1513.1 (surv_cutpoint) kết hợp mô hình hồi quy Cox đa biến hiệu chỉnh 14 biến nhiễu lâm sàng và xét nghiệm.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "mortality",
    "primaryEndpoint": "Tỷ lệ sống còn toàn bộ / tử vong do mọi nguyên nhân (All-cause mortality) dài hạn (tử vong tích lũy 60 tháng đạt 38.1%; tỷ suất 93.41 ca/1.000 bệnh nhân-năm) và năng lực phân biệt AUC theo thời gian (1, 3, 5, 7 năm).",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Mối quan hệ phi tuyến dạng chữ L (RCS) | Mô hình Cox đa biến B (hiệu chỉnh 14 biến): LCR ≥ 1513.1 (n = 2.633) vs LCR < 1513.1 (n = 1.223) giảm 25% nguy cơ tử vong với Adj HR 0.75 (95% CI 0.66–0.85; P < 0.001) — tương đương LCR thấp tăng 33% nguy cơ tử vong | Biến liên tục (mỗi +1 SD): Adj HR 0.85 (0.75–0.95; P = 0.006) | Tứ phân vị (Ref Q1 < 1054.3): Q2 HR 0.78 (0.66–0.92), Q3 HR 0.73 (0.62–0.87), Q4 HR 0.76 (0.64–0.91); P for trend = 0.003 | Phân tích nhạy loại tử vong < 6 tháng: Adj HR 0.74 (0.65–0.85) | Kiểm chứng nội bộ 7:3: Tập A HR 0.76 (P = 0.008), Tập B HR 0.70 (P = 0.003) | Time-dependent AUC: 62.0% (1 năm), 56.5% (3 năm), 58.3% (5 năm), 54.9% (7 năm).",
    "primaryMetric": {
      "measure": "HR",
      "interventionRate": "LCR cao (≥ 1513.1; n = 2.633): Tiên lượng sống còn vượt trội",
      "controlRate": "LCR thấp (< 1513.1; n = 1.223): Tăng 33% nguy cơ tử vong (Ref = 1.00)",
      "effectEstimate": 0.75,
      "ciLower": 0.66,
      "ciUpper": 0.85,
      "rawDiffText": "LCR ≥ 1513.1 vs < 1513.1: Adj HR 0.75 (95% CI 0.66–0.85; P < 0.001) | Mỗi +1 SD LCR: Adj HR 0.85 (P = 0.006)",
      "pValue": "< 0.001"
    },
    "safetyHighlight": "Chỉ đo LCR tại 1 thời điểm nền (chưa theo dõi biến thiên động học), chưa so sánh trực tiếp ROC với NLR/PLR/PNI/IL-6, thời gian phân biệt đơn độc ở mức khiêm tốn (AUC 54.9%–62.0%) và ngưỡng cắt 1513.1 thiết lập trên quần thể Trung Quốc cần kiểm chứng ngoại bộ ở các chủng tộc khác.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "loc-mau-chu-ky",
      "chi-so-lcr",
      "hoi-chung-mics",
      "viem-man-ure-huyet",
      "dau-an-sinh-hoc",
      "tien-luong"
    ],
    "tags": [
      "Front Immunol",
      "2023",
      "LCR",
      "Lymphocyte-to-CRP Ratio",
      "Hemodialysis",
      "ESRD",
      "MICS",
      "All-Cause Mortality",
      "Multicenter Cohort",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đoàn hệ hồi cứu tại 138 trung tâm lọc máu Bắc Kinh (N = 3.856, theo dõi trung vị 75.1 tháng, 1.129 ca tử vong) lần đầu chứng minh chỉ số LCR (Lympho/CRP × 10⁴) tiên lượng độc lập tử vong do mọi nguyên nhân theo đường cong chữ L. Nhóm LCR ≥ 1513.1 đạt Adj HR = 0.75 (P < 0.001) sau hiệu chỉnh 14 biến nhiễu, ổn định qua phân tích nhạy và kiểm chứng nội bộ 7:3; ngược lại LCR < 1513.1 là cờ đỏ nhận diện hội chứng suy dinh dưỡng - viêm - tiêu mòn (MICS).",
    "detailedConclusion": "Chỉ số LCR là công cụ phân tầng tiên lượng dài hạn chi phí gần như bằng 0 từ công thức máu và CRP thường quy ở bệnh nhân lọc máu chu kỳ. Mức LCR < 1513.1 (như LCR = 680 ở ca bệnh) là cờ đỏ cảnh báo nguy cơ tử vong tăng 33% và sự hiện diện âm thầm của hội chứng MICS (giảm albumin, hemoglobin, creatinine kèm tăng CRP, ferritin), định hướng can thiệp sớm đa phương diện về phác đồ lọc máu (HDF), kiểm soát thiếu máu/viêm và tối ưu dinh dưỡng.",
    "description": "Phân tích đoàn hệ đa trung tâm của Chen và cs (Front Immunol 2023; 138 trung tâm, N = 3.856): LCR liên hệ hình chữ L với tử vong ở bệnh nhân lọc máu chu kỳ; LCR ≥ 1513.1 giảm 25% nguy cơ tử vong (Adj HR 0.75, P < 0.001).",
    "keyRecommendations": [
      "Ứng dụng mốc cờ đỏ LCR < 1513.1: Bệnh nhân lọc máu chu kỳ có LCR < 1513.1 mang nguy cơ tử vong do mọi nguyên nhân cao hơn 33% so với nhóm LCR ≥ 1513.1 (Adj HR = 0.75; 95% CI 0.66–0.85; P < 0.001).",
      "Tầm soát hội chứng MICS ở bệnh nhân không có nhiễm trùng rầm rộ: LCR thấp gắn chặt với kiểu hình tuổi cao hơn, hemoglobin thấp (94 vs 103 g/L), albumin thấp (35.4 vs 38.0 g/L), creatinine thấp (664 vs 723 µmol/L) và CRP/ferritin tăng vọt.",
      "Chiến lược can thiệp sớm đa phương diện khi LCR thấp: Cân nhắc tối ưu chế độ lọc máu (tăng tần suất/thời gian hoặc chuyển siêu lọc thẩm tách HDF), tối ưu dược lý chống viêm/kiểm soát thiếu máu-khoáng chất xương (Sevelamer, ACEi/ARB) và dinh dưỡng chuyên biệt.",
      "Diễn giải trong ngữ cảnh đa yếu tố: Vì time-dependent AUC đơn độc của LCR ở mức khiêm tốn (54.9%–62.0%) và ngưỡng 1513.1 chưa được kiểm chứng ngoại bộ ngoài Trung Quốc, nên tích hợp LCR cùng đánh giá lâm sàng và dinh dưỡng toàn diện."
    ],
    "clinicalPearls": [
      "Mối quan hệ liều-đáp ứng dạng chữ L (L-shaped): Nguy cơ tử vong lao dốc rất nhanh khi LCR tăng từ vùng thấp lên ngưỡng ~1513.1 rồi đi ngang (Q2 HR 0.78, Q3 HR 0.73, Q4 HR 0.76) — hàm ý lợi ích sống còn lớn nhất nằm ở việc kéo bệnh nhân thoát khỏi vùng viêm-suy kiệt nặng (Q1 < 1054.3).",
      "LCR thấp phản ánh cú đánh 'kép': vừa suy kiệt miễn dịch thích ứng (giảm lympho), vừa bùng phát viêm mạn u-rê huyết (tăng CRP) dẫn tới thoái biến protein cơ (creatinine và urea máu thấp giả tạo).",
      "Kết quả đứng vững trước sai số ngược (reverse causality): Khi loại trừ toàn bộ bệnh nhân tử vong trong 6 tháng đầu, LCR ≥ 1513.1 vẫn giữ Adj HR = 0.74 (P < 0.001), đồng nhất ở cả tập kiểm chứng A (HR 0.76) và B (HR 0.70).",
      "Mô hình điểm nguy cơ tuyến tính logarit (Risk Score = −0.1669 × log(LCR)) đạt khả năng phân biệt tốt nhất ở năm đầu tiên (AUC 62.0%) và giảm dần về năm thứ 7 (54.9%), nhấn mạnh nhu cầu theo dõi LCR lặp lại theo thời gian."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Sinh Lý Bệnh Hội Chứng MICS",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế Đa Trung Tâm, Công Thức LCR & PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Đường Cong Chữ L, Hồi Quy Cox & Kiểu Hình MICS",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định ROBINS-E",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-01"
  },
  {
    "id": "2023-jmcr-blood-transfusion-severe-dengue-series",
    "slug": "2023-jmcr-blood-transfusion-severe-dengue-series",
    "code": "STUDY-2023-JMCR-DENGUE-TRANSFUSION",
    "trialAcronym": "PERADENIYA TRANSFUSION",
    "title": "J Med Case Rep 2023: Liệu Pháp Truyền Máu Kịp Thời Trong Sốt Xuất Huyết Dengue Nặng Có Xuất Huyết Ẩn, Toan Lactic Và Hoại Tử Gan Cấp — Chuỗi Ca Tiến Cứu & Thang Điểm 20 Điểm",
    "titleEn": "Blood transfusion in severe dengue infection: a case series",
    "authors": "S. A. M. Kularatne, C. Dalugama, M. Rajapakse, S. Warnasooriya, M. Pathirage, U. Ralapanawa, T. Jayalath",
    "journal": "J Med Case Rep",
    "organization": "Journal of Medical Case Reports / Teaching Hospital Peradeniya (Sri Lanka)",
    "year": 2023,
    "doi": "10.1186/s13256-022-03716-w",
    "sourceUrl": "https://doi.org/10.1186/s13256-022-03716-w",
    "file": "2023-jmcr-blood-transfusion-severe-dengue-series.mdx",
    "specialty": "infect",
    "specialty2": "icu",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "blood-transfusion-dengue",
      "occult-bleeding-dengue",
      "severe-dengue-prognosis"
    ],
    "icd10": [
      "A97.2",
      "E87.2",
      "K72.0"
    ],
    "design": "prospective-cohort",
    "phase": "Single-Center Prospective Case Series (Teaching Hospital Peradeniya, Sri Lanka 2017–2019)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "therapeutic-rescue-case-series",
    "sampleSize": 10,
    "followUpDuration": "Theo dõi nội trú trước và sau truyền máu toàn giai đoạn nguy kịch (2017–2019)",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "asian-cohort",
      "endemic-population",
      "adults"
    ],
    "population": "10 bệnh nhân sốt xuất huyết Dengue nặng (7 nữ, 3 nam; độ tuổi trung vị 36 tuổi, dao động 12–53 tuổi) nhập viện tại Bệnh viện Giảng dạy Peradeniya (Sri Lanka, 2017–2019) được chỉ định truyền máu toàn phần hoặc khối hồng cầu (250–400 mL) vì xuất huyết ẩn sụt HCT, toan chuyển hóa lactic dai dẳng dù HCT đứng yên/tăng, hoại tử gan cấp hoặc viêm cơ tim thứ phát.",
    "interventionClass": "transfusion-resuscitation",
    "drug": "Truyền máu toàn phần / Khối hồng cầu (Whole Blood / Packed Red Blood Cells: 250–400 mL)",
    "intervention": "Chỉ định truyền kịp thời 250–400 mL máu toàn phần hoặc khối hồng cầu vượt ngoài ranh giới xuất huyết rõ kinh điển khi có xuất huyết ẩn (HCT sụt bất ngờ kèm rối loạn huyết động), toan chuyển hóa nặng (Lactate > 3 mmol/L, HCO3− < 15 mmol/L dù HCT không giảm), hoại tử gan cấp hoặc viêm cơ tim thứ phát; lượng hóa đáp ứng bằng Thang điểm Mức độ Nặng 20 điểm (8 nhóm tiêu chí).",
    "comparatorType": "pre-post-self-control",
    "primaryEndpointCategory": "organ-protection",
    "primaryEndpoint": "Thay đổi Thang điểm Mức độ Nặng (Clinical Severity Score — tối đa 20 điểm trên 8 nhóm tiêu chí) cùng phục hồi dung tích hồng cầu (HCT), ổn định huyết động, độ thanh thải Lactate, hồi phục Bicarbonate và thoái lui tổn thương gan/cơ tim trước và sau truyền máu.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "hypothesis-generating",
    "keyResults": "10/10 bệnh nhân giảm dứt điểm Clinical Severity Score (thang 20 điểm): Ca 8 từ 14 → 2 điểm; Ca 7 từ 12 → 0 điểm; Ca 6 từ 10 → 1 điểm; Ca 1 từ 10 → 1 điểm | Nhóm Xuất huyết ẩn (5 ca: 1, 2, 6, 9, 10): truyền 250–400 mL giúp HCT phục hồi nhanh (Ca 1: 34% → 38%, HA 110/70 mmHg; Ca 2: 31% → 40%, Lactate 4,5 → 2,4 mmol/L sau 1 giờ) | Nhóm Toan chuyển hóa dù HCT không giảm (4 ca: 3, 4, 7, 8; Lactate > 3, HCO3− < 15): Ca 3 sau 400 mL máu hồi phục Bicarbonate từ 12 → 24 mmol/L | Hoại tử gan cấp (Ca 7: AST 27.220 / ALT 11.100; Ca 8: AST 30.617 / ALT 6.542; Lactate 5,8–14,5): Ca 7 giảm Lactate 5,8 → 3,2 mmol/L | Viêm cơ tim thứ phát (Ca 9, 10): nâng HCT lên 36–38% cải thiện tưới máu cơ tim không gây quá tải thể tích.",
    "primaryMetric": {
      "measure": "Pre-Post Score",
      "interventionRate": "Sau truyền máu: Severity Score giảm còn 0–2 điểm (10/10 ca cải thiện)",
      "controlRate": "Trước truyền máu: Severity Score 10–14/20 điểm (Ca 1, 6, 7, 8)",
      "rawDiffText": "Severity Score: Ca 7 (12→0), Ca 8 (14→2), Ca 6 & Ca 1 (10→1) | Ca 2 Lactate 4,5→2,4 mmol/L (1h) | Ca 3 HCO3− 12→24 mmol/L | Ca 7 Lactate 5,8→3,2 mmol/L",
      "pValue": "N/A (Chuỗi ca tiến cứu không đối chứng • n = 10)"
    },
    "safetyHighlight": "Mô hình chuỗi ca bệnh cỡ mẫu rất nhỏ (n = 10), không có nhóm chứng ngẫu nhiên nên độ tin cậy GRADE ở mức Rất thấp. Cần cảnh giác cao độ với nguy cơ quá tải thể tích / phù phổi cấp (đặc biệt pha tái hấp thu dịch hoặc viêm cơ tim) cùng các phản ứng bất lợi sau truyền máu (sốt, dị ứng, đồng miễn dịch).",
    "robOverall": "high",
    "gradeCertainty": "very-low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "truyen-mau-dengue",
      "xuat-huyet-an",
      "tien-luong"
    ],
    "tags": [
      "J Med Case Rep",
      "2023",
      "Severe Dengue",
      "Blood Transfusion",
      "Occult Bleeding",
      "Lactic Acidosis",
      "Acute Hepatic Necrosis",
      "Myocarditis",
      "Clinical Severity Score",
      "Case Series",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu chuỗi ca tiến cứu tại Bệnh viện Giảng dạy Peradeniya, Sri Lanka (Kularatne et al., J Med Case Rep 2023; n = 10 bệnh nhân Dengue nặng, trung vị 36 tuổi) đề xuất Thang điểm Mức độ Nặng 20 điểm (8 hệ cơ quan) và chứng minh hiệu quả cứu sống của truyền 250–400 mL máu toàn phần/khối hồng cầu trong 3 kiểu hình phức tạp ngoài chỉ định xuất huyết rõ kinh điển: xuất huyết ẩn sụt HCT (5 ca), toan chuyển hóa nặng dù HCT không giảm (4 ca) và hoại tử gan cấp/viêm cơ tim (4 ca), giúp cả 10/10 ca đảo ngược suy sụp vi tuần hoàn và giảm điểm nặng từ 10–14 xuống 0–2.",
    "detailedConclusion": "Bác sĩ lâm sàng không nên thụ động chờ đợi xuất huyết rõ ra ngoài (overt bleeding) trước khi truyền máu ở bệnh nhân Dengue nặng đang suy sụp huyết động kèm sụt HCT bất ngờ hoặc toan chuyển hóa lactic dai dẳng. Truyền kịp thời 250–400 mL máu toàn phần/khối hồng cầu giúp khôi phục khả năng vận chuyển oxy mô, áp lực keo và tưới máu tạng; tuy nhiên do bằng chứng chỉ ở mức chuỗi ca nhỏ (n = 10), quyết định bắt buộc phải cá thể hóa và kiểm soát chặt tốc độ truyền để tránh phù phổi cấp.",
    "description": "Chuỗi ca tiến cứu tại Bệnh viện Peradeniya, Sri Lanka (Kularatne et al., J Med Case Rep 2023; n = 10 Dengue nặng): Truyền 250–400 mL máu kịp thời cho xuất huyết ẩn, toan lactic dù HCT không giảm và hoại tử gan cấp giúp 10/10 ca giảm mạnh thang điểm nặng (10–14 xuống 0–2).",
    "keyRecommendations": [
      "Cảnh giác cao độ với xuất huyết ẩn (occult blood loss): Khi bệnh nhân Dengue trong pha nguy kịch tụt huyết áp, mạch nhanh kèm sụt giảm HCT bất thường (ví dụ 40% → 34%) dù không nôn máu/tiêu phân đen, chỉ định truyền 250–400 mL máu toàn phần/khối hồng cầu ngay là giải pháp cứu sống.",
      "Nhận diện kiểu hình toan chuyển hóa dù HCT không giảm (Lactate > 3 mmol/L, Bicarbonate < 15 mmol/L): Truyền hồng cầu cải thiện khả năng vận chuyển oxy mô và áp lực keo huyết tương, giúp đảo ngược toan lactic (Ca 3 hồi phục HCO3− từ 12 → 24 mmol/L).",
      "Trong hoại tử gan cấp nặng (AST/ALT > 27.000–30.000 U/L; Lactate 5,8–14,5 mmol/L) hoặc viêm cơ tim thứ phát, truyền máu kiểm soát nâng HCT về 36–38% giúp giảm thiếu máu cục bộ mô gan/cơ tim mà không gây quá tải thể tích.",
      "Thận trọng giải thích mức độ bằng chứng và kiểm soát rủi ro: Chuỗi ca nhỏ (n = 10) chưa có nhóm đối chứng ngẫu nhiên — cần theo dõi cực sát dấu hiệu quá tải thể tích/phù phổi cấp (nhất là pha tái hấp thu dịch hoặc viêm cơ tim) và phản ứng sau truyền máu."
    ],
    "clinicalPearls": [
      "HCT 'đứng yên' hoặc không giảm không bao giờ loại trừ thiếu oxy mô nặng ở Dengue nặng: Có tới 4/10 ca trong chuỗi bị toan lactic nặng (Lactate > 3 mmol/L, HCO3− < 15 mmol/L) dù HCT đứng yên hoặc tăng — khí máu tĩnh mạch (Lactate/HCO3−) là chìa khóa nhận diện.",
      "Phản hồi sinh lý cực nhanh sau truyền máu đúng chỉ định: Ở Ca 2 (xuất huyết ẩn, HCT 38% → 31%), Lactate máu tụt gần một nửa từ 4,5 xuống 2,4 mmol/L chỉ sau 1 giờ truyền máu và HCT hồi phục lên 40%.",
      "Hoại tử gan cấp trong Dengue nặng (AST lên tới 27.220–30.617 U/L) có cơ chế thiếu máu cục bộ gan (hepatic ischemia) đóng vai trò lớn; cải thiện tưới máu và oxy hóa bằng hồng cầu giúp hạ Lactate (5,8 → 3,2 mmol/L) và đảo ngược điểm nặng từ 12 xuống 0.",
      "Luôn kiểm soát tốc độ và thể tích truyền máu (250–400 mL từng đợt có đánh giá lại) khi bệnh nhân có viêm cơ tim hoặc bước gần pha tái hấp thu để giữ ranh giới an toàn trước nguy cơ phù phổi cấp."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh Xuất Huyết Ẩn & Khoảng Trống Chỉ Định WHO",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế Chuỗi Ca Peradeniya, Thang Điểm 20 & PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả 3 Kiểu Hình Truyền Máu & Biểu Đồ Trước–Sau",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật, Rủi Ro Quá Tải & Thẩm Định GRADE",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-02"
  },
  {
    "id": "2023-scirep-crp-nlr-hemodialysis-infection",
    "slug": "2023-scirep-crp-nlr-hemodialysis-infection",
    "code": "STUDY-2023-SCIREP-CRP-NLR-HD",
    "trialAcronym": "CRP-NLR-QUEST-HD",
    "title": "Scientific Reports 2023: Phối Hợp CRP Và Tỷ Số Neutrophil/Lymphocyte (NLR) Phân Biệt Viêm Nhiễm Trùng Với Viêm Không Nhiễm Trùng Ở Bệnh Nhân Lọc Máu Chu Kỳ",
    "titleEn": "Combined use of CRP with neutrophil-to-lymphocyte ratio in differentiating between infectious and noninfectious inflammation in hemodialysis patients",
    "authors": "Beberashvili I, Abu Omar M, Nizri E, Stav K, Efrati S",
    "journal": "Sci Rep",
    "organization": "Scientific Reports / Yitzhak Shamir Medical Center (Israel)",
    "year": 2023,
    "doi": "10.1038/s41598-023-32270-8",
    "sourceUrl": "https://doi.org/10.1038/s41598-023-32270-8",
    "file": "2023-scirep-crp-nlr-hemodialysis-infection.mdx",
    "specialty": "renal",
    "specialty2": "infect",
    "conditionKey": "esrd-hemodialysis",
    "problemLabels": [
      "hemodialysis-infection",
      "uremic-chronic-inflammation",
      "bacterial-vs-noninfectious",
      "crp-nlr-combined",
      "nlr-mlr-biomarker"
    ],
    "icd10": [
      "N18.6",
      "Z99.2",
      "A41.9",
      "T82.7"
    ],
    "design": "diagnostic-accuracy",
    "phase": "Single-Center Retrospective Cross-Sectional Study (Development & Internal Validation • QUEST Tree)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "diagnostic-prognostic-synthesis",
    "sampleSize": 774,
    "followUpDuration": "Hồi cứu cắt ngang 2007–2021 (thời gian lọc máu trung vị 36 tháng; phân tách ngẫu nhiên 620 huấn luyện / 154 kiểm chứng)",
    "asianData": false,
    "populationTags": [
      "maintenance-hemodialysis",
      "adults",
      "t2dm"
    ],
    "population": "774 bệnh nhân người lớn (≥ 18 tuổi) mắc bệnh thận giai đoạn cuối (ESKD) đang lọc máu chu kỳ (tuổi trung bình 71.1 ± 12.8 năm; 35% nữ; 68.5% ĐTĐ típ 2; 61.1% lọc qua catheter tĩnh mạch trung tâm) nhập viện tại Yitzhak Shamir Medical Center (Israel, 2007–2021) có xét nghiệm CRP lúc vào viện; 578 ca (74.7%) nhập viện do nhiễm trùng theo tiêu chuẩn ISDC.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Phối hợp Protein phản ứng C (CRP) & Tỷ lệ Bạch cầu trung tính/Lympho (NLR) qua thuật toán cây quyết định QUEST",
    "intervention": "Xây dựng và kiểm chứng nội bộ mô hình phân nhánh đa tầng QUEST phối hợp CRP (ngưỡng 23 và 82 mg/L) với NLR (ngưỡng > 9.7) kết hợp hồi quy logistic đa biến hiệu chỉnh 11 biến nhiễu để dự đoán viêm do nhiễm trùng ở bệnh nhân lọc máu chu kỳ.",
    "comparatorType": "crp-wbc-standard",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Hiệu năng phân biệt viêm nhiễm trùng với viêm không nhiễm trùng theo tiêu chuẩn Hội nghị Tiêu chuẩn Sepsis Quốc tế (ISDC): AUC, độ nhạy, độ đặc hiệu, tỷ số khả dĩ dương (+LR) và tỷ số chênh hiệu chỉnh (Adj OR) so với CRP (≥ 40 mg/L) hoặc NLR (≥ 7.41) đơn độc.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Đơn độc (n = 620): CRP ≥ 40 mg/L đạt AUC 0.82 (0.78–0.86), Sens 75%, Spec 76%, Adj OR 9.37 (5.36–16.39); NLR ≥ 7.41 đạt AUC 0.73 (0.69–0.78), Sens 67%, Spec 67%, Adj OR 3.93 (2.50–6.18) | Cây QUEST phối hợp: CRP > 82 mg/L có xác suất nhiễm trùng 92.7% (240/259); CRP 23–82 mg/L + NLR > 9.7 đạt 90.2% (74/82) với Adj OR 25.59 (95% CI 9.73–67.31; p < 0.001) ở tập huấn luyện và Adj OR 14.64 (95% CI 1.88–114.3; p = 0.01) ở tập kiểm chứng (n = 154) | Nâng độ đặc hiệu từ 76% lên 84% (huấn luyện) và 64% lên 78% (kiểm chứng); +LR tăng từ 3.08 lên 4.18 (huấn luyện) và 2.26 lên 3.24 (kiểm chứng).",
    "primaryMetric": {
      "measure": "aOR",
      "interventionRate": "CRP 23–82 mg/L + NLR > 9.7: Xác suất nhiễm trùng 90.2% (74/82) • Spec 84% • +LR 4.18",
      "controlRate": "CRP ≥ 40 mg/L đơn độc: Spec 76% (kiểm chứng 64%) • +LR 3.08 (kiểm chứng 2.26)",
      "effectEstimate": 25.59,
      "ciLower": 9.73,
      "ciUpper": 67.31,
      "rawDiffText": "CRP 23–82 + NLR > 9.7: Adj OR 25.59 (9.73–67.31; p < 0.001) tập huấn luyện | Adj OR 14.64 (1.88–114.3; p = 0.01) tập kiểm chứng",
      "pValue": "< 0.001"
    },
    "safetyHighlight": "Hệ số tương đồng Kappa < 0.2: ngay cả ở nhánh CRP ≤ 23 mg/L (40.3%) hay CRP 23–82 mg/L kèm NLR ≤ 9.7 (70.0%), tỷ lệ nhiễm trùng nền ở bệnh nhân lọc máu nhập viện vẫn rất cao — tuyệt đối không dùng mô hình CRP–NLR để loại trừ hoàn toàn (rule-out) nhiễm trùng.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "loc-mau-chu-ky",
      "viem-man-ure-huyet",
      "dau-an-sinh-hoc",
      "nlr-mlr",
      "sepsis"
    ],
    "tags": [
      "Sci Rep",
      "2023",
      "Hemodialysis",
      "ESKD",
      "CRP",
      "NLR",
      "QUEST Decision Tree",
      "Infection",
      "Biomarker",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu cắt ngang hồi cứu trên 774 bệnh nhân lọc máu chu kỳ nhập viện (620 huấn luyện, 154 kiểm chứng) cho thấy tích hợp chỉ số NLR (> 9.7) với CRP qua cây quyết định QUEST giúp hạ ngưỡng cảnh báo CRP từ 40 mg/L xuống 23 mg/L, tăng độ đặc hiệu lên 84% (78% kiểm chứng), +LR lên 4.18 và đạt Adj OR 25.59 cho nhóm CRP 23–82 mg/L kèm NLR > 9.7. Tuy nhiên, tỷ lệ nhiễm trùng nền 40.3%–70.0% ở các nhánh thấp cho thấy không thể dùng xét nghiệm để loại trừ hoàn toàn nhiễm trùng.",
    "detailedConclusion": "Ở bệnh nhân lọc máu chu kỳ nhập viện có CRP rơi vào 'vùng xám' (10–50 mg/L), không nên chờ đợi CRP vượt 40–50 mg/L mới nghĩ đến nhiễm trùng cấp. Khi CRP trong khoảng 23–82 mg/L đi kèm NLR > 9.7, xác suất nhiễm trùng lên tới 90.2% (Adj OR 25.59) — đủ cơ sở củng cố quyết định cấy máu sớm và khởi động ngay kháng sinh kinh nghiệm bao phủ đường vào mạch máu. Ngược lại, giá trị thấp không bao giờ được dùng để loại trừ nhiễm trùng.",
    "description": "Phân tích nghiên cứu của Beberashvili và cs (Sci Rep 2023, N = 774): Phối hợp CRP với NLR qua thuật toán QUEST hạ ngưỡng cảnh báo CRP từ 40 xuống 23 mg/L khi NLR > 9.7 (xác suất nhiễm trùng 90.2%, Adj OR 25.59, độ đặc hiệu 84%).",
    "keyRecommendations": [
      "Hạ ngưỡng cảnh báo CRP khi phối hợp NLR: Khi NLR > 9.7 ở bệnh nhân lọc máu chu kỳ, ngưỡng cảnh báo CRP được hạ từ ≥ 40 mg/L xuống > 23 mg/L với xác suất nhiễm trùng đạt 90.2% (Adj OR 25.59; 95% CI 9.73–67.31).",
      "Công cụ khẳng định nguy cơ (rule-in) '0 đồng phụ thu': Tận dụng công thức máu và CRP thường quy giúp nâng độ đặc hiệu từ 76% lên 84% (kiểm chứng: 64% lên 78%) và +LR từ 3.08 lên 4.18 mà không phụ thuộc Procalcitonin đắt tiền.",
      "Nhánh nguy cơ rất cao (CRP > 82 mg/L): Xác suất nhiễm trùng vượt 92.7% (240/259 bệnh nhân), cần tầm soát ổ nhiễm trùng và xử trí kháng sinh khẩn cấp.",
      "Cảnh báo ranh giới loại trừ (rule-out): Hệ số Kappa < 0.2 và tỷ lệ nhiễm trùng nền vẫn đạt 40.3% ở nhánh CRP ≤ 23 mg/L (70.0% khi CRP 23–82 mg/L + NLR ≤ 9.7); luôn kết hợp lâm sàng để không bỏ sót nhiễm trùng."
    ],
    "clinicalPearls": [
      "Môi trường u-rê huyết và bệnh mạch máu xơ vữa khiến bệnh nhân lọc máu thường xuyên có CRP nền 10–50 mg/L ('vùng xám' lâm sàng), dễ dẫn đến trì hoãn kháng sinh hoặc lạm dụng kháng sinh nếu nhìn CRP đơn lẻ.",
      "Sự kết hợp giữa CRP (protein phản ứng pha cấp do gan tổng hợp) và NLR (cân bằng giữa miễn dịch bẩm sinh — bạch cầu trung tính và miễn dịch thích ứng — lympho) phản ánh toàn diện đáp ứng viêm do nhiễm khuẩn.",
      "Trong quần thể nghiên cứu, 61.1% bệnh nhân lọc qua catheter tĩnh mạch trung tâm và chỉ 33.4% có cấy máu dương tính (71.5% có sốt > 38 °C) — luôn cấy máu 2 vị trí (catheter và tĩnh mạch ngoại vi) trước kháng sinh.",
      "Mô hình đã hiệu chỉnh 11 biến nhiễu cốt lõi (tuổi, giới, thời gian lọc, ĐTĐ, đường vào mạch máu, Kt/V, bệnh đồng mắc, bệnh thận nền, hút thuốc, hemoglobin, albumin) nhưng vẫn cần kiểm chứng ngoại bộ đa trung tâm."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Đặt Vấn Đề Khoa Học",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Quần Thể & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Cây Quyết Định QUEST & Hiệu Năng Chẩn Đoán",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định QUADAS-2",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-01"
  },
  {
    "id": "2022-emi-adrop-curb65-cap-safe-discharge",
    "slug": "2022-emi-adrop-curb65-cap-safe-discharge",
    "code": "STUDY-2022-EMI-ADROP-CURB65-CAP",
    "trialAcronym": "A-DROP vs CURB-65",
    "title": "Emergency Medicine International 2022: So Sánh Thang Điểm A-DROP Và CURB-65 Trong Tiên Lượng Xuất Viện An Toàn Tại Khoa Cấp Cứu Cho Bệnh Nhân Viêm Phổi Cộng Đồng",
    "titleEn": "Comparison between the Severity Scoring Systems A-DROP and CURB-65 for Predicting Safe Discharge from the Emergency Department in Patients with Community-Acquired Pneumonia",
    "authors": "Thanya Limapichat, Suvanun Supavajana",
    "journal": "Emerg Med Int",
    "organization": "Emergency Medicine International / Songklanagarind Hospital, Prince of Songkla University (Thái Lan)",
    "year": 2022,
    "doi": "10.1155/2022/6391141",
    "sourceUrl": "https://doi.org/10.1155/2022/6391141",
    "file": "2022-emi-adrop-curb65-cap-safe-discharge.mdx",
    "specialty": "pulmo",
    "specialty2": "infect",
    "conditionKey": "pneumonia",
    "problemLabels": [
      "cap-safe-discharge",
      "adrop-vs-curb65",
      "ed-revisit-72h",
      "mortality-30d",
      "elderly-cap"
    ],
    "icd10": [
      "J18.9",
      "J15.9",
      "J18.1"
    ],
    "design": "retrospective-cohort",
    "phase": "Single-Center Retrospective Observational Cohort",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "prognostic-discrimination",
    "sampleSize": 408,
    "followUpDuration": "Tái khám Cấp cứu trong 72 giờ & Tử vong trong 30 ngày (Dữ liệu 01/2015–04/2021)",
    "asianData": true,
    "populationTags": [
      "ed-adults",
      "outpatient-cap",
      "asian-cohort",
      "adults"
    ],
    "population": "408 bệnh nhân người lớn (≥ 18 tuổi) được chẩn đoán xác định viêm phổi mắc phải cộng đồng (CAP) và xuất viện điều trị ngoại trú từ Khoa Cấp cứu Bệnh viện Songklanagarind (Đại học Prince of Songkla, Thái Lan; 01/2015–04/2021); loại trừ HAP, ung thư lồng ngực tiến triển, suy giảm miễn dịch, lao phổi hoạt động, PE, COVID-19, nhà dưỡng lão và thiếu dữ liệu hồ sơ.",
    "interventionClass": "prognostic-scoring",
    "drug": "Thang điểm A-DROP (JRS 2006), Thang điểm CURB-65 (BTS 2002)",
    "intervention": "Tính toán và so sánh trực diện năng lực phân tầng nguy cơ của thang điểm A-DROP (0–5 điểm) với CURB-65 (0–5 điểm) trong dự đoán xuất viện an toàn từ Khoa Cấp cứu qua phân tích ROC/AUC cho tử vong 30 ngày và tái khám Cấp cứu trong 72 giờ.",
    "comparatorType": "active-control",
    "primaryEndpointCategory": "severity-prognosis",
    "primaryEndpoint": "Tỷ lệ tử vong trong vòng 30 ngày (30-day mortality) và tỷ lệ tái khám Khoa Cấp cứu trong vòng 72 giờ (72-hour ED revisit rate) sau xuất viện; tiêu chí phụ: phân tích đặc điểm lâm sàng/cận lâm sàng của nhóm tái khám 72 giờ.",
    "outcomeDirection": "non-inferior",
    "impactVerdict": "practice-informing",
    "keyResults": "Tử vong 30 ngày chung 1.47% (6/408), tái khám ED trong 72 giờ 7.1% (29/408 — trong đó 4/29 ca [13.7%] tử vong trong 30 ngày) | Dự đoán tử vong 30 ngày: CURB-65 AUC 0.808 (95% CI 0.647–0.970; p = 0.003) vs A-DROP AUC 0.756 (95% CI 0.526–0.987; p = 0.011; không khác biệt có ý nghĩa) | Dự đoán tái khám 72 giờ đều khiêm tốn: CURB-65 AUC 0.639 (p = 0.004) vs A-DROP AUC 0.617 (p = 0.013) | Đặc điểm nhóm tái khám 72h: tuổi ≥ 65 chiếm 72.4% (21/29), nhịp thở ≥ 30 l/p chiếm 48.3% (14/29), BUN > 20 mg/dL chiếm 34.5% (10/29) | Thực địa: 59% (90/153) bệnh nhân nhóm nguy cơ không thấp (≥ 2 điểm) xuất viện mà không hề được chấm điểm nguy cơ (3.3% tử vong, 10% tái khám).",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "A-DROP: AUC 0.756 (30d) • 0.617 (72h)",
      "controlRate": "CURB-65: AUC 0.808 (30d) • 0.639 (72h)",
      "rawDiffText": "Tử vong 30d: CURB-65 0.808 vs A-DROP 0.756 (tương đương) | Tái khám 72h: 0.639 vs 0.617 (khiêm tốn)",
      "pValue": "0.003 / 0.011"
    },
    "safetyHighlight": "Cả A-DROP lẫn CURB-65 chỉ dự báo tái khám 72 giờ ở mức khiêm tốn (AUC ~0.62–0.64). Đáng báo động: 72.4% ca tái khám 72h thuộc nhóm ≥ 65 tuổi và 13.7% nhóm tái khám 72h tử vong trong 30 ngày; 59% ca nguy cơ ≥ 2 bị xuất viện mà không được ghi nhận điểm số trong hồ sơ.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "viem-phoi-cong-dong",
      "adrop-curb65",
      "xuat-vien-an-toan",
      "tai-kham-72h",
      "tien-luong"
    ],
    "tags": [
      "Emerg Med Int",
      "2022",
      "A-DROP",
      "CURB-65",
      "CAP",
      "Emergency Department",
      "Safe Discharge",
      "72h Revisit",
      "30-day Mortality",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu hồi cứu đơn trung tâm trên 408 bệnh nhân CAP xuất viện từ Khoa Cấp cứu tại Bệnh viện Songklanagarind (Thái Lan) chứng minh A-DROP và CURB-65 có hiệu năng tương đương trong tiên lượng tử vong 30 ngày (AUC 0.756 vs 0.808), nhưng cả hai đều dự báo tái khám 72 giờ ở mức khiêm tốn (AUC 0.617 vs 0.639). Tuổi ≥ 65 (72.4%), nhịp thở ≥ 30 l/p (48.3%) và BUN > 20 mg/dL (34.5%) là các cờ đỏ chủ đạo của nhóm tái khám.",
    "detailedConclusion": "A-DROP tương đương CURB-65 khi hỗ trợ quyết định xuất viện cho bệnh nhân CAP tại Khoa Cấp cứu, nhưng tuyệt đối không phụ thuộc máy móc vào điểm nguy cơ thấp (0–1 điểm) ở người cao tuổi ≥ 65 tuổi. Với bệnh nhân cao tuổi hoặc có sinh hiệu tiệm cận ngưỡng nguy cơ (nhịp thở cao, BUN tăng, bệnh đồng mắc), cần ưu tiên theo dõi 24–48 giờ tại đơn vị lưu bệnh ngắn hạn hoặc nhập viện nội trú thay vì cho xuất viện ngay lập tức.",
    "description": "Phân tích chuyên sâu nghiên cứu của Limapichat & Supavajana (Emerg Med Int 2022, N = 408): So sánh trực tiếp A-DROP và CURB-65 trong quyết định xuất viện an toàn cho bệnh nhân CAP tại Khoa Cấp cứu.",
    "keyRecommendations": [
      "Thang điểm A-DROP và CURB-65 có hiệu năng tiên lượng tương đương trong dự đoán tử vong 30 ngày (AUC 0.756 vs 0.808; đều đạt ý nghĩa thống kê p < 0.05) ở bệnh nhân CAP xuất viện từ Khoa Cấp cứu.",
      "Khả năng dự đoán tái khám Cấp cứu trong 72 giờ của cả hai thang điểm chỉ ở mức trung bình–khiêm tốn (CURB-65 AUC 0.639 vs A-DROP AUC 0.617), vì tái khám chịu chi phối bởi bệnh đồng mắc, tuân thủ điều trị và hỗ trợ xã hội.",
      "Cảnh giác đặc biệt với 3 lá cờ đỏ ở nhóm tái khám 72 giờ (29/408 ca, trong đó 13.7% tử vong trong 30 ngày): bệnh nhân ≥ 65 tuổi (72.4%), tần số thở ≥ 30 lần/phút (48.3%) và BUN > 20 mg/dL (34.5%).",
      "Cần chuẩn hóa bắt buộc việc ghi nhận thang điểm phân tầng nguy cơ tại Khoa Cấp cứu: thực địa ghi nhận tới 59% (90/153) bệnh nhân nguy cơ không thấp (≥ 2 điểm) bị cho xuất viện mà không hề chấm điểm, kéo theo 3.3% tử vong 30 ngày và 10% tái khám."
    ],
    "clinicalPearls": [
      "Điểm mù ngưỡng tuổi ở nam giới 65–69 tuổi: A-DROP chỉ cộng 1 điểm tuổi khi Nam ≥ 70 tuổi (Nữ ≥ 75 tuổi), nên một bệnh nhân nam 68 tuổi có thể đạt A-DROP = 0 và CURB-65 = 1 dù vẫn thuộc nhóm ≥ 65 tuổi chiếm 72.4% số ca tái khám 72 giờ.",
      "Tái khám Cấp cứu trong 72 giờ không phải biến cố nhẹ: 4/29 bệnh nhân (13.7%) tái khám trong 72 giờ đã tử vong trong 30 ngày — chiếm tới 2/3 tổng số ca tử vong (4/6) của toàn bộ nghiên cứu.",
      "Đơn vị theo dõi ngắn hạn (Short-term observation unit) 24–48 giờ là vùng đệm an toàn cho bệnh nhân CAP ≥ 65 tuổi đạt điểm 0–1 nhưng có nhịp thở tiệm cận ngưỡng nguy cơ hoặc có nhiều bệnh đồng mắc (ĐTĐ, bệnh phổi mạn, bệnh TKTW).",
      "Bắt buộc kết hợp phán đoán lâm sàng toàn diện (sinh hiệu, đặc biệt RR ≥ 30 l/p & BUN > 20 mg/dL, bệnh nền và mạng lưới chăm sóc tại nhà) thay vì phó thác quyết định xuất viện cho một con số duy nhất."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Động Lực Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Quần Thể & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Hiệu Năng ROC/AUC & Cờ Đỏ Tái Khám 72h",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2022-microorganisms-atypical-pathogens-adult-cap",
    "slug": "2022-microorganisms-atypical-pathogens-adult-cap",
    "code": "STUDY-2022-MICROORGANISMS-ATYPICAL-CAP",
    "trialAcronym": "Garin 2022 CAP Review",
    "title": "Microorganisms 2022 (Garin et al.): Vi Khuẩn Không Điển Hình Trong Viêm Phổi Cộng Đồng Người Lớn & Chiến Lược Kháng Sinh Kinh Nghiệm",
    "titleEn": "Atypical Pathogens in Adult Community-Acquired Pneumonia and Implications for Empiric Antibiotic Treatment: A Narrative Review",
    "authors": "Nicolas Garin, Christophe Marti, Amine Skali Lami, Virginie Prendki",
    "journal": "Microorganisms",
    "organization": "Microorganisms (MDPI) • Geneva University Hospitals (HUG), Thụy Sĩ",
    "year": 2022,
    "doi": "10.3390/microorganisms10122326",
    "sourceUrl": "https://doi.org/10.3390/microorganisms10122326",
    "file": "2022-microorganisms-atypical-pathogens-adult-cap.mdx",
    "specialty": "pulmo",
    "specialty2": "infect",
    "conditionKey": "pneumonia",
    "problemLabels": [
      "atypical-cap-pathogens",
      "empiric-antibiotic-cap",
      "macrolide-resistance",
      "beta-lactam-monotherapy-vs-combination",
      "antimicrobial-de-escalation"
    ],
    "icd10": [
      "J18.9",
      "J15.7",
      "A48.1"
    ],
    "design": "clinical-review",
    "phase": "State-of-the-Art Narrative Review & Critical Appraisal of Landmark RCTs",
    "blinding": "not-applicable",
    "centerScope": "multicenter-intl",
    "hypothesisType": "conceptual-framework",
    "sampleSize": null,
    "followUpDuration": "Tổng hợp bằng chứng đến 2022 (ổn định lâm sàng ngày 7 [BiCAP] & tử vong 90 ngày [CAP-START])",
    "asianData": true,
    "populationTags": [
      "adults",
      "hospitalized-cap",
      "severe-cap-icu"
    ],
    "population": "Bệnh nhân người lớn mắc Viêm phổi mắc phải cộng đồng (CAP) từ mức độ nhẹ–trung bình nhập khoa nội tổng quát đến CAP nặng điều trị tại ICU/HDU.",
    "interventionClass": "antimicrobial-pkpd",
    "drug": "Beta-lactam (Ceftriaxone, Amoxicillin/clavulanate) phối hợp Macrolide (Azithromycin) / Doxycycline hoặc Fluoroquinolone hô hấp",
    "intervention": "Khởi trị kháng sinh kinh nghiệm bao phủ vi khuẩn không điển hình (Beta-lactam + Macrolide/Doxycycline hoặc Fluoroquinolone hô hấp) kết hợp chiến lược xuống thang (de-escalation) sau 48–72 giờ khi PCR/vi sinh âm tính và lâm sàng ổn định.",
    "comparatorType": "active-control",
    "primaryEndpointCategory": "clinical-recovery",
    "primaryEndpoint": "Tỷ lệ đạt ổn định lâm sàng tại ngày 7 (BiCAP), tỷ lệ tử vong chung / tử vong 90 ngày (Eliakim-Raz 2012, CAP-START) và hiệu năng chẩn đoán hội chứng / Multiplex PCR.",
    "outcomeDirection": "mixed-coprimary",
    "impactVerdict": "practice-informing",
    "keyResults": "Gánh nặng toàn cầu 2019: ~600 triệu ca LRTI/CAP & 2,5 triệu tử vong; > 50% không xác định được tác nhân | Dịch tễ nội viện: M. pneumoniae 5–8% (kháng Macrolide 53% Tây Thái Bình Dương, 10% Đông Nam Á, 8% Châu Mỹ, 5% Châu Âu), Legionella spp. 3–5%, C. pneumoniae < 1% (PCR) | Tiếp cận hội chứng thất bại (dự đoán < 50% căn nguyên) | Eliakim-Raz (28 RCTs): tử vong chung RR 1,14 (95% CI 0,84–1,55) | BiCAP (N = 580): đơn trị Beta-lactam thất bại non-inferiority ổn định lâm sàng ngày 7 (chênh tuyệt đối 7,6%; 95% CI -0,8% đến 16%; phân nhóm không điển hình HR 0,33; 95% CI 0,13–0,85) | CAP-START: tử vong 90 ngày 9,0% vs 11,1% vs 8,8% nhưng 39% nhánh Beta-lactam vi phạm phác đồ.",
    "primaryMetric": {
      "measure": "RR",
      "interventionRate": "BiCAP (N = 580): chênh ổn định ngày 7 +7,6% nghiêng về phối hợp; HR 0,33 ở nhóm không điển hình",
      "controlRate": "CAP-START tử vong 90d: 9,0% Beta-lactam vs 11,1% BL+Macrolide vs 8,8% FQ",
      "effectEstimate": 1.14,
      "ciLower": 0.84,
      "ciUpper": 1.55,
      "rawDiffText": "Eliakim-Raz (28 RCTs) tử vong chung: RR 1,14 (95% CI 0,84–1,55) | BiCAP (N = 580): chênh ổn định ngày 7 +7,6% (95% CI -0,8% đến 16%); phân nhóm không điển hình HR 0,33 (95% CI 0,13–0,85)",
      "pValue": "Phân hóa theo thiết kế RCT & mức độ nặng CAP"
    },
    "safetyHighlight": "Bỏ sót bao phủ không điển hình gây nguy cơ tử vong cao ở CAP nặng (đặc biệt Legionella spp.). Xét nghiệm kháng nguyên Legionella niệu âm tính chỉ loại trừ L. pneumophila serogroup 1, không loại trừ L. longbeachae (có thể kháng Doxycycline). Tỷ lệ kháng Macrolide của M. pneumoniae đã lên tới 53% tại Tây Thái Bình Dương và 10% tại Đông Nam Á.",
    "robOverall": "not-applicable",
    "gradeCertainty": "moderate",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "viem-phoi-cong-dong",
      "vi-khuan-khong-dien-hinh",
      "khang-sinh-kinh-nghiem",
      "de-khang-macrolide",
      "xuong-thang-khang-sinh"
    ],
    "tags": [
      "Microorganisms",
      "2022",
      "Garin",
      "CAP",
      "Atypical Pathogens",
      "Mycoplasma pneumoniae",
      "Legionella",
      "BiCAP",
      "CAP-START",
      "Antimicrobial Stewardship",
      "Evidence-Based Medicine"
    ],
    "summary": "Bài tổng quan của Nicolas Garin và cộng sự (Microorganisms 2022) mổ xẻ vai trò của vi khuẩn không điển hình (M. pneumoniae 5–8%, Legionella 3–5%, C. pneumoniae < 1%) trong viêm phổi cộng đồng (CAP) người lớn. Tác giả chứng minh tiếp cận theo hội chứng hoàn toàn thất bại (< 50% chính xác), giải mã mâu thuẫn giữa BiCAP (đơn trị Beta-lactam thất bại non-inferiority, chênh ổn định ngày 7 là 7,6%) và CAP-START (39% vi phạm phác đồ), đồng thời khẳng định đồng thuận tuyệt đối phải phủ không điển hình ở CAP nặng và chiến lược xuống thang sau 48–72 giờ ở CAP trung bình.",
    "detailedConclusion": "Không được dựa vào biểu hiện lâm sàng, X-quang ngực hay test nhanh kháng nguyên Legionella niệu âm tính để loại trừ vi khuẩn không điển hình. Mọi bệnh nhân CAP nặng nhập ICU/HDU bắt buộc bao phủ không điển hình ngay từ đầu. Ở CAP mức độ trung bình nhập viện khoa phòng thông thường, khởi đầu phối hợp Beta-lactam IV + Macrolide (hoặc Doxycycline, có cân nhắc dịch tễ đề kháng Macrolide) giúp rút ngắn thời gian đạt ổn định lâm sàng, sau đó chủ động xuống thang (de-escalation) về đơn trị Beta-lactam sau 48–72 giờ khi PCR/vi sinh âm tính và lâm sàng ổn định.",
    "description": "Phân tích chuyên sâu tổng quan của Garin et al. (Microorganisms 2022): Dịch tễ vi khuẩn không điển hình trong CAP người lớn, thất bại của tiếp cận hội chứng, đối chiếu BiCAP vs CAP-START và chiến lược kháng sinh kinh nghiệm – xuống thang.",
    "keyRecommendations": [
      "Loại bỏ hoàn toàn tư duy tiếp cận theo hội chứng (syndromic approach): Triệu chứng lâm sàng và hình ảnh X-quang chỉ dự đoán chính xác < 50% tác nhân gây CAP và không đủ độ tin cậy để bỏ kháng sinh phủ vi khuẩn không điển hình.",
      "Đồng thuận tuyệt đối ở CAP nặng (nhập ICU/HDU): Mọi hướng dẫn lớn (ATS/IDSA 2019, NICE 2019, ERS/ESCMID 2011, JRS 2016) đều bắt buộc bao phủ vi khuẩn không điển hình ngay từ thời điểm nhập viện do nguy cơ tử vong rất cao từ Legionella.",
      "CAP mức độ trung bình nhập viện khoa phòng: Khởi trị phối hợp Beta-lactam IV (Ceftriaxone 1–2 g/ngày hoặc Amoxicillin/clavulanate 1,2 g x 3 lần/ngày) kết hợp Macrolide (Azithromycin 500 mg/ngày) hoặc Doxycycline (100 mg x 2 lần/ngày), sau đó xuống thang về đơn trị Beta-lactam sau 48–72 giờ nếu PCR/vi sinh âm tính và bệnh nhân ổn định.",
      "Cảnh giác đề kháng Macrolide toàn cầu của M. pneumoniae (53% Tây Thái Bình Dương, 10% Đông Nam Á) và giới hạn của test kháng nguyên Legionella niệu (chỉ phát hiện tốt L. pneumophila serogroup 1, bỏ sót L. longbeachae vốn có thể kháng Doxycycline)."
    ],
    "clinicalPearls": [
      "Toàn bộ nhóm vi khuẩn không điển hình (M. pneumoniae, Legionella spp., Chlamydia spp., C. burnetii) đều kháng tự nhiên tuyệt đối với Beta-lactam do không có vách peptidoglycan hoặc chỉ chứa lượng rất nhỏ.",
      "Kết quả test nhanh kháng nguyên Legionella trong nước tiểu âm tính chỉ giúp loại trừ L. pneumophila serogroup 1, hoàn toàn không loại trừ được M. pneumoniae (5–8% ca nội viện) hay L. longbeachae.",
      "CAP-START kết luận đơn trị Beta-lactam không kém hơn nhưng mang 3 hạn chế chí mạng: biên độ không kém hơn 3% quá rộng (chấp nhận tăng tương đối 33% tử vong), tỷ lệ tác nhân không điển hình cực thấp (2,1%), và tới 39% bệnh nhân nhánh Beta-lactam vi phạm phác đồ được thêm thuốc phủ không điển hình.",
      "Multiplex PCR đẩy tỷ lệ phát hiện tác nhân lên 87% (so với 39% của nuôi cấy), nhưng bác sĩ cần thận trọng phân biệt nhiễm trùng cấp tính với tình trạng mang vi khuẩn không triệu chứng (asymptomatic carriage) kéo dài nhiều tuần."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Gánh Nặng CAP & Dịch Tễ Vi Khuẩn Không Điển Hình",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thất Bại Tiếp Cận Hội Chứng, PCR & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Phản Biện Bằng Chứng RCTs & Hướng Dẫn Quốc Tế",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Nhận Định Phản Biện & Thẩm Định GRADE",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Giải Quyết Ca Bệnh & Đúc Kết Thực Hành",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-19"
  },
  {
    "id": "2022-plosntd-dengue-nonvariceal-ugib-risk",
    "slug": "2022-plosntd-dengue-nonvariceal-ugib-risk",
    "code": "STUDY-2022-PLOSNTD-DENGUE-UGIB",
    "trialAcronym": "NHIRD DENGUE-UGIB",
    "title": "PLOS NTD 2022: Nguy Cơ Xuất Huyết Tiêu Hóa Trên Không Do Tăng Áp Lực Tĩnh Mạch Cửa Ngắn, Trung Và Dài Hạn Sau Nhiễm Dengue — Cửa Sổ 30 Ngày Tái Khởi Động Chống Huyết Khối",
    "titleEn": "Short-term, medium-term, and long-term risks of nonvariceal upper gastrointestinal bleeding after dengue virus infection",
    "authors": "Y. W. Chien, H. N. Chuang, Y. P. Wang, G. C. Perng, C. Y. Chi, H. I. Shih",
    "journal": "PLoS Negl Trop Dis",
    "organization": "PLOS Neglected Tropical Diseases / National Health Insurance Research Database (NHIRD, Đài Loan)",
    "year": 2022,
    "doi": "10.1371/journal.pntd.0010039",
    "sourceUrl": "https://doi.org/10.1371/journal.pntd.0010039",
    "file": "2022-plosntd-dengue-nonvariceal-ugib-risk.mdx",
    "specialty": "infect",
    "specialty2": "gi",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "nonvariceal-ugib",
      "antithrombotic-resumption",
      "severe-dengue-prognosis"
    ],
    "icd10": [
      "A97.1",
      "A97.2",
      "K92.2"
    ],
    "design": "retrospective-cohort",
    "phase": "National Population-Based Matched Retrospective Cohort (NHIRD Đài Loan 2002–2012)",
    "blinding": "not-applicable",
    "centerScope": "multicenter-national",
    "hypothesisType": "time-stratified-risk-trajectory",
    "sampleSize": 66335,
    "followUpDuration": "Trung vị 8,11 năm (phân tầng ≤ 30 ngày, 31–365 ngày & > 365 ngày • NHIRD Đài Loan 2002–2012)",
    "asianData": true,
    "populationTags": [
      "asian-cohort",
      "endemic-population",
      "adults"
    ],
    "population": "66.335 người từ Cơ sở dữ liệu Bảo hiểm Y tế Quốc gia Đài Loan (NHIRD) kết hợp Hệ thống Bệnh truyền nhiễm phải báo cáo (2002–2012): gồm 13.267 bệnh nhân nhiễm Dengue xác định phòng thí nghiệm (RT-PCR, cô lập virus hoặc IgM/IgG; nhóm ≥ 65 tuổi chiếm 14,2%) bắt cặp ngẫu nhiên 1:4 theo tuổi, giới, vùng cư trú và năm/tháng khởi phát với 53.068 đối chứng không mắc Dengue; loại trừ tiền sử xuất huyết tiêu hóa, ung thư tiêu hóa, bệnh mạch máu ruột hoặc rối loạn đông máu trước ngày chỉ số.",
    "interventionClass": "prognostic-scoring",
    "drug": "Phơi nhiễm Nhiễm virus Dengue xác định phòng thí nghiệm (DENV) & Đánh giá an toàn tái khởi động thuốc chống huyết khối (Aspirin / Kháng đông)",
    "intervention": "Phân tích động học nguy cơ xuất huyết tiêu hóa trên không do tăng áp lực tĩnh mạch cửa (NVUGIB) qua 3 cửa sổ thời gian (≤ 30 ngày, 31–365 ngày, > 365 ngày) bằng hồi quy Cox đa biến và mô hình rủi ro phân bố phụ Fine & Gray kiểm soát tử vong cạnh tranh, hiệu chỉnh bệnh đồng mắc và thuốc nền trong 6 tháng trước.",
    "comparatorType": "matched-non-dengue",
    "primaryEndpointCategory": "severity-prognosis",
    "primaryEndpoint": "Nhập viện vì xuất huyết tiêu hóa trên không do tăng áp lực tĩnh mạch cửa (nonvariceal upper GI bleeding — NVUGIB) xác định theo mã chẩn đoán ICD-9-CM chuẩn hóa trong 3 giai đoạn thời gian (≤ 30 ngày, 31–365 ngày và > 365 ngày).",
    "outcomeDirection": "mixed-coprimary",
    "impactVerdict": "practice-informing",
    "keyResults": "Giai đoạn cấp (≤ 30 ngày): 15,14 vs 0,27 ca/1.000 người-tháng → aHR 55,40 (95% CI 32,17–95,42; p < 0,0001); Fine & Gray aSHR 55,34 (32,10–95,44; p < 0,0001); tỷ lệ mắc tuyệt đối 30 ngày = 1,47% (195/13.267) | Trung hạn (31–365 ngày): 0,16 vs 0,19/1.000 người-tháng → aHR 0,80 (0,51–1,26; p = 0,338) | Dài hạn (> 365 ngày): 0,19 vs 0,18/1.000 người-tháng → aHR 0,99 (0,86–1,15; p = 0,936) | Tổng sau 30 ngày: aHR 0,97 (0,84–1,12; p = 0,692) | Nhóm đã từng bị XHTH cấp (n = 195): trung hạn aHR 0,55 (0,05–6,18; p = 0,631), dài hạn aHR 1,78 (0,89–3,55; p = 0,103) — không tăng có ý nghĩa | Phân tầng tuổi pha cấp: tỷ lệ tuyệt đối cao nhất ở ≥ 65t (31,27/1.000 người-tháng) nhưng aHR cao nhất ở ≤ 50t (85,42 vs 73,68 ở 51–64t vs 31,78 ở ≥ 65t); sau 30 ngày mọi nhóm tuổi đều trở về mức nền.",
    "primaryMetric": {
      "measure": "aHR",
      "interventionRate": "Cấp (≤30d): 15,14/1.000 người-tháng (1,47%) • Sau 30d: 0,16–0,19",
      "controlRate": "Cấp (≤30d): 0,27/1.000 người-tháng • Sau 30d: 0,18–0,19",
      "effectEstimate": 0.97,
      "ciLower": 0.84,
      "ciUpper": 1.12,
      "rawDiffText": "Cấp (≤30d): aHR 55,40 (32,17–95,42; p < 0,0001) | Trung hạn: aHR 0,80 | Dài hạn: aHR 0,99 | Tổng sau 30d: aHR 0,97 (0,84–1,12; p = 0,692)",
      "pValue": "< 0,0001 (≤30d) • 0,692 (>30d)"
    },
    "safetyHighlight": "Cửa sổ nguy cơ xuất huyết tiêu hóa trên bùng nổ hoàn toàn gói gọn trong 30 ngày đầu (aHR 55,40; tỷ lệ tuyệt đối 1,47%, riêng ≥ 65 tuổi đạt 31,27/1.000 người-tháng). Sau mốc 30 ngày, nguy cơ trở về mức nền quần thể ở mọi nhóm tuổi — ngay cả ở 195 bệnh nhân từng bị XHTH cấp.",
    "robOverall": "some-concerns",
    "gradeCertainty": "moderate",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "xuat-huyet-tieu-hoa",
      "chong-huyet-khoi",
      "tien-luong"
    ],
    "tags": [
      "PLoS Negl Trop Dis",
      "2022",
      "Dengue",
      "NVUGIB",
      "Upper GI Bleeding",
      "NHIRD Taiwan",
      "Fine and Gray",
      "Aspirin",
      "Antithrombotic",
      "Retrospective Cohort",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu đoàn hệ hồi cứu quy mô quốc gia tại Đài Loan (Chien et al., PLoS Negl Trop Dis 2022; 13.267 ca Dengue xác định xét nghiệm bắt cặp 1:4 với 53.068 đối chứng, trung vị theo dõi 8,11 năm) chứng minh nguy cơ xuất huyết tiêu hóa trên không do tăng áp lực tĩnh mạch cửa (NVUGIB) tăng đột biến 55 lần trong 30 ngày đầu (aHR 55,40; aSHR 55,34; tỷ lệ tuyệt đối 1,47%), nhưng hoàn toàn trở về mức nền quần thể ở giai đoạn trung hạn (31–365 ngày: aHR 0,80) và dài hạn (> 365 ngày: aHR 0,99; tổng sau 30 ngày aHR 0,97), kể cả ở nhóm đã từng bị XHTH cấp tính.",
    "detailedConclusion": "Gia tăng nguy cơ xuất huyết tiêu hóa trên sau nhiễm virus Dengue là một biến cố ngắn hạn khu trú hoàn toàn trong cửa sổ 30 ngày đầu. Tại mốc 30 ngày sau khởi phát khi xuất huyết cấp đã kiểm soát ổn định và tiểu cầu hồi phục, bác sĩ lâm sàng hoàn toàn có căn cứ dịch tễ học vững chắc để tái khởi động liệu pháp kháng tiểu cầu (Aspirin) hoặc kháng đông nhằm dự phòng biến cố huyết khối tắc stent/mạch máu mà không làm tăng nguy cơ tái xuất huyết tiêu hóa trung và dài hạn.",
    "description": "Đoàn hệ quốc gia Đài Loan NHIRD (Chien et al., PLoS Negl Trop Dis 2022; N = 66.335, theo dõi 8,11 năm): Dengue làm tăng vọt NVUGIB trong ≤ 30 ngày (aHR 55,40), nhưng sau 30 ngày nguy cơ hoàn toàn trở về mức nền (aHR 0,97; p = 0,692) — căn cứ an toàn tái khởi động Aspirin/kháng đông.",
    "keyRecommendations": [
      "Cửa sổ nguy cơ NVUGIB bùng nổ chỉ giới hạn trong giai đoạn cấp ≤ 30 ngày (15,14 vs 0,27 ca/1.000 người-tháng; aHR 55,40; aSHR Fine & Gray 55,34; p < 0,0001), với tỷ lệ mắc tuyệt đối toàn quần thể là 1,47% (195/13.267).",
      "Sau mốc 30 ngày, nguy cơ NVUGIB hoàn toàn trở về mức nền ở cả giai đoạn trung hạn 31–365 ngày (aHR 0,80; p = 0,338) và dài hạn > 365 ngày (aHR 0,99; p = 0,936; tổng thể > 30 ngày: aHR 0,97; p = 0,692).",
      "Ngay cả ở phân nhóm 195 bệnh nhân Dengue đã trải qua XHTH cấp trong 30 ngày đầu, nguy cơ tái xuất huyết trung hạn (aHR 0,55; p = 0,631) và dài hạn (aHR 1,78; 95% CI 0,89–3,55; p = 0,103) đều không tăng có ý nghĩa thống kê.",
      "Phân tầng tuổi chỉ rõ nghịch lý dịch tễ: người cao tuổi ≥ 65 tuổi chịu gánh nặng tỷ lệ tuyệt đối cao nhất pha cấp (31,27/1.000 người-tháng) dù aHR tương đối thấp hơn người trẻ (31,78 vs 85,42 ở ≤ 50 tuổi); nhưng mọi lứa tuổi đều an toàn sau 30 ngày, ủng hộ tái khởi động Aspirin/kháng đông đúng thời điểm."
    ],
    "clinicalPearls": [
      "Phân biệt rõ nguy cơ tuyệt đối và nguy cơ tương đối theo tuổi: Bệnh nhân ≥ 65 tuổi có nền bệnh mạch máu/loét tiêu hóa cao sẵn nên tỷ số aHR pha cấp thấp hơn (31,78 vs 85,42 ở ≤ 50 tuổi), nhưng tỷ lệ xuất huyết thực tế cao gấp đôi toàn đoàn hệ (31,27 vs 15,14/1.000 người-tháng) — cần giám sát xuất huyết cực chặt trong 30 ngày đầu.",
      "Tác động cạnh tranh của tử vong (competing risk) đã được kiểm chứng bằng mô hình Fine & Gray (aSHR 55,34 gần như trùng khớp aHR 55,40), xác nhận kết quả không bị bóp méo do sai lệch sống sót.",
      "Ở bệnh nhân có stent phủ thuốc (DES) từng bị NVUGIB trong đợt Dengue cấp, việc trì hoãn tái khởi động Aspirin quá 30 ngày sau khi đã hồi phục hoàn toàn mang lại rủi ro huyết khối tắc stent vượt xa nguy cơ xuất huyết dài hạn vốn đã trở về mức nền (aHR 0,97).",
      "Lưu ý ranh giới dữ liệu bảo hiểm (NHIRD): Cần cá thể hóa đánh giá tổn thương nội soi dạ dày-tá tràng (nếu có) và duy trì bảo vệ niêm mạc bằng PPI theo chỉ định tiêu chuẩn khi tái khởi động kháng tiểu cầu ở người cao tuổi."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Khoảng Trống Tái Khởi Động Chống Huyết Khối",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế Đoàn Hệ NHIRD, Fine & Gray & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Động Học Nguy Cơ 3 Giai Đoạn & Phân Tầng Tuổi",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định ROBINS-I",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-02"
  },
  {
    "id": "2022-renfail-procalcitonin-hemodialysis-infection-meta",
    "slug": "2022-renfail-procalcitonin-hemodialysis-infection-meta",
    "code": "STUDY-2022-RENFAIL-PCT-HD-META",
    "trialAcronym": "PCT-HD-META",
    "title": "Renal Failure 2022: Giá Trị Chẩn Đoán Của Procalcitonin (PCT) Trong Nhiễm Trùng Vi Khuẩn Ở Bệnh Nhân Lọc Máu Chu Kỳ — Tổng Quan Hệ Thống & Phân Tích Gộp",
    "titleEn": "Diagnostic value of procalcitonin for bacterial infections in patients undergoing hemodialysis: a systematic review and meta-analysis",
    "authors": "Tao M, Zheng D, Liang X, He Q, Zhang W",
    "journal": "Ren Fail",
    "organization": "Renal Failure / Zhejiang Provincial People's Hospital (Trung Quốc)",
    "year": 2022,
    "doi": "10.1080/0886022X.2021.2021236",
    "sourceUrl": "https://doi.org/10.1080/0886022X.2021.2021236",
    "file": "2022-renfail-procalcitonin-hemodialysis-infection-meta.mdx",
    "specialty": "renal",
    "specialty2": "infect",
    "conditionKey": "esrd-hemodialysis",
    "problemLabels": [
      "hemodialysis-infection",
      "procalcitonin-cutoff",
      "uremic-chronic-inflammation",
      "bacterial-vs-noninfectious"
    ],
    "icd10": [
      "N18.6",
      "Z99.2",
      "A41.9",
      "T82.7"
    ],
    "design": "meta-analysis",
    "phase": "Systematic Review & Bivariate Diagnostic Meta-Analysis (PRISMA • 7 Studies)",
    "blinding": "not-applicable",
    "centerScope": "multicenter-intl",
    "hypothesisType": "diagnostic-prognostic-synthesis",
    "sampleSize": 1444,
    "followUpDuration": "Tìm kiếm PubMed, EMBASE, Cochrane đến 21/08/2021 (7 nghiên cứu: 4 tiến cứu, 3 hồi cứu)",
    "asianData": true,
    "populationTags": [
      "maintenance-hemodialysis",
      "adults-pooled",
      "asian-cohort"
    ],
    "population": "1.444 bệnh nhân lọc máu chu kỳ (430 đợt nhiễm trùng vi khuẩn; tỷ lệ mắc 29.8%) từ 7 nghiên cứu chẩn đoán (4 tiến cứu, 3 hồi cứu); trong đó 4 nghiên cứu khảo sát song song CRP trên 1.279 bệnh nhân (392 đợt nhiễm trùng, 30.6%). Loại trừ bệnh nhân suy thận chưa lọc máu và thẩm phân phúc mạc.",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Procalcitonin (PCT) huyết thanh lấy trước lọc máu (pre-HD; ngưỡng tối ưu ≥ 1.5 ng/mL)",
    "intervention": "Phân tích gộp hiệu năng chẩn đoán của Procalcitonin huyết thanh (mô hình hiệu ứng cố định hai biến, STATA 16.0 MIDAS), phân tích dưới nhóm theo ngưỡng cắt (0.5 vs 0.685–0.85 vs 1.5–15.5 ng/mL) và hiệu ứng lọc thải PCT qua màng lọc.",
    "comparatorType": "crp-wbc-standard",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Độ nhạy gộp, độ đặc hiệu gộp, SROC AUC, tỷ số chênh chẩn đoán (DOR), tỷ số khả dĩ dương/âm (PLR/NLR) và xác suất sau xét nghiệm (Fagan plot) của PCT so sánh đối đầu trực tiếp với CRP trong chẩn đoán nhiễm trùng vi khuẩn.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "PCT gộp (7 NC, n = 1.444): SROC AUC 0.92 (95% CI 0.90–0.94), độ nhạy 0.90 (0.85–0.94), độ đặc hiệu 0.83 (0.56–0.95), DOR 47 (11–209), PLR 5.4 (1.7–16.9), NLR 0.12 (0.07–0.20) | Đối đầu CRP (4 NC, n = 1.279): SROC AUC 0.84 (0.80–0.87), độ nhạy 0.80 (0.53–0.93), độ đặc hiệu 0.75 (0.55–0.88), DOR 12 (2–68) | Fagan plot (xác suất trước test 30%): PCT (+) nâng lên 70% vs CRP (+) 58% | Dưới nhóm ngưỡng cắt cao (1.5–15.5 ng/mL): Spec 0.89 (0.81–0.94), PLR 7.8 (4.5–13.7), DOR 51 (24–108) → khuyến cáo ngưỡng tối ưu ≥ 1.5 ng/mL và bắt buộc lấy máu trước ca lọc (màng lọc đào thải 46.6% PCT).",
    "primaryMetric": {
      "measure": "DOR",
      "interventionRate": "PCT: SROC AUC 0.92 (0.90–0.94) • Sens 0.90 • Spec 0.83 • PLR 5.4 • NLR 0.12",
      "controlRate": "CRP: SROC AUC 0.84 (0.80–0.87) • Sens 0.80 • Spec 0.75 • DOR 12 (2–68)",
      "effectEstimate": 47,
      "ciLower": 11,
      "ciUpper": 209,
      "rawDiffText": "PCT DOR 47 (11–209) vs CRP DOR 12 (2–68) | Ngưỡng PCT ≥ 1.5 ng/mL: Spec 0.89, PLR 7.8, DOR 51 (24–108)",
      "pValue": "Deek p = 0.77 (không sai lệch xuất bản) • I² = 88% (PCT)"
    },
    "safetyHighlight": "Độ dị biệt cao (I² = 88% ở PCT, 79% ở CRP), nguy cơ sai lệch QUADAS-2 cao ở khâu chọn bệnh nhân (nhiều thiết kế bệnh-chứng) và 4/7 nghiên cứu chưa quy định trước ngưỡng cắt; chưa đăng ký PROSPERO. Đặc biệt, màng lọc đào thải tới 46.6% PCT — lấy máu sau ca lọc sẽ gây âm tính giả nghiêm trọng.",
    "robOverall": "high",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "loc-mau-chu-ky",
      "procalcitonin",
      "viem-man-ure-huyet",
      "dau-an-sinh-hoc",
      "sepsis",
      "meta-analysis",
      "tong-quan-prisma"
    ],
    "tags": [
      "Ren Fail",
      "2022",
      "Procalcitonin",
      "PCT",
      "CRP",
      "Hemodialysis",
      "ESRD",
      "Meta-Analysis",
      "PRISMA",
      "QUADAS-2",
      "Bacterial Infection",
      "Evidence-Based Medicine"
    ],
    "summary": "Tổng quan hệ thống và phân tích gộp 7 nghiên cứu chẩn đoán (N = 1.444 bệnh nhân lọc máu chu kỳ; 430 đợt nhiễm khuẩn) khẳng định Procalcitonin vượt trội CRP với SROC AUC 0.92 (so với 0.84), độ nhạy 0.90, độ đặc hiệu 0.83 và DOR 47 (so với 12). Ngưỡng cắt ≥ 1.5 ng/mL tối ưu hóa độ đặc hiệu (0.89, PLR 7.8), đồng thời bắt buộc lấy mẫu trước ca lọc máu vì một ca lọc đào thải tới 46.6% PCT.",
    "detailedConclusion": "Không áp dụng ngưỡng PCT 0.25–0.5 ng/mL của dân số chung cho bệnh nhân lọc máu chu kỳ (44% người lọc máu không nhiễm trùng có PCT nền 0.6–1.5 ng/mL). Ngưỡng cắt ≥ 1.5 ng/mL lấy trước ca lọc máu (pre-HD) giúp tối ưu hóa độ đặc hiệu (0.89) và hạn chế lạm dụng kháng sinh. Với giá trị trung gian như PCT 0.95 ng/mL, cần cấy máu 2 vị trí, tầm soát ổ nhiễm kỹ và theo dõi động học PCT trước ca lọc tiếp theo.",
    "description": "Phân tích gộp của Tao và cs (Ren Fail 2022; 7 nghiên cứu, N = 1.444): PCT vượt trội CRP trong chẩn đoán nhiễm trùng vi khuẩn ở bệnh nhân lọc máu chu kỳ (AUC 0.92 vs 0.84; DOR 47 vs 12), khuyến cáo ngưỡng tối ưu ≥ 1.5 ng/mL và lấy máu trước ca lọc.",
    "keyRecommendations": [
      "Thiết lập ngưỡng cắt PCT chuẩn cho lọc máu chu kỳ: Không dùng ngưỡng 0.25–0.5 ng/mL của dân số có chức năng thận bình thường; khuyến cáo ngưỡng ≥ 1.5 ng/mL để đạt độ đặc hiệu 0.89, PLR 7.8 và DOR 51.",
      "Ưu tiên PCT hơn CRP khi nghi nhiễm trùng vi khuẩn: PCT đạt SROC AUC 0.92 (Sens 90%, Spec 83%, DOR 47), vượt trội so với CRP (AUC 0.84, Sens 80%, Spec 75%, DOR 12); trên đồ thị Fagan (xác suất trước test 30%), PCT (+) nâng xác suất sau test lên 70% so với 58% của CRP.",
      "Chuẩn hóa thời điểm lấy máu trước ca lọc (pre-HD): Một ca lọc máu làm giảm nồng độ PCT từ 0.23 xuống 0.12 ng/mL (đào thải 46.6% qua màng lọc), do đó lấy mẫu sau lọc máu gây âm tính giả.",
      "Thận trọng với vùng nền 0.6–1.5 ng/mL: Tới 44% bệnh nhân lọc máu không nhiễm trùng có PCT trong khoảng này; cần kết hợp cấy máu 2 vị trí, tầm soát ổ nhiễm và đo động học PCT sau 24–48 giờ trước ca lọc kế tiếp."
    ],
    "clinicalPearls": [
      "Ở người lọc máu không nhiễm trùng, nồng độ PCT trung vị nền đã ở mức 0.24–0.26 ng/mL và tới 44% trường hợp tăng nhẹ 0.6–1.5 ng/mL do giảm thanh thải thận và viêm u-rê huyết — nếu dùng ngưỡng 0.5 ng/mL, độ đặc hiệu tụt xuống chỉ còn 0.70.",
      "Ngưỡng thấp 0.685–0.85 ng/mL cho độ nhạy rất cao 0.95 và NLR cực thấp 0.06 (hữu ích khi cần loại trừ), trong khi ngưỡng ≥ 1.5 ng/mL tối ưu hóa khẳng định bệnh (Spec 0.89, PLR 7.8).",
      "Không có hiệu ứng ngưỡng có ý nghĩa thống kê (Spearman p = 0.760 cho PCT; p = 0.600 cho CRP) và không có sai lệch xuất bản (Deek p = 0.77), nhưng độ dị biệt I² = 88% đòi hỏi diễn giải gắn chặt bối cảnh lâm sàng.",
      "Luôn lưu ý mốc thời gian lấy mẫu PCT trên phiếu xét nghiệm tại phòng Cấp cứu hoặc đơn vị Thận nhân tạo: mẫu rút ngay sau lọc máu có thể giảm gần một nửa nồng độ thực."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Mục Tiêu Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế PRISMA, Thống Kê & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Đối Đầu PCT vs CRP & Phân Tích Ngưỡng Cắt",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định QUADAS-2",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-01"
  },
  {
    "id": "2020-eclinicalmedicine-eltrombopag-dengue-thrombocytopenia",
    "slug": "2020-eclinicalmedicine-eltrombopag-dengue-thrombocytopenia",
    "code": "STUDY-2020-ECLINM-ELTROMBOPAG-DENGUE",
    "trialAcronym": "ELTROMBOPAG-DENGUE II",
    "title": "EClinicalMedicine 2020: Hiệu Quả Và Độ An Toàn Của Eltrombopag Trong Điều Trị Giảm Tiểu Cầu Ở Bệnh Nhân Sốt Xuất Huyết Dengue Vừa Đến Nặng — RCT Pha II",
    "titleEn": "Investigation of the efficacy and safety of eltrombopag to correct thrombocytopenia in moderate to severe dengue patients - a phase II randomized controlled clinical trial",
    "authors": "Sajib Chakraborty, S. Alam, M. Sayem, et al.",
    "journal": "EClinicalMedicine",
    "organization": "EClinicalMedicine (The Lancet Discovery Science) • 3 Trung Tâm Dhaka, Bangladesh",
    "year": 2020,
    "doi": "10.1016/j.eclinm.2020.100624",
    "sourceUrl": "https://doi.org/10.1016/j.eclinm.2020.100624",
    "file": "2020-eclinicalmedicine-eltrombopag-dengue-thrombocytopenia.mdx",
    "specialty": "infect",
    "specialty2": "hema",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "dengue-thrombocytopenia",
      "prophylactic-platelet-transfusion",
      "platelet-dynamics",
      "severe-dengue-prognosis"
    ],
    "icd10": [
      "A97.0",
      "A97.1",
      "D69.6"
    ],
    "design": "rct",
    "phase": "Phase II Open-Label Randomized Controlled Trial (3-Arm 1:1:1)",
    "blinding": "open-label",
    "centerScope": "multicenter-national",
    "hypothesisType": "superiority",
    "sampleSize": 109,
    "followUpDuration": "7 ngày theo dõi liên tục (Điều trị Eltrombopag 3 ngày: Ngày 0–2 • Đánh giá chính Ngày 7)",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "asian-cohort",
      "adults",
      "endemic-population"
    ],
    "population": "109 bệnh nhân từ 15–65 tuổi (101 hoàn thành theo dõi) nhập viện tại 3 bệnh viện ở Dhaka, Bangladesh (10–12/2019), chẩn đoán xác định Dengue (NS1+, IgM/IgG+) kèm giảm tiểu cầu mức độ vừa đến nặng (PLT < 100 × 10⁹/L).",
    "interventionClass": "antiviral-immunomodulatory",
    "drug": "Eltrombopag (TPO Receptor Agonist đường uống 25 mg/ngày hoặc 50 mg/ngày × 3 ngày)",
    "intervention": "Phân nhóm ngẫu nhiên 1:1:1 thành Group-1 (Eltrombopag 25 mg/ngày × 3 ngày + SoC WHO), Group-2 (Eltrombopag 50 mg/ngày × 3 ngày + SoC WHO) so với nhóm chứng chỉ nhận điều trị chuẩn theo WHO.",
    "comparatorType": "standard-of-care",
    "primaryEndpointCategory": "clinical-recovery",
    "primaryEndpoint": "Tỷ lệ bệnh nhân hồi phục tiểu cầu hoàn toàn (PLT > 150 × 10⁹/L — ngưỡng dưới bình thường LNL) vào Ngày 7 sau khi gia nhập thử nghiệm.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Hồi phục PLT > 150 × 10⁹/L Ngày 7: 90,9% (Group-1: 25 mg; OR 8,33 [2,11–32,80], p = 0,0024) và 91,4% (Group-2: 50 mg; OR 8,89 [2,26–34,89], p = 0,0017) vs 54,5% nhóm chứng | PLT trung bình Ngày 7: 332 ± 92 và 371 ± 111 vs 194 ± 96 × 10⁹/L (p < 0,0001) | Đạt mốc xuất viện WHO (PLT > 50 × 10⁹/L) Ngày 4: 97,1% (50 mg) và 84,8% (25 mg) vs 69,7% chứng | Ngưng xuất huyết DHF độ II sau Ngày 4: 13/14 BN nhóm Eltrombopag vs 4/10 BN nhóm chứng tiếp tục xuất huyết kéo dài | Không có biến cố huyết khối trên siêu âm Doppler hay tăng độc tính gan cấp.",
    "primaryMetric": {
      "measure": "OR",
      "effectEstimate": 8.89,
      "ciLower": 2.26,
      "ciUpper": 34.89,
      "interventionRate": "91,4% (32/35 — 50 mg) • 90,9% (30/33 — 25 mg)",
      "controlRate": "54,5% (18/33 — Điều trị chuẩn WHO)",
      "rawDiffText": "Hồi phục PLT > 150 × 10⁹/L Ngày 7: Group-2 (50 mg) OR = 8,89 [2,26–34,89] (p = 0,0017) • Group-1 (25 mg) OR = 8,33 [2,11–32,80] (p = 0,0024)",
      "pValue": "0,0017 (50 mg) • 0,0024 (25 mg)",
      "nnt": 3
    },
    "safetyHighlight": "Liệu trình ngắn 3 ngày không làm tăng biến cố tiêu hóa (9–15% vs 12%, p > 0,05), không gây độc tính gan cấp (tăng AST/ALT tương đương nhóm chứng) và không ghi nhận biến cố huyết khối tĩnh mạch nào trên siêu âm Doppler ổ bụng Ngày 4 & Ngày 7, dù có 10 BN vượt PLT > 450 × 10⁹/L vào Ngày 7.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "giam-tieu-cau",
      "truyen-tieu-cau",
      "khang-virus-dengue"
    ],
    "tags": [
      "EClinicalMedicine",
      "The Lancet",
      "2020",
      "Dengue",
      "Eltrombopag",
      "TPO-RA",
      "Thrombocytopenia",
      "Phase II RCT",
      "A-IPC",
      "Evidence-Based Medicine"
    ],
    "summary": "Thử nghiệm lâm sàng ngẫu nhiên có đối chứng pha II, nhãn mở, đa trung tâm của Chakraborty và cộng sự (EClinicalMedicine 2020; 109 bệnh nhân phân nhóm 1:1:1, 101 hoàn thành) đánh giá Eltrombopag đường uống 25 mg hoặc 50 mg/ngày trong 3 ngày ở bệnh nhân Dengue giảm tiểu cầu (< 100 × 10⁹/L). Thuốc nâng tỷ lệ hồi phục tiểu cầu Ngày 7 lên 90,9%–91,4% so với 54,5% ở nhóm chứng (p ≤ 0,0024), tăng mạnh chỉ số tiểu cầu trẻ A-IPC từ Ngày 4 và không ghi nhận huyết khối hay độc tính gan cấp; tuy nhiên hiệu quả chỉ bắt đầu rõ từ Ngày 4 do độ trễ sinh học kích thích tủy xương.",
    "detailedConclusion": "Eltrombopag ngắn hạn (25–50 mg/ngày × 3 ngày) là giải pháp sinh học đường uống đầy triển vọng giúp thúc đẩy hồi phục tiểu cầu và chấm dứt xuất huyết độ II ở bệnh nhân Dengue có giảm tiểu cầu vừa–nặng mà không gây độc tính gan hay huyết khối. Tuy nhiên, do độ trễ sinh học 3–4 ngày, thiết kế nhãn mở và cỡ mẫu pha II nhỏ (n = 101), Eltrombopag KHÔNG phải thuốc cấp cứu nâng tiểu cầu tức thì trong 24–48 giờ đầu và bắt buộc phối hợp trên nền tảng bù dịch chuẩn WHO.",
    "description": "Thử nghiệm RCT pha II của Chakraborty et al. (EClinicalMedicine 2020; n = 109): Eltrombopag 25–50 mg/ngày × 3 ngày giúp 91% bệnh nhân Dengue hồi phục tiểu cầu > 150 × 10⁹/L vào Ngày 7 (OR 8,33–8,89) nhưng cần lưu ý độ trễ sinh học 3–4 ngày.",
    "keyRecommendations": [
      "Duy trì phác đồ bù dịch chuẩn theo WHO là nền tảng cốt lõi kiểm soát thoát huyết tương; tuyệt đối KHÔNG truyền khối tiểu cầu dự phòng khi chưa có xuất huyết nghiêm trọng.",
      "Eltrombopag đường uống 25 mg/ngày hoặc 50 mg/ngày trong 3 ngày liên tiếp nâng xác suất hồi phục tiểu cầu (> 150 × 10⁹/L) vào Ngày 7 lên 90,9%–91,4% so với 54,5% ở nhóm chứng (OR 8,33–8,89; NNT ≈ 3).",
      "Nhận thức rõ độ trễ sinh học 3–4 ngày (time-lag effect): Eltrombopag cần thời gian kích thích mẫu tiểu cầu trưởng thành tại tủy xương nên KHÔNG có tác dụng nâng tiểu cầu tức thì trong 24–48 giờ đầu của giai đoạn sốc/nguy hiểm.",
      "Hồ sơ an toàn ngắn hạn thuận lợi (không tăng độc tính gan cấp hay huyết khối trên siêu âm Doppler Ngày 4 & 7), nhưng vẫn cần thận trọng loại trừ bệnh nhân có bệnh gan mạn, AST/ALT > 5× UNL hoặc tiền sử huyết khối tĩnh mạch cửa."
    ],
    "clinicalPearls": [
      "Cơ chế sinh học trực tiếp được xác thực: Chỉ số tiểu cầu chưa trưởng thành tuyệt đối (A-IPC) đo trên máy Sysmex XN-2000 tăng vượt trội từ Ngày 4 đến Ngày 7 (p < 0,05), chứng minh Eltrombopag thực sự giải phóng tủy xương khỏi tình trạng ức chế cấp do virus Dengue.",
      "Mốc xuất viện an toàn WHO (PLT > 50 × 10⁹/L vào Ngày 4): Nhánh 50 mg đạt tới 97,1% (34/35) và nhánh 25 mg đạt 84,8% (28/33) so với chỉ 69,7% (23/33) ở nhóm chứng — gợi ý tiềm năng rút ngắn thời gian nằm viện.",
      "Cảnh giác hiện tượng tăng tiểu cầu dội ngược (rebound thrombocytosis): Có 7 BN ở nhánh 50 mg và 3 BN ở nhánh 25 mg đạt PLT > 450 × 10⁹/L vào Ngày 7 — tuy chưa ghi nhận huyết khối lâm sàng nhưng nhấn mạnh lý do chỉ dùng liệu trình ngắn 3 ngày và ưu tiên liều 25 mg khi cân bằng hiệu quả–an toàn.",
      "Thiết kế nhãn mở (open-label) và cỡ mẫu pha II (n = 101) đòi hỏi các thử nghiệm pha III mù đôi đa trung tâm đánh giá kết cục xuất huyết nặng trước khi đưa vào khuyến cáo thường quy."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh Sinh Học & Cơ Chế Eltrombopag",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế RCT Pha II, CONSORT & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Hiệu Quả, Động Học PLT & Độ An Toàn",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật, Độ Trễ Sinh Học & RoB 2.0",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-19"
  },
  {
    "id": "2017-infection-nlr-mlr-fever",
    "slug": "2017-infection-nlr-mlr-fever",
    "code": "STUDY-2017-INFECTION-NLR-MLR",
    "trialAcronym": "NLR-MLR FEVER",
    "title": "Infection 2017: Vai Trò Của Tỷ Số Neutrophil/Lymphocyte (NLR) & Monocyte/Lymphocyte (MLR) Trong Chẩn Đoán Nhiễm Khuẩn Ở Bệnh Nhân Sốt",
    "titleEn": "Role of neutrophil to lymphocyte and monocyte to lymphocyte ratios in the diagnosis of bacterial infection in patients with fever",
    "authors": "S. S. Nilssen, R. Mo, G. E. Eide, A. Naess, H. Sjursen",
    "journal": "Infection",
    "organization": "Infection / Haukeland University Hospital (Bergen, Na Uy)",
    "year": 2017,
    "doi": "10.1007/s15010-016-0972-1",
    "sourceUrl": "https://doi.org/10.1007/s15010-016-0972-1",
    "file": "2017-infection-nlr-mlr-fever.mdx",
    "specialty": "infect",
    "specialty2": "icu",
    "conditionKey": "sepsis",
    "problemLabels": [
      "acute-fever-triage",
      "nlr-mlr-biomarker",
      "bacterial-vs-noninfectious"
    ],
    "icd10": [
      "R50.9",
      "A41.9",
      "B34.9"
    ],
    "design": "diagnostic-accuracy",
    "phase": "Retrospective Observational Cohort (Prospective Diagnostic Follow-up)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "diagnostic-discrimination",
    "sampleSize": 299,
    "followUpDuration": "Nhập viện đến chẩn đoán xác định (sốt < 7 ngày vs 7–21 ngày)",
    "asianData": false,
    "populationTags": [
      "hospitalized-fever",
      "ed-adults"
    ],
    "population": "299 bệnh nhân nhập viện vì sốt chưa rõ nguyên nhân tại Bệnh viện Đại học Haukeland (Bergen, Na Uy, 2001–2004), loại trừ bệnh bạch cầu cấp (leukemia), giữ lại 26 bệnh nhân suy giảm miễn dịch (24 ghép tạng/tủy, 2 HIV).",
    "interventionClass": "biomarker-diagnostics",
    "drug": "NLR (Neutrophil-to-Lymphocyte Ratio), MLR (Monocyte-to-Lymphocyte Ratio), Complete Blood Count",
    "intervention": "Tính toán tỷ số NLR và MLR từ công thức máu ngoại vi tự động lúc nhập viện (Cell-Dyn 4000, Advia 120) để phân biệt nhiễm khuẩn, nhiễm virus và sốt phi nhiễm trùng, đồng thời đánh giá tương tác theo thời gian sốt trước nhập viện (< 7 ngày vs 7–21 ngày).",
    "comparatorType": "crp-wbc-standard",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Hiệu năng phân biệt nhiễm khuẩn (ROC AUC), phát hiện sớm nhiễm trùng huyết (septicemia) so với WBC/Neutrophils/CRP truyền thống và ảnh hưởng của thời gian sốt trước nhập viện.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "NLR nhiễm khuẩn trung vị 7.94 (IQR 4.47–15.02) vs không nhiễm trùng 3.78 (p < 0.001) vs virus 0.63 (p = 0.010) | MLR nhiễm khuẩn 0.70 vs không nhiễm trùng 0.35 (p < 0.001) vs virus 0.14 (p = 0.005) | Sốt cấp < 7 ngày: Septicemia (n = 18) có NLR vọt lên 15.69 (p = 0.006) trong khi WBC (p = 0.559), Neutrophils (p = 0.677) và CRP (p = 0.615) thất bại hoàn toàn | Cơ chế cốt lõi: giảm lympho nghiêm trọng (0.7 vs 1.3 × 10⁹/L; p < 0.001) | AUC NLR = 0.708, MLR = 0.688.",
    "primaryMetric": {
      "measure": "AUC",
      "interventionRate": "NLR Septicemia (<7d): 15.69",
      "controlRate": "Nhiễm khuẩn khác: 7.88–8.18",
      "rawDiffText": "AUC NLR = 0.708 | AUC MLR = 0.688 | Septicemia (<7d): NLR 15.69 (p = 0.006) vs WBC/CRP thất bại (p > 0.55)",
      "pValue": "0.006"
    },
    "safetyHighlight": "Độ đặc hiệu tổng thể ở mức trung bình (AUC ~0.69–0.71) do chồng lấp với bệnh tự miễn/ung thư và hiệu lực suy giảm rõ khi sốt kéo dài ≥ 7 ngày; cần phiên giải chặt chẽ theo mốc thời gian sốt.",
    "robOverall": "some-concerns",
    "gradeCertainty": "moderate",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dau-an-sinh-hoc",
      "nlr-mlr",
      "chan-doan-sot",
      "sepsis"
    ],
    "tags": [
      "Infection",
      "2017",
      "NLR",
      "MLR",
      "Sốt Cấp Tính",
      "Nhiễm Trùng Huyết",
      "Sepsis",
      "Công Thức Máu",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu quan sát trên 299 bệnh nhân sốt nhập viện tại Đại học Haukeland (Na Uy) chứng minh NLR và MLR phân biệt có ý nghĩa nhiễm khuẩn với nhiễm virus và nguyên nhân phi nhiễm trùng. Đặc biệt ở bệnh nhân sốt cấp < 7 ngày, NLR phát hiện xuất sắc nhiễm trùng huyết (trung vị 15.69, p = 0.006) nhờ bắt trọn tín hiệu giảm lympho (0.7 vs 1.3 × 10⁹/L), trong khi WBC, bạch cầu trung tính và CRP hoàn toàn thất bại.",
    "detailedConclusion": "Ở bệnh nhân sốt cấp tính (< 7 ngày) có WBC và CRP nằm ở vùng xám, không bao giờ chỉ dừng lại ở hai chỉ số này. Giá trị NLR tăng vọt (đặc biệt ≥ 13–15, thúc đẩy bởi giảm lympho bào sâu) là cờ đỏ chỉ điểm nhiễm trùng huyết/nhiễm khuẩn nặng cần cấy máu khẩn và khởi đầu kháng sinh phổ rộng tĩnh mạch ngay lập tức; luôn phiên giải gắn liền thời gian sốt và bệnh cảnh lâm sàng tổng thể.",
    "description": "Phân tích chuyên sâu nghiên cứu của Nilssen et al. (Infection 2017, N = 299): Tỷ số NLR & MLR từ công thức máu cơ bản phân biệt nhiễm khuẩn vs virus/phi nhiễm trùng và phát hiện vượt trội nhiễm trùng huyết (NLR 15.69) khi WBC và CRP thất bại.",
    "keyRecommendations": [
      "Tỷ số NLR và MLR ở nhóm nhiễm khuẩn cao vượt trội so với nhóm không nhiễm trùng (NLR 7.94 vs 3.78, p < 0.001; MLR 0.70 vs 0.35, p < 0.001) và nhóm nhiễm virus (NLR 0.63, p = 0.010; MLR 0.14, p = 0.005).",
      "Với bệnh nhân sốt cấp tính (< 7 ngày), NLR tăng vọt (trung vị 15.69 ở nhóm nhiễm trùng huyết; p = 0.006) vượt xa khả năng phân biệt của WBC (p = 0.559), Neutrophils (p = 0.677) và CRP (p = 0.615).",
      "Cơ chế then chốt tạo nên sức mạnh của NLR là tình trạng giảm bạch cầu lympho nghiêm trọng (lymphopenia: trung vị 0.7 vs 1.3 × 10⁹/L; p < 0.001) phản ánh stress miễn dịch/chết tế bào theo chương trình trong nhiễm trùng nặng.",
      "Bắt buộc phiên giải NLR và MLR theo thời gian khởi phát sốt: hiệu năng đạt tối ưu trong tuần đầu (< 7 ngày) và suy giảm có ý nghĩa khi sốt kéo dài 7–21 ngày (NLR 8.43 vs 4.33, p = 0.005; MLR 0.71 vs 0.41, p = 0.001)."
    ],
    "clinicalPearls": [
      "NLR và MLR là hai chỉ số '0 đồng' chiết xuất ngay từ công thức máu ngoại vi tại mọi tuyến y tế, giúp giải tỏa vùng xám khi WBC tăng nhẹ và CRP ở ngưỡng trung gian.",
      "Đừng bao giờ bỏ sót cột Lymphocytes trên tờ công thức máu: chính sự sụt giảm sâu lympho (< 0.7 × 10⁹/L) mới là động lực đẩy NLR vượt ngưỡng 15 trong nhiễm trùng huyết sớm.",
      "Do tương quan nội tại rất mạnh giữa NLR và MLR (Spearman's rho = 0.78, p < 0.001), trong thực hành lâm sàng và mô hình hồi quy chỉ nên dùng độc lập từng chỉ số (ưu tiên NLR vì AUC nhỉnh hơn: 0.708 vs 0.688).",
      "Hiệu năng phân loại chung ở mức khá (AUC ~0.69–0.71) và có chồng lấp với bệnh tự miễn/ác tính, do đó NLR/MLR là công cụ bổ trợ phân tầng nguy cơ chứ không thay thế khám lâm sàng và cấy máu."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Đặt Vấn Đề Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Quần Thể & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả Cốt Lõi & So Sánh Sinh Học",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-28"
  },
  {
    "id": "2017-plosone-hba1c-radiology-pulmonary-tb-diabetes",
    "slug": "2017-plosone-hba1c-radiology-pulmonary-tb-diabetes",
    "code": "STUDY-2017-PLOSONE-HBA1C-PTB-DM",
    "trialAcronym": "HbA1c-PTB-Radiology",
    "title": "PLoS ONE 2017: Tác Động Của Mức Kiểm Soát Đường Huyết (HbA1c) Lên Hình Ảnh Học Của Lao Phổi Ở Bệnh Nhân Đái Tháo Đường — Phân Tích CXR & CT Ngực",
    "titleEn": "The impact of glycemic status on radiological manifestations of pulmonary tuberculosis in diabetic patients",
    "authors": "Huang LK, Wang HH, Lai YC, Chang SC",
    "journal": "PLoS ONE",
    "organization": "PLoS ONE / National Yang-Ming University Hospital (Đài Loan)",
    "year": 2017,
    "doi": "10.1371/journal.pone.0179750",
    "sourceUrl": "https://doi.org/10.1371/journal.pone.0179750",
    "file": "2017-plosone-hba1c-radiology-pulmonary-tb-diabetes.mdx",
    "specialty": "infect",
    "specialty2": "pulmo",
    "conditionKey": "tb",
    "problemLabels": [
      "tb-diabetes-comorbidity",
      "atypical-radiology-ptb",
      "hba1c-glycemic-control",
      "cxr-ct-chest"
    ],
    "icd10": [
      "A15.0",
      "A15.3",
      "E11.9"
    ],
    "design": "retrospective-cohort",
    "phase": "Single-Center Retrospective Matched Comparative Study (CXR + CT)",
    "blinding": "open-label",
    "centerScope": "single-center",
    "hypothesisType": "diagnostic-prognostic-synthesis",
    "sampleSize": 428,
    "followUpDuration": "Hồi cứu 01/01/2010 – 21/12/2015; đánh giá hình ảnh CXR/CT trước điều trị",
    "asianData": true,
    "populationTags": [
      "asian-cohort",
      "t2dm",
      "adults"
    ],
    "population": "428 bệnh nhân lao phổi có cấy Mycobacterium tuberculosis dương tính và có CXR trước điều trị tại Bệnh viện Đại học Quốc lập Dương Minh (Đài Loan): 214 bệnh nhân ĐTĐ (nhóm TB DM; 123 người có CT ngực) và 214 bệnh nhân không ĐTĐ ghép cặp 1:1 theo tuổi, giới (nhóm TB). Nhóm TB DM chia theo HbA1c ≤ 8.0% (N = 101 CXR / 51 CT) và > 8.0% (N = 113 CXR / 72 CT).",
    "interventionClass": "biomarker-diagnostics",
    "drug": "Phân tích hình ảnh học CXR & CT ngực theo mức HbA1c (cutoff 8.0%)",
    "intervention": "Đối chiếu biểu hiện hình ảnh học (dạng điển hình/không điển hình, mức lan rộng NTRDA, đông đặc, hạch, tràn dịch màng phổi, nốt/khối, đa hang, vị trí tổn thương) giữa lao phổi có ĐTĐ và không ĐTĐ, rồi giữa hai phân nhóm kiểm soát đường huyết.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "severity-prognosis",
    "primaryEndpoint": "Tỷ lệ biểu hiện không điển hình trên CXR và mức độ lan rộng tổn thương; tiêu chí phụ: các dấu hiệu CT ngực không điển hình (đông đặc phân thùy/thùy, hạch, tràn dịch, nốt/khối > 1 cm, > 1 hang, vị trí tổn thương).",
    "outcomeDirection": "harm-negative",
    "impactVerdict": "practice-informing",
    "keyResults": "CXR không điển hình: ĐTĐ 28.0% vs không ĐTĐ 17.3% (P = 0.011); tiến triển xa 9.3% vs 2.3% (P = 0.003) | Trong ĐTĐ, HbA1c > 8.0% vs ≤ 8.0%: CXR không điển hình 36.3% vs 18.8% (P < 0.001), tiến triển xa 15.0% vs 3.0% (P < 0.001) | CT: > 1 hang 31.9% vs 5.9% (P < 0.001), hạch 23.6% vs 7.8% (P = 0.028), thâm nhiễm toàn bộ các thùy 48.6% vs 29.4% (P = 0.041) | CT chỉ giúp xác định lao ngay ở 4/11 ca (36.4%) có CXR không điển hình và HbA1c > 8.0%.",
    "primaryMetric": {
      "measure": "Tỷ lệ CXR không điển hình",
      "interventionRate": "HbA1c > 8.0%: 36.3% (41/113)",
      "controlRate": "HbA1c ≤ 8.0%: 18.8% (19/101)",
      "rawDiffText": "Chênh lệch tuyệt đối 17.5 điểm % (gấp ~1.9 lần); ĐTĐ vs không ĐTĐ: 28.0% vs 17.3%",
      "pValue": "< 0.001"
    },
    "safetyHighlight": "Chậm nghĩ tới lao ở bệnh nhân ĐTĐ kiểm soát kém có thể khiến tổn thương tiến triển xa (15.0% ở HbA1c > 8.0%) và kéo dài lây nhiễm cộng đồng; nghiên cứu không ghi nhận biến cố an toàn của can thiệp vì là nghiên cứu hình ảnh quan sát.",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "unknown",
    "topicTags": [
      "lao-khoa",
      "dau-an-sinh-hoc",
      "tien-luong"
    ],
    "tags": [
      "PLoS ONE",
      "2017",
      "Pulmonary Tuberculosis",
      "Diabetes Mellitus",
      "HbA1c",
      "Chest Radiograph",
      "Chest CT",
      "Atypical Radiology",
      "Evidence-Based Medicine"
    ],
    "summary": "Nghiên cứu hồi cứu ghép cặp tại Đài Loan cho thấy lao phổi ở bệnh nhân đái tháo đường có hình ảnh không điển hình và lan rộng hơn nhóm không ĐTĐ. Hiệu ứng rõ nhất ở HbA1c > 8.0%: CXR không điển hình 36.3% (so với 18.8%), đa hang 31.9% (so với 5.9%) và thâm nhiễm toàn bộ các thùy 48.6% (so với 29.4%).",
    "detailedConclusion": "Không loại trừ lao phổi ở bệnh nhân đái tháo đường chỉ vì tổn thương nằm ở vị trí 'không điển hình' (thùy dưới, thùy giữa, đông đặc, tràn dịch màng phổi). Khi HbA1c > 8.0%, cần chủ động làm xét nghiệm vi sinh (AFB, Xpert MTB/RIF, cấy) ngay từ đầu. Bằng chứng đến từ một trung tâm hồi cứu ở vùng dịch tễ lao cao nên cần thận trọng khi ngoại suy.",
    "description": "Phân tích nghiên cứu của Huang và cs (PLoS ONE 2017, N = 428): ĐTĐ, đặc biệt HbA1c > 8.0%, làm tăng biểu hiện không điển hình và lan rộng của lao phổi trên CXR và CT ngực.",
    "keyRecommendations": [
      "Bệnh nhân ĐTĐ có tổn thương phổi: duy trì chỉ số nghi ngờ lao cao, kể cả khi tổn thương ở thùy dưới, thùy giữa, đông đặc thùy hoặc kèm tràn dịch màng phổi.",
      "HbA1c > 8.0% làm tăng gấp ~1.9 lần biểu hiện không điển hình trên CXR (36.3% vs 18.8%) và tăng tổn thương tiến triển xa (15.0% vs 3.0%).",
      "Làm sớm xét nghiệm vi sinh trực tiếp (soi đờm AFB, Xpert MTB/RIF, cấy) thay vì chỉ điều trị như viêm phổi cộng đồng.",
      "CT ngực không thay thế được vi sinh: chỉ cho chẩn đoán xác định ngay ở 4/11 ca (36.4%) CXR không điển hình có HbA1c > 8.0%."
    ],
    "clinicalPearls": [
      "Ở ĐTĐ kiểm soát kém, lao phổi có thể 'giống viêm phổi thùy': đông đặc thùy dưới, tràn dịch màng phổi, thiếu hình ảnh xơ nốt/hang đỉnh phổi.",
      "Ngưỡng HbA1c 8.0% trong nghiên cứu chia rõ hai kiểu hình ảnh: ≤ 8.0% thiên về lao sau sơ nhiễm điển hình (81.2%), > 8.0% thiên về không điển hình, rải rác và đa hang.",
      "Nhóm ĐTĐ có thâm nhiễm toàn bộ các thùy ở 40.7% (CT), cao hơn nhóm không ĐTĐ (22.8%): đừng dừng lại ở một vùng tổn thương trên CXR.",
      "Tối ưu hóa đường huyết là một phần của điều trị lao, nhưng nghiên cứu này chưa chứng minh hiệu quả của can thiệp đó trên hình ảnh học."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Bối Cảnh & Động Lực Nghiên Cứu",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Thiết Kế, Quần Thể & Phân Loại Hình Ảnh",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Kết Quả CXR & CT Theo ĐTĐ Và HbA1c",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định RoB",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-11-30"
  },
  {
    "id": "2016-infection-bacterial-coinfection-dengue",
    "slug": "2016-infection-bacterial-coinfection-dengue",
    "code": "STUDY-2016-INFECTION-DENGUE-BACTERIAL-COINFECTION",
    "trialAcronym": "DENGUE-CB SR",
    "title": "Infection 2016: Đồng Nhiễm Vi Khuẩn & Nhiễm Khuẩn Huyết Đồng Thời Ở Bệnh Nhân Sốt Xuất Huyết Dengue — Cơ Chế Hai Chiều, Thang Điểm DDIS & Cảnh Báo Đỏ Lâm Sàng",
    "titleEn": "Bacterial coinfections in dengue virus disease: what we know and what is still obscure about an emerging concern",
    "authors": "Mattia Trunfio, Alessia Savoldi, Ottavia Viganò, Antonella d’Arminio Monforte",
    "journal": "Infection",
    "organization": "Infection (Springer) / University of Milan — Systematic Review",
    "year": 2016,
    "doi": "10.1007/s15010-016-0927-6",
    "sourceUrl": "https://doi.org/10.1007/s15010-016-0927-6",
    "file": "2016-infection-bacterial-coinfection-dengue.mdx",
    "specialty": "infect",
    "specialty2": "icu",
    "conditionKey": "dengue-fever",
    "problemLabels": [
      "severe-dengue-prognosis",
      "mortality",
      "hyponatremia",
      "bacterial-vs-noninfectious",
      "procalcitonin-cutoff"
    ],
    "icd10": [
      "A97.1",
      "A97.2",
      "A41.9",
      "N17.9"
    ],
    "design": "systematic-review",
    "phase": "Systematic Review (PubMed 01/1943–03/2016: 26 Case Reports + 3 Core CB Cohorts + 12 BC/CB Studies)",
    "blinding": "not-applicable",
    "centerScope": "multicenter-intl",
    "hypothesisType": "epidemiologic-diagnostic-synthesis",
    "sampleSize": null,
    "followUpDuration": "Truy vấn PubMed 01/1943–03/2016 • Đánh giá DDIS trong 24h đầu nhập viện & kết cục tử vong nội viện",
    "asianData": true,
    "populationTags": [
      "hospitalized-dengue",
      "adults-pooled",
      "asian-cohort",
      "endemic-population"
    ],
    "population": "Bệnh nhân Sốt xuất huyết Dengue (DF, DHF, DSS) nhập viện được chẩn đoán đồng nhiễm vi khuẩn (BC) hoặc nhiễm khuẩn huyết đồng thời (CB) xác định bằng cấy vi khuẩn (culture-proven); tổng hợp từ 26 báo cáo ca bệnh, 3 nghiên cứu đoàn hệ hồi cứu chuyên sâu về CB (Lee 2005, See 2013, Thein 2015) và 12 nghiên cứu báo cáo số liệu BC/CB.",
    "interventionClass": "prognostic-scoring",
    "drug": "Thang điểm DDIS (≥ 4 điểm), Bạch cầu WBC ≥ 6.000/µL, Procalcitonin (PCT), Cấy máu vi khuẩn (+), Kháng sinh kinh nghiệm IV",
    "intervention": "Hệ thống hóa dịch tễ học, căn nguyên vi sinh nội sinh, cơ chế tương tác sinh học hai chiều DEV–vi khuẩn (phá vỡ hàng rào niêm mạc, giảm TLRs/ADE, nội độc tố LPS) và chiến lược phát hiện sớm CB bằng thang điểm DDIS (5 thông số trong 24h đầu), dấu hiệu đỏ WBC ≥ 6.000/µL và Procalcitonin.",
    "comparatorType": "severity-strata",
    "primaryEndpointCategory": "diagnostic-performance",
    "primaryEndpoint": "Tỷ lệ nhiễm khuẩn huyết đồng thời (CB) theo phân tầng độ nặng (DF, DHF/DSS, ≥ 65 tuổi, suy thận cấp ARF), tỷ lệ tử vong liên quan CB và hiệu năng dự đoán sớm của thang điểm DDIS ≥ 4 điểm cùng cảnh báo đỏ WBC ≥ 6.000/µL.",
    "outcomeDirection": "positive-superior",
    "impactVerdict": "practice-informing",
    "keyResults": "Tỷ lệ CB chung: 0,18%–7% BN Dengue nhập viện | Tăng vọt theo độ nặng: 7%–8,1% ở DHF/DSS • 17,4% ở người cao tuổi ≥ 65 tuổi bị DHF • 42,8% ở DHF có suy thận cấp (ARF) | Tỷ lệ tử vong nhóm CB: 16,7%–28,5% (chiếm 14,3%–44,4% tổng số ca tử vong do Dengue) | Thang điểm DDIS ≥ 4 điểm (Mạch ≥ 90, WBC ≥ 6.000/µL, Hct < 40%, Na+ < 135 mmol/L, Ure ≥ 5 mmol/L): Độ nhạy 94,4% dự đoán CB | WBC ≥ 6.000/µL trong giai đoạn nguy hiểm tăng nguy cơ tử vong gần 10 lần | Tác nhân chủ yếu là vi khuẩn thường trú nội sinh (S. aureus MSSA/MRSA, E. coli, K. pneumoniae, S. typhi, Streptococcus spp., E. faecalis) gây nhiễm khuẩn huyết nguyên phát.",
    "primaryMetric": {
      "measure": "Sens",
      "interventionRate": "DDIS ≥ 4: Độ nhạy 94,4% dự đoán CB • CB ở DHF + ARF: 42,8%",
      "controlRate": "CB chung BN Dengue nhập viện: 0,18%–7% • Tử vong nhóm CB: 16,7%–28,5%",
      "rawDiffText": "DDIS ≥ 4: Độ nhạy 94,4% | WBC ≥ 6.000/µL: tăng nguy cơ tử vong gần 10 lần | CB góp mặt trong 14,3%–44,4% ca tử vong Dengue",
      "pValue": "N/A (Tổng quan hệ thống)"
    },
    "safetyHighlight": "Bỏ sót nhiễm khuẩn huyết đồng thời ở bệnh nhân Dengue sốt kéo dài > 5 ngày có thể dẫn tới sốc nhiễm khuẩn và tử vong (16,7%–28,5%); ngược lại lạm dụng kháng sinh rộng rãi thúc đẩy kháng thuốc. Cảnh giác cạm bẫy phản ứng chéo huyết thanh (Widal dương giả trong Dengue; Dengue IgM dương giả trong Leptospira/Brucella).",
    "robOverall": "some-concerns",
    "gradeCertainty": "low",
    "fragilityIndex": null,
    "fundingSource": "public-academic",
    "topicTags": [
      "dengue",
      "sepsis",
      "ha-natri-mau",
      "procalcitonin",
      "tien-luong",
      "ton-thuong-than-cap"
    ],
    "tags": [
      "Infection",
      "2016",
      "Dengue",
      "Bacterial Coinfection",
      "Concurrent Bacteremia",
      "DDIS Score",
      "Procalcitonin",
      "Systematic Review",
      "Evidence-Based Medicine"
    ],
    "summary": "Tổng quan hệ thống tiên phong của Mattia Trunfio và cộng sự (Infection 2016; truy vấn PubMed 1943–2016, chỉ nhận ca xác định bằng cấy vi khuẩn) làm sáng tỏ hiện tượng đồng nhiễm vi khuẩn ở bệnh nhân Dengue. Tỷ lệ nhiễm khuẩn huyết đồng thời (CB) tăng vọt từ 0,18–7% chung lên 17,4% ở người ≥ 65 tuổi bị DHF và 42,8% ở DHF có suy thận cấp, với tử vong 16,7–28,5%. Thang điểm DDIS ≥ 4 đạt độ nhạy 94,4% và WBC ≥ 6.000/µL là dấu hiệu cảnh báo đỏ làm tăng nguy cơ tử vong gần 10 lần.",
    "detailedConclusion": "Không được mặc định mọi trường hợp sốt kéo dài sau ngày thứ 5 ở bệnh nhân Sốt xuất huyết Dengue là diễn tiến virus đơn thuần. Ở nhóm nguy cơ cao (tuổi cao, đái tháo đường, DHF/DSS, suy thận cấp) hoặc có dấu hiệu cảnh báo đỏ (WBC ≥ 6.000/µL, DDIS ≥ 4 điểm), cần cấy máu ngay lập tức ở 2 vị trí và khởi động kháng sinh kinh nghiệm tĩnh mạch phủ Gram âm đường ruột cùng Staphylococcus aureus, kết hợp Procalcitonin để loại trừ và tránh lạm dụng kháng sinh vô căn cứ.",
    "description": "Tổng quan hệ thống của Trunfio et al. (Infection 2016; 1943–2016): Nhiễm khuẩn huyết đồng thời xuất hiện ở 7–8,1% DHF/DSS và 42,8% DHF suy thận cấp, tử vong 16,7–28,5%; thang điểm DDIS ≥ 4 đạt độ nhạy 94,4% và WBC ≥ 6.000/µL tăng nguy cơ tử vong gần 10 lần.",
    "keyRecommendations": [
      "Chủ động tầm soát nhiễm khuẩn huyết đồng thời (CB) ở bệnh nhân Dengue sốt kéo dài > 5 ngày, đặc biệt ở người cao tuổi ≥ 65 tuổi (tỷ lệ CB 17,4%), bệnh nền đái tháo đường, thể DHF/DSS (7%–8,1%) và suy thận cấp (42,8%).",
      "Áp dụng thang điểm DDIS trong 24 giờ đầu nhập viện (5 thông số, mỗi tiêu chí 1 điểm: Mạch ≥ 90 lần/phút, WBC ≥ 6.000/µL, Hct < 40%, Na+ < 135 mmol/L, Ure ≥ 5 mmol/L): Ngưỡng DDIS ≥ 4 đạt độ nhạy 94,4% dự đoán CB.",
      "Nhận diện cảnh báo đỏ cận lâm sàng: Số lượng bạch cầu WBC ≥ 6.000/µL trong giai đoạn nguy hiểm của Dengue làm tăng nguy cơ tử vong lên gần 10 lần; Procalcitonin (PCT) bình thường có giá trị tiên đoán âm rất cao giúp loại trừ CB tại ICU.",
      "Tuân thủ tiêu chuẩn vàng chẩn đoán kết hợp RT-PCR hoặc NS1 cho Dengue và cấy máu vi khuẩn (+) trước kháng sinh; tuyệt đối tránh chẩn đoán dựa đơn thuần vào huyết thanh học vi khuẩn (Widal, IgM) do nguy cơ phản ứng chéo dương tính giả."
    ],
    "clinicalPearls": [
      "Tác nhân gây nhiễm khuẩn huyết đồng thời chủ yếu là vi khuẩn thường trú nội sinh trên cơ thể người (S. aureus MSSA/MRSA, E. coli, K. pneumoniae, S. typhi, Streptococcus spp., E. faecalis) và thường biểu hiện dưới dạng nhiễm khuẩn huyết nguyên phát không rõ ổ khu trú ban đầu.",
      "Cơ chế vòng xoáy bệnh lý hai chiều (Vicious Cycle): Virus Dengue làm tổn thương hàng rào da–niêm mạc ruột và ức chế TLRs (trầm trọng hơn khi có hiện tượng ADE), mở đường cho vi khuẩn dịch chuyển vào máu; ngược lại nội độc tố LPS của vi khuẩn Gram âm kích hoạt và kéo dài sự nhân lên của DEV trong đại thực bào.",
      "Bẫy phản ứng chéo huyết thanh hai chiều: Xét nghiệm Widal dễ dương tính giả ở bệnh nhân Dengue, trong khi Dengue IgM có thể dương tính giả ở bệnh nhân nhiễm Leptospira hoặc Brucella do hiện tượng kích hoạt đa dòng (polyclonal activation).",
      "Thang điểm DDIS = 5/5 ở bệnh nhân Dengue ngày 6 kèm đái tháo đường và sốt kéo dài là chỉ định bắt buộc cấy máu 2 mẫu ngay và khởi động kháng sinh kinh nghiệm tĩnh mạch song song kiểm soát dịch truyền chặt chẽ."
    ],
    "sections": [
      {
        "id": "sec-1",
        "number": 1,
        "title": "Phần 1: Tình Huống & Ca Lâm Sàng Thực Hành",
        "icon": "fa-solid fa-user-doctor"
      },
      {
        "id": "sec-2",
        "number": 2,
        "title": "Phần 2.I: Đặt Vấn Đề & Thiết Kế Tổng Quan",
        "icon": "fa-solid fa-book-medical"
      },
      {
        "id": "sec-3",
        "number": 3,
        "title": "Phần 2.II: Cơ Chế Bệnh Sinh Hai Chiều & Khung PICO",
        "icon": "fa-solid fa-diagram-project"
      },
      {
        "id": "sec-4",
        "number": 4,
        "title": "Phần 2.III: Dịch Tễ, Vi Sinh & Bộ Công Cụ DDIS",
        "icon": "fa-solid fa-chart-column"
      },
      {
        "id": "sec-5",
        "number": 5,
        "title": "Phần 2.IV: Phản Biện Học Thuật & Thẩm Định Bằng Chứng",
        "icon": "fa-solid fa-scale-balanced"
      },
      {
        "id": "sec-6",
        "number": 6,
        "title": "Phần 3: Kết Luận & Giải Quyết Ca Lâm Sàng",
        "icon": "fa-solid fa-gavel"
      }
    ],
    "updatedAt": "2026-12-17"
  }
];

export const KHO_RESEARCH_SLUG_SET: Set<string> = new Set(
  KHO_RESEARCH_STATIC.map((item) => item.slug)
);

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CLINIPORTAL_RESEARCH_SLUGS__ = KHO_RESEARCH_SLUG_SET;
}

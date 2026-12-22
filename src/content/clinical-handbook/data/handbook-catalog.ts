/**
 * CliniPortal — Clinical Handbook Master Catalog
 * Path: src/content/clinical-handbook/data/handbook-catalog.ts
 * 
 * CSDL Master 8 Chuyên khoa, danh mục Bệnh lý và các bài viết Đúc kết Kinh nghiệm MDX
 */

import { HandbookSpecialty, HandbookDisease, HandbookArticle, SpecialtyId } from '../types/handbook.types';

export const HANDBOOK_SPECIALTIES: HandbookSpecialty[] = [
  {
    id: 'truyen-nhiem',
    name: 'Bệnh Truyền Nhiễm & Nhiệt Đới',
    shortName: 'Truyền Nhiễm',
    nameEn: 'Infectious & Tropical Diseases',
    icon: 'fa-virus-covid',
    color: '#0284c7',
    bgColor: 'rgba(2, 132, 199, 0.1)',
    badge: '17 Bệnh lý Trọng tâm',
    description: 'Đúc kết lâm sàng thực chiến từ chẩn đoán huyết thanh học, bẫy xét nghiệm, phác đồ điều trị và nghệ thuật kiểm soát biến chứng truyền nhiễm tại Việt Nam.',
    order: 1,
    diseases: [] // Populated below
  },
  {
    id: 'tim-mach',
    name: 'Tim Mạch Học',
    shortName: 'Tim Mạch',
    nameEn: 'Cardiology',
    icon: 'fa-heart-pulse',
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
    badge: '1 Bệnh lý Trọng tâm',
    description: 'Kinh nghiệm điều trị nội khoa tối ưu (GDMT) hội chứng vành mạn, chỉnh liều tứ trụ suy tim, bẫy nhồi máu cơ tim không ST chênh lên, rối loạn nhịp và kháng đông thực hành.',
    order: 2,
    diseases: []
  },
  {
    id: 'tieu-hoa-gan-mat',
    name: 'Tiêu Hóa & Gan Mật',
    shortName: 'Tiêu Hóa Gan Mật',
    nameEn: 'Gastroenterology & Hepatology',
    icon: 'fa-bacterium',
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.1)',
    badge: 'Đang biên soạn',
    description: 'Xử trí xuất huyết tiêu hóa do vỡ giãn tĩnh mạch thực quản, báng bụng kháng trị, viêm tụy cấp và bệnh gan mạn.',
    order: 3,
    diseases: []
  },
  {
    id: 'ho-hap',
    name: 'Hô Hấp Học',
    shortName: 'Hô Hấp',
    nameEn: 'Pulmonology',
    icon: 'fa-lungs',
    color: '#06b6d4',
    bgColor: 'rgba(6, 182, 212, 0.1)',
    badge: '1 bệnh lý • 1 bài học',
    description: 'Đúc kết phân tầng đợt cấp COPD, kiểm soát cơn hen phế quản nặng, bẫy đọc khí máu động mạch và tràn dịch màng phổi.',
    order: 4,
    diseases: []
  },
  {
    id: 'hoi-suc-cap-cuu',
    name: 'Hồi Sức Cấp Cứu & Chống Độc',
    shortName: 'Hồi Sức Cấp Cứu',
    nameEn: 'Intensive Care & Emergency Medicine',
    icon: 'fa-truck-medical',
    color: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.1)',
    badge: 'Đang biên soạn',
    description: 'Chiến lược hồi sức huyết động, kiểm soát đường thở khó, toan kiềm hỗn hợp và giải độc khẩn cấp tại giường.',
    order: 5,
    diseases: []
  },
  {
    id: 'noi-tiet',
    name: 'Nội Tiết & Chuyển Hóa',
    shortName: 'Nội Tiết',
    nameEn: 'Endocrinology & Metabolism',
    icon: 'fa-dna',
    color: '#8b5cf6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
    badge: 'Đang biên soạn',
    description: 'Kiểm soát đường huyết nội viện, phác đồ DKA/HHS không tụt kali, suy thượng thận cấp và cơn bão giáp.',
    order: 6,
    diseases: []
  },
  {
    id: 'than-tiet-nieu',
    name: 'Thận - Tiết Niệu & Lọc Máu',
    shortName: 'Thận Tiết Niệu',
    nameEn: 'Nephrology & Dialysis',
    icon: 'fa-droplet',
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
    badge: 'Đang biên soạn',
    description: 'Đúc kết xử trí tổn thương thận cấp (AKI), chỉnh liều thuốc theo eGFR/CKD-EPI và hội chứng thận hư.',
    order: 7,
    diseases: []
  },
  {
    id: 'than-kinh',
    name: 'Thần Kinh Học',
    shortName: 'Thần Kinh',
    nameEn: 'Neurology',
    icon: 'fa-brain',
    color: '#6366f1',
    bgColor: 'rgba(99, 102, 241, 0.1)',
    badge: 'EBM 2026 • AHA/ASA 2026',
    description: 'Cửa sổ vàng đột quỵ thiếu máu não cấp, xử trí đột quỵ nội viện (Code Stroke), trạng thái động kinh và chẩn đoán phân biệt yếu liệt chi.',
    order: 8,
    diseases: []
  }
];

// Danh sách các bệnh lý thuộc chuyên khoa Truyền Nhiễm
export const INFECTIOUS_DISEASES: HandbookDisease[] = [
  {
    id: 'viem-gan-a',
    slug: 'viem-gan-a',
    specialtyId: 'truyen-nhiem',
    name: 'Viêm Gan Siêu Vi A (HAV)',
    nameEn: 'Acute Hepatitis A Virus Infection',
    icd10: 'B15',
    icon: 'fa-virus',
    color: '#f59e0b',
    badge: 'EBM 2026 • Phòng Ngừa Suy Gan Cấp',
    summary: 'Đúc kết lâm sàng nhận diện viêm gan A cấp, 3 thể lâm sàng đặc biệt (tái phát, ứ mật kéo dài, suy gan tối cấp), động học Anti-HAV IgM/IgG/RNA, bẫy bội nhiễm HAV trên nền HBV mạn và chiến lược PEP ≤ 14 ngày & tiêm vắc xin chủ động.',
    keyPearlsPreview: [
      'Đỉnh thải vi rút HAV trong phân xảy ra 1–2 tuần TRƯỚC khi vàng da; > 70% trẻ < 6 tuổi không triệu chứng nhưng là nguồn lây thầm lặng',
      'Anti-HAV IgM (+) là tiêu chuẩn vàng chẩn đoán cấp — chỉ chỉ định khi có triệu chứng/tăng men gan để tránh ~13% dương tính giả kéo dài',
      'Bệnh nhân mang HBsAg vào viện vì ALT > 2.000 U/L nhưng HBV DNA thấp: luôn loại trừ bội nhiễm HAV cấp trước khi kê NAs vội vã',
      'Cửa sổ vàng dự phòng sau phơi nhiễm (PEP) là ≤ 14 ngày; tiêm vắc xin HepA 2 mũi là chỉ định bắt buộc cho 100% bệnh nhân bệnh gan mạn nền'
    ],
    guidelines: ['Quyết định 5447/QĐ-BYT (2014)', 'CDC Yellow Book 2026 / ACIP', 'WHO Hepatitis A Position Paper (2023–2025)'],
    order: 1,
    articles: [
      {
        id: 'hav-01-khi-nao-can-nghi-toi-viem-gan-sieu-vi-a',
        slug: 'hav-01-khi-nao-can-nghi-toi-viem-gan-sieu-vi-a',
        diseaseId: 'viem-gan-a',
        specialtyId: 'truyen-nhiem',
        title: 'Khi Nào Cần Nghĩ Tới Viêm Gan Siêu Vi A?',
        subtitle: 'Khung bệnh sinh – dịch tễ phân tử HAV, 3 thể lâm sàng đặc biệt, động học Anti-HAV IgM/IgG/RNA, ma trận CĐPB 8 nguyên nhân, ca bội nhiễm trên nền HBV và phác đồ PEP / tiêm chủng',
        description: 'Phân tích toàn diện cấu trúc & sức đề kháng HAV, 5 nhóm nguy cơ cao, nhận diện thể tái phát – ứ mật kéo dài – suy gan tối cấp, động học dấu ấn huyết thanh học, ca thực chiến bội nhiễm HAV trên người mang HBsAg không hoạt động và chiến lược PEP ≤ 14 ngày.',
        estimatedMinutes: 22,
        tags: [
          'HAV',
          'Viêm gan siêu vi A',
          'Hepatovirus A',
          'Anti-HAV IgM',
          'Suy gan cấp',
          'Bội nhiễm HAV trên nền HBV',
          'Thể ứ mật kéo dài',
          'Thể tái phát',
          'Dự phòng sau phơi nhiễm (PEP)',
          'Vắc xin viêm gan A',
          'QĐ 5447/QĐ-BYT',
          'CDC Yellow Book 2026'
        ],
        keyTakeaway: 'Phá bỏ định kiến "bệnh lành tính": bội nhiễm HAV ở người > 40 tuổi hoặc bệnh gan mạn nền dễ gây suy gan tối cấp; luôn kiểm tra Anti-HAV IgM khi BN mang HBsAg tăng ALT dữ dội nhưng HBV DNA thấp; triển khai PEP ≤ 14 ngày và tiêm vắc xin HepA chủ động.',
        order: 1,
        filePath: 'truyen-nhiem/viem-gan-a/hav-01-khi-nao-can-nghi-toi-viem-gan-sieu-vi-a.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-30',
        evidenceLevel: 'EBM 2026 • QĐ 5447/QĐ-BYT • CDC Yellow Book 2026 / ACIP • WHO 2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây, Khung Bệnh Sinh & Dịch Tễ Học Phân Tử HAV', icon: 'fa-bolt' },
          { id: 'sec-clinical-suspect', number: 2, title: 'Chỉ Định Lâm Sàng: Khi Nào Nghi Ngờ & 3 Thể Lâm Sàng Đặc Biệt', icon: 'fa-magnifying-glass' },
          { id: 'sec-serology-kinetics', number: 3, title: 'Biện Luận Xét Nghiệm Vi Rút Học & Ma Trận Chẩn Đoán Phân Biệt', icon: 'fa-vial-virus' },
          { id: 'sec-pitfalls', number: 4, title: 'Lưới Cạm Bẫy Lâm Sàng & Xét Nghiệm Sống Còn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 5, title: 'Ca Lâm Sàng Thực Chiến: Bội Nhiễm HAV Trên Nền HBV Không Hoạt Động', icon: 'fa-user-doctor' },
          { id: 'sec-management-prevention', number: 6, title: 'Điều Trị Hỗ Trợ, Dự Phòng Sau Phơi Nhiễm (PEP) & Tiêm Chủng Chủ Động', icon: 'fa-shield-halved' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'viem-gan-b',
    slug: 'viem-gan-b',
    specialtyId: 'truyen-nhiem',
    name: 'Viêm Gan Siêu Vi B (HBV)',
    nameEn: 'Chronic Hepatitis B Virus Infection',
    icd10: 'B18.1',
    icon: 'fa-virus',
    color: '#0284c7',
    badge: 'EBM 2026 • Trọng tâm',
    summary: 'Đúc kết toàn diện từ 4 pha tự nhiên, bẫy ngưỡng ALT phòng xét nghiệm, bẫy FibroScan khi gan viêm bùng phát đến nghệ thuật khởi trị vùng xám và phòng ngừa tái hoạt.',
    keyPearlsPreview: [
      'Ngưỡng ALT bình thường thực tế theo AASLD: Nam ≤ 35 U/L, Nữ ≤ 25 U/L (Lab thường lấy 40-50 U/L bỏ sót viêm gan)',
      'Không bao giờ đo độ cứng gan (FibroScan) khi ALT > 5x ULN vì sẽ cho kết quả F4 giả tạo',
      'Anti-HBc IgM (+) không đồng nghĩa 100% viêm gan B cấp (gặp trong 20-30% đợt bùng phát mạn tính)',
      'Định lượng HBsAg (qHBsAg) < 1.000 IU/mL kết hợp HBV DNA < 2.000 IU/mL xác định người mang không hoạt động thực sự'
    ],
    guidelines: ['AASLD 2024/2026 Update', 'EASL 2024 Clinical Practice Guidelines', 'Quyết định 3310/QĐ-BYT'],
    order: 1,
    articles: [
      {
        id: 'hbv-01-tieu-chuan-chan-doan-va-cam-bay',
        slug: 'hbv-01-tieu-chuan-chan-doan-va-cam-bay',
        diseaseId: 'viem-gan-b',
        specialtyId: 'truyen-nhiem',
        title: 'Tiêu Chuẩn Chẩn Đoán Viêm Gan Siêu Vi B & Cạm Bẫy Cận Lâm Sàng',
        subtitle: 'Nhận diện 4 pha tự nhiên, bẫy ngưỡng ALT, bẫy FibroScan và phân tích chuẩn xác bộ dấu ấn huyết thanh',
        description: 'Phân tích đa chiều tiêu chuẩn chẩn đoán nhiễm HBV cấp vs mạn tính, 4 pha sinh học tự nhiên, giải mã bẫy Anti-HBc IgM trong đợt bùng phát và nguyên tắc không đo FibroScan khi men gan tăng vọt.',
        estimatedMinutes: 25,
        tags: ['HBV', 'Tiêu chuẩn chẩn đoán', '4 Pha tự nhiên', 'Bẫy ALT', 'FibroScan', 'qHBsAg', 'EBM 2026'],
        keyTakeaway: 'Luôn đối chiếu ALT với ngưỡng chuẩn AASLD (35/25 U/L) và hoãn đo FibroScan khi ALT > 5x ULN để tránh chẩn đoán nhầm xơ gan F4.',
        order: 1,
        filePath: 'truyen-nhiem/viem-gan-b/hbv-01-tieu-chuan-chan-doan-va-cam-bay.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-08',
        evidenceLevel: 'EBM 2026 • AASLD / EASL / BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-4-phases', number: 2, title: 'Bản Đồ 4 Pha Tự Nhiên Của Nhiễm HBV Mạn Tính', icon: 'fa-diagram-project' },
          { id: 'sec-diagnostic-criteria', number: 3, title: 'Bộ Tiêu Chuẩn Chẩn Đoán Cốt Lõi & Chỉ Định Khởi Trị', icon: 'fa-clipboard-check' },
          { id: 'sec-serology-pitfalls', number: 4, title: 'Cạm Bẫy Huyết Thanh Học (Serology & Anti-HBc IgM)', icon: 'fa-triangle-exclamation' },
          { id: 'sec-alt-fibroscan-pitfalls', number: 5, title: 'Bẫy Ngưỡng ALT Phòng Xét Nghiệm & Bẫy Đo Độ Cứng Gan', icon: 'fa-wave-square' },
          { id: 'sec-qhbsag-role', number: 6, title: 'Tái Hoạt HBV & Phân Tuyến Ngoại Trú - Nội Viện (QĐ 1740)', icon: 'fa-chart-pie' },
          { id: 'sec-bedside-matrix', number: 7, title: 'Bảng Ma Trận Phân Biệt Cấp vs Bùng Phát Mạn', icon: 'fa-table-list' },
          { id: 'sec-case-scenarios', number: 8, title: 'Ca Lâm Sàng Thực Tế & Đúc Kết Xương Máu', icon: 'fa-user-doctor' }
        ]
      },
      {
        id: 'hbv-02-phac-do-dieu-tri-ngoai-tru',
        slug: 'hbv-02-phac-do-dieu-tri-ngoai-tru',
        diseaseId: 'viem-gan-b',
        specialtyId: 'truyen-nhiem',
        title: 'Phác Đồ Điều Trị Viêm Gan Siêu Vi B Mạn Ngoại Trú & Quản Lý Tình Huống Đặc Biệt',
        subtitle: 'Lựa chọn NAs hàng một, chỉnh liều suy thận, quản lý thai kỳ, đồng nhiễm và tiêu chuẩn ngưng thuốc (QĐ 1740/QĐ-BYT)',
        description: 'Hướng dẫn toàn diện phác đồ điều trị ngoại trú: cá thể hóa TDF/TAF/ETV, bảng hiệu chỉnh liều theo eGFR, phác đồ dự phòng lây truyền mẹ sang con (PMTCT), đồng nhiễm HIV/HCV, dự phòng tái hoạt hóa trị và tầm soát ung thư gan định kỳ.',
        estimatedMinutes: 25,
        tags: ['HBV', 'Điều trị ngoại trú', 'TDF', 'TAF', 'ETV', 'Chỉnh liều suy thận', 'Phụ nữ mang thai', 'QĐ 1740/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Ưu tiên TAF hoặc ETV trên người lớn tuổi hoặc suy thận; dùng TDF cho phụ nữ mang thai; tuyệt đối không ngưng NAs ở bệnh nhân xơ gan F4.',
        order: 2,
        filePath: 'truyen-nhiem/viem-gan-b/hbv-02-phac-do-dieu-tri-ngoai-tru.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-09',
        evidenceLevel: 'EBM 2026 • QĐ 1740/QĐ-BYT • EASL / AASLD',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-outpatient-goals', number: 2, title: 'Mục Tiêu & Bộ Tiêu Chuẩn Chỉ Định NAs Ngoại Trú', icon: 'fa-clipboard-check' },
          { id: 'sec-firstline-nas', number: 3, title: 'Phác Đồ Thuốc NAs Hàng Một (TDF vs TAF vs ETV)', icon: 'fa-pills' },
          { id: 'sec-renal-dosing', number: 4, title: 'Bảng Hiệu Chỉnh Liều Dùng Theo eGFR & Thận Nhân Tạo', icon: 'fa-droplet' },
          { id: 'sec-special-populations', number: 5, title: 'Phác Đồ 6 Tình Huống Đặc Biệt Thường Gặp Ngoại Trú', icon: 'fa-hospital-user' },
          { id: 'sec-stopping-criteria', number: 6, title: 'Tiêu Chuẩn Cân Nhắc Ngưng NAs & Theo Dõi Sau Ngưng', icon: 'fa-door-open' },
          { id: 'sec-monitoring-hcc', number: 7, title: 'Lịch Tái Khám Định Kỳ & Tầm Soát Ung Thư Gan (HCC)', icon: 'fa-calendar-check' },
          { id: 'sec-decision-algorithm', number: 8, title: 'Sơ Đồ Thuật Toán Quyết Định & Ray Dẫn Đường Tiếp Cận', icon: 'fa-diagram-project' },
          { id: 'sec-case-scenarios', number: 9, title: 'Ca Lâm Sàng Thực Chiến & Đúc Kết Xương Máu', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'hbv-03-quan-ly-dong-nhiem-va-dong-mac',
        slug: 'hbv-03-quan-ly-dong-nhiem-va-dong-mac',
        diseaseId: 'viem-gan-b',
        specialtyId: 'truyen-nhiem',
        title: 'Quản Lý Các Bệnh Lý Đồng Nhiễm & Đồng Mắc Với Viêm Gan Siêu Vi B Mạn Tính',
        subtitle: 'Phác đồ phối hợp HCV/HIV/HDV, MASLD, đái tháo đường, bảo vệ thận - xương và dự phòng tái hoạt khi hóa trị',
        description: 'Hướng dẫn chuyên sâu quản lý đa bệnh lý: phác đồ DAA cho HBV/HCV, khung xương ARV cho HBV/HIV, Bulevirtide cho HBV/HDV, chiến lược MASLD/T2DM và bảng chỉnh liều NAs suy thận (QĐ 1740/QĐ-BYT).',
        estimatedMinutes: 30,
        tags: ['HBV', 'Đồng nhiễm HCV', 'Đồng nhiễm HIV', 'Đồng nhiễm HDV', 'MASLD', 'Bulevirtide', 'Suy thận', 'Tái hoạt hóa trị', 'QĐ 1740/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Có bệnh đồng nhiễm hoặc đồng mắc là chỉ định khởi trị NAs ngay; ưu tiên TAF/ETV bảo vệ thận và xương; dùng NAs dự phòng trước 2 tuần khi hóa trị Rituximab.',
        order: 3,
        filePath: 'truyen-nhiem/viem-gan-b/hbv-03-quan-ly-dong-nhiem-va-dong-mac.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-09',
        evidenceLevel: 'EBM 2026 • QĐ 1740/QĐ-BYT • EASL / AASLD / APASL',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-concepts', number: 2, title: 'Phân Biệt Khái Niệm & Tác Động Hiệp Đồng Lên Xơ Hóa - Ung Thư Gan', icon: 'fa-diagram-project' },
          { id: 'sec-viral-coinfections', number: 3, title: 'Quản Lý Các Bệnh Đồng Nhiễm Virus (HCV, HIV, HDV)', icon: 'fa-virus' },
          { id: 'sec-metabolic-comorbidities', number: 4, title: 'Quản Lý Bệnh Lý Chuyển Hóa, MASLD & Bệnh Gan Do Rượu (ALD)', icon: 'fa-dna' },
          { id: 'sec-renal-bone-safety', number: 5, title: 'Hồ Sơ An Toàn Thận - Xương & Bảng Hiệu Chỉnh Liều NAs Theo eGFR', icon: 'fa-droplet' },
          { id: 'sec-immunosuppression-flare', number: 6, title: 'Phân Tầng Nguy Cơ & Dự Phòng Tái Hoạt Khi Hóa Trị / Ức Chế Miễn Dịch', icon: 'fa-shield-halved' },
          { id: 'sec-comorbidity-matrix', number: 7, title: 'Bảng Tổng Hợp Chiến Lược Quản Lý & Tương Tác Thuốc', icon: 'fa-table-list' },
          { id: 'sec-pitfalls', number: 8, title: 'Lưới Cạm Bẫy Lâm Sàng Trong Xử Trí Bệnh Đồng Mắc', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 9, title: 'Tuyển Tập 7 Ca Lâm Sàng Thực Chiến & Đúc Kết Xương Máu', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'hbv-04-tai-hoat-uc-che-mien-dich',
        slug: 'hbv-04-tai-hoat-uc-che-mien-dich',
        diseaseId: 'viem-gan-b',
        specialtyId: 'truyen-nhiem',
        title: 'Dự Phòng Tái Hoạt HBV Khi Dùng Thuốc Ức Chế Miễn Dịch & Sinh Học',
        subtitle: 'Bảo vệ bệnh nhân hóa trị, ghép tạng, dùng corticoid liều cao và kháng thể đơn dòng (Rituximab)',
        description: 'Phân tầng nguy cơ tái hoạt bùng phát suy gan cấp theo nhóm thuốc (Anti-CD20, ức chế TNF-alpha, Corticosteroid) và chỉ định dùng thuốc dự phòng kịp thời.',
        estimatedMinutes: 18,
        tags: ['HBV', 'Tái hoạt', 'Rituximab', 'Hóa trị', 'Dự phòng'],
        keyTakeaway: 'Bệnh nhân có Anti-HBc (+) đơn độc khi dùng Rituximab có nguy cơ tái hoạt > 10% -> BẮT BUỘC dùng thuốc kháng virus dự phòng (ETV/TAF) trước khi bắt đầu hóa trị.',
        order: 4,
        filePath: 'truyen-nhiem/viem-gan-b/hbv-04-tai-hoat-uc-che-mien-dich.mdx',
        isDraft: true,
        lastUpdated: '2026-11-07',
        evidenceLevel: 'AGA / AASLD 2024'
      }
    ]
  },
  {
    id: 'viem-gan-c',
    slug: 'viem-gan-c',
    specialtyId: 'truyen-nhiem',
    name: 'Viêm Gan Siêu Vi C (HCV)',
    nameEn: 'Chronic Hepatitis C Virus Infection',
    icd10: 'B18.2',
    icon: 'fa-virus-slash',
    color: '#059669',
    badge: 'EBM 2026 • Đột phá DAA',
    summary: 'Đúc kết toàn diện từ động học HCV RNA vs Anti-HCV, xét nghiệm phản xạ Reflex Testing, phác đồ DAA toàn bộ kiểu gen 8-12 tuần, điều trị suy thận lọc máu đến dự phòng bùng phát HBV và kiểm soát tương tác thuốc tim mạch.',
    keyPearlsPreview: [
      'Anti-HCV (+) chỉ là sẹo huyết thanh; tuyệt đối không khởi trị DAA nếu chưa có xét nghiệm khẳng định vi rút sống (HCV RNA định lượng)',
      '30-50% người bệnh HCV mạn có ALT hoàn toàn bình thường nhưng xơ hóa vẫn âm thầm tiến triển (không dùng ALT để loại trừ bệnh)',
      'Phác đồ DAA pangenotypic (SOF/VEL, G/P) dùng liều tiêu chuẩn an toàn cho mọi mức eGFR kể cả bệnh nhân lọc máu chu kỳ',
      '100% bệnh nhân HCV trước khi dùng DAA phải được tầm soát HBsAg và kê NAs che chắn nếu HBsAg (+) để ngừa viêm gan bùng phát tối cấp'
    ],
    guidelines: ['Quyết định 2855/QĐ-BYT (2024)', 'AASLD-IDSA 2025/2026 HCV Guidance', 'EASL 2024 CPG', 'WHO 2024/2026 Consolidated Guidelines'],
    order: 2,
    articles: [
      {
        id: 'hcv-01-tieu-chuan-chan-doan-va-cam-bay',
        slug: 'hcv-01-tieu-chuan-chan-doan-va-cam-bay',
        diseaseId: 'viem-gan-c',
        specialtyId: 'truyen-nhiem',
        title: 'Tiêu Chuẩn Chẩn Đoán Viêm Gan Siêu Vi C & Cạm Bẫy Cận Lâm Sàng',
        subtitle: 'Nhận diện động học HCV RNA vs Anti-HCV, xét nghiệm phản xạ Reflex Testing, phân tầng xơ hóa APRI/FIB-4/FibroScan và 9 cạm bẫy thực chiến',
        description: 'Hướng dẫn toàn diện từ động học phân tử, tiêu chuẩn chẩn đoán cấp/mạn/lọc máu, xét nghiệm phản xạ reflex testing đến các cạm bẫy men gan bình thường và tiền phân tích men RNase.',
        estimatedMinutes: 25,
        tags: ['HCV', 'Tiêu chuẩn chẩn đoán', 'Reflex Testing', 'Anti-HCV', 'HCV RNA', 'HCVcAg', 'Bẫy Men Gan', 'FibroScan & APRI', 'QĐ 2855/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Anti-HCV (+) chỉ là sẹo huyết thanh (không điều trị DAA nếu chưa có HCV RNA); 30-50% bệnh nhân có men gan bình thường nhưng xơ hóa vẫn âm thầm tiến triển.',
        order: 1,
        filePath: 'truyen-nhiem/viem-gan-c/hcv-01-tieu-chuan-chan-doan-va-cam-bay.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • AASLD / EASL / BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-kinetics', number: 2, title: 'Động Học Dấu Ấn Sinh Học & Ý Nghĩa Lâm Sàng (HCV RNA, HCVcAg, Anti-HCV)', icon: 'fa-dna' },
          { id: 'sec-criteria', number: 3, title: 'Bộ Tiêu Chuẩn Chẩn Đoán Cốt Lõi (Cấp, Mạn, Quần Thể Đặc Biệt)', icon: 'fa-clipboard-check' },
          { id: 'sec-fibrosis', number: 4, title: 'Đánh Giá Giai Đoạn Xơ Hóa Gan Không Xâm Lấn (APRI, FIB-4, FibroScan)', icon: 'fa-wave-square' },
          { id: 'sec-reflex-testing', number: 5, title: 'Chiến Lược Sàng Lọc & Xét Nghiệm Phản Xạ (Reflex HCV RNA Testing)', icon: 'fa-arrows-spin' },
          { id: 'sec-outpatient-pitfalls', number: 6, title: 'Năm Sai Lầm Thường Gặp Tại Phòng Khám Ngoại Trú', icon: 'fa-triangle-exclamation' },
          { id: 'sec-inpatient-pitfalls', number: 7, title: 'Bốn Lỗ Hổng & Cơ Hội Bị Bỏ Sót Tại Nội Viện', icon: 'fa-hospital-user' },
          { id: 'sec-preanalytical', number: 8, title: 'Cạm Bẫy Tiền Phân Tích & Giới Hạn Kỹ Thuật (Men RNase, LOD vs LLOQ)', icon: 'fa-flask-vial' },
          { id: 'sec-serology-matrix', number: 9, title: 'Ma Trận 7 Tổ Hợp Xét Nghiệm & Hành Động Lâm Sàng', icon: 'fa-table-list' },
          { id: 'sec-flowchart-steps', number: 10, title: 'Lưu Đồ 6 Bước Tiếp Cận Chuẩn Hóa Ngoại Trú & Nội Viện', icon: 'fa-diagram-project' },
          { id: 'sec-case-scenarios', number: 11, title: 'Ca Lâm Sàng Thực Tế & Bài Học Xương Máu', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 12, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'hcv-02-phac-do-dieu-tri-ngoai-tru',
        slug: 'hcv-02-phac-do-dieu-tri-ngoai-tru',
        diseaseId: 'viem-gan-c',
        specialtyId: 'truyen-nhiem',
        title: 'Phác Đồ Điều Trị Viêm Gan Siêu Vi C Ngoại Trú & Giám Sát SVR12',
        subtitle: 'Lựa chọn phác đồ DAA toàn bộ kiểu gen (SOF/VEL, G/P, SOF/DAC), quản lý 7 quần thể ngoại trú đặc biệt, xử trí quên liều và tầm soát HCC',
        description: 'Đặc tả phác đồ DAA đường uống 8-12 tuần, không cần giảm liều ở người suy thận lọc máu, kiểm soát tương tác PPI/Amiodarone/Statin và thuật toán xử trí gián đoạn thuốc.',
        estimatedMinutes: 25,
        tags: ['HCV', 'Phác đồ DAA', 'Pangenotypic', 'SOF/VEL', 'Glecaprevir/Pibrentasvir', 'SOF/DAC', 'SVR12', 'Suy thận lọc máu', 'Xử trí quên liều', 'QĐ 2855/QĐ-BYT'],
        keyTakeaway: 'Phác đồ DAA toàn bộ kiểu gen dùng liều chuẩn cho mọi mức eGFR kể cả lọc máu; cấm dùng thuốc ức chế Protease ở xơ gan mất bù; tầm soát HCC mỗi 6 tháng suốt đời cho nhóm F3-F4.',
        order: 2,
        filePath: 'truyen-nhiem/viem-gan-c/hcv-02-phac-do-dieu-tri-ngoai-tru.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • AASLD / EASL / BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & DAA Rules)', icon: 'fa-bolt' },
          { id: 'sec-pre-treatment', number: 2, title: 'Quy Trình Đánh Giá & Danh Mục Xét Nghiệm Tiền Trị (QĐ 2855)', icon: 'fa-stethoscope' },
          { id: 'sec-regimens', number: 3, title: 'Phác Đồ DAA Ngoại Trú Chuẩn Mực (SOF/VEL, G/P, SOF/DAC, SOF/LED)', icon: 'fa-pills' },
          { id: 'sec-pediatric', number: 4, title: 'Phác Đồ Phân Liều Cho Trẻ Em & Thanh Thiếu Niên (3 - 17 Tuổi)', icon: 'fa-child' },
          { id: 'sec-special-populations', number: 5, title: 'Quản Lý 7 Quần Thể Ngoại Trú Đặc Biệt (HBV, HIV, CKD, DDI, Quên Liều, Thai Kỳ, Rescue)', icon: 'fa-shield-halved' },
          { id: 'sec-monitoring-svr12', number: 6, title: 'Lịch Trình Tái Khám, Tiêu Chuẩn Ngừng Thuốc & Xác Định SVR12', icon: 'fa-clock-rotate-left' },
          { id: 'sec-post-svr12-hcc', number: 7, title: 'Chiến Lược Quản Lý Dài Hạn & Tầm Soát HCC Sau SVR12 (F3 - F4)', icon: 'fa-crosshairs' },
          { id: 'sec-bedside-cases', number: 8, title: 'Ca Lâm Sàng Ngoại Trú Thực Chiến & Đúc Kết Xương Máu', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'hcv-03-quan-ly-dong-nhiem-va-dong-mac',
        slug: 'hcv-03-quan-ly-dong-nhiem-va-dong-mac',
        diseaseId: 'viem-gan-c',
        specialtyId: 'truyen-nhiem',
        title: 'Quản Lý Bệnh Lý Đồng Nhiễm & Đồng Mắc Với Viêm Gan Siêu Vi C',
        subtitle: 'Khung bệnh sinh hệ thống, phác đồ đồng nhiễm HBV/HIV/HDV, suy thận mạn eGFR ≤ 30, rối loạn chuyển hóa MASLD/ĐTĐ týp 2, viêm mạch Cryoglobulinemia và tương tác tim mạch',
        description: 'Hướng dẫn quản lý toàn diện các bệnh đồng nhiễm qua đường máu, an toàn kê đơn DAA trên bệnh nhân suy thận nặng/lọc máu, cạm bẫy tương tác thuốc và bảng kiểm 6 bước ngoại trú.',
        estimatedMinutes: 30,
        tags: ['HCV', 'Đồng nhiễm HBV', 'Đồng nhiễm HIV', 'Suy thận CKD', 'MASLD', 'Đái tháo đường', 'Cryoglobulinemia', 'Amiodarone & Statin', 'QĐ 2855/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Bắt buộc khởi trị NAs che chắn cho 100% ca HBsAg (+) để ngăn bùng phát viêm gan B; chủ động giảm 15-30% liều insulin khi bắt đầu DAA; chống chỉ định tuyệt đối Amiodarone với Sofosbuvir.',
        order: 3,
        filePath: 'truyen-nhiem/viem-gan-c/hcv-03-quan-ly-dong-nhiem-va-dong-mac.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • AASLD / EASL / BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Comorbidity Rules)', icon: 'fa-bolt' },
          { id: 'sec-pathophysiology', number: 2, title: 'Khung Bệnh Sinh Học Hệ Thống Của Nhiễm HCV & Gia Tốc Xơ Hóa', icon: 'fa-network-wired' },
          { id: 'sec-viral-coinfections', number: 3, title: 'Đồng Nhiễm Vi Rút Qua Đường Máu: HBV, HIV Và HDV', icon: 'fa-virus-slash' },
          { id: 'sec-ckd-dialysis', number: 4, title: 'Bệnh Thận Mạn Tính (CKD) & Quản Lý Trên Bệnh Nhân Lọc Máu Chu Kỳ', icon: 'fa-kidneys' },
          { id: 'sec-metabolic-masld', number: 5, title: 'Rối Loạn Chuyển Hóa, Đái Tháo Đường Týp 2 & Gan Nhiễm Mỡ (MASLD)', icon: 'fa-droplet' },
          { id: 'sec-cardiovascular-ddi', number: 6, title: 'Bệnh Tim Mạch & Các Cạm Bẫy Tương Tác Thuốc DAA Chí Mạng', icon: 'fa-heart-pulse' },
          { id: 'sec-extrahepatic', number: 7, title: 'Biểu Hiện Ngoài Gan: Viêm Mạch Cryoglobulinemia & U Lympho B', icon: 'fa-snowflake' },
          { id: 'sec-tb-alcohol-pwid', number: 8, title: 'Các Tình Huống Đặc Thù: Lao Phổi (Rifampicin), Rượu & Quần Thể PWID', icon: 'fa-capsules' },
          { id: 'sec-bedside-cases', number: 9, title: 'Bảy Ca Lâm Sàng Ngoại Trú Thực Chiến Minh Họa', icon: 'fa-user-doctor' },
          { id: 'sec-checklist', number: 10, title: 'Bảng Kiểm 6 Bước Quản Lý Bệnh Đồng Mắc Ngoại Trú (Checklist DAA)', icon: 'fa-clipboard-check' },
          { id: 'sec-references', number: 11, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'sot-xuat-huyet-dengue',
    slug: 'sot-xuat-huyet-dengue',
    specialtyId: 'truyen-nhiem',
    name: 'Sốt Xuất Huyết Dengue',
    nameEn: 'Dengue Hemorrhagic Fever',
    icd10: 'A97',
    icon: 'fa-mosquito',
    color: '#ef4444',
    badge: 'Cấp cứu Nhiệt đới',
    summary: 'Đúc kết lâm sàng nhận diện pha nguy hiểm (Ngày 3-7), bẫy dung tích hồng cầu (Hct) nền, nghệ thuật bù dịch điện giải và phòng ngừa sốc tái diễn.',
    keyPearlsPreview: [
      'Thời điểm nguy hiểm nhất không phải lúc sốt cao mà là lúc bắt đầu lui sốt (N3-N7)',
      'Hct tăng > 20% so với giá trị nền là bằng chứng thoát huyết tương cấp tính cần bù dịch',
      'Tránh truyền dịch ồ ạt khi bệnh nhân đã vào pha tái hấp thu (N7 trở đi) để ngừa phù phổi cấp'
    ],
    guidelines: ['WHO 2024 Dengue Guidelines', 'Quyết định 2760/QĐ-BYT'],
    order: 2,
    articles: [
      {
        id: 'dengue-01-chan-doan-phan-do-va-dong-hoc',
        slug: 'dengue-01-chan-doan-phan-do-va-dong-hoc',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Chẩn Đoán Xác Định, Phân Độ & Động Học Sốt Xuất Huyết Dengue',
        subtitle: 'Giá trị các yếu tố lâm sàng, cận lâm sàng, dấu hiệu cảnh báo (DWS) và nhận diện sớm sốc thoát huyết tương theo QĐ 2760/QĐ-BYT',
        description: 'Hướng dẫn toàn diện từ cơ chế thoát huyết tương, động học Hct - Tiểu cầu - NS1Ag, bộ dấu hiệu cảnh báo (DWS), phân độ BYT 2760 / WHO 2009 đến 3 ca lâm sàng thực chiến có bẫy tán huyết Coombs (+).',
        estimatedMinutes: 25,
        tags: ['Sốt xuất huyết Dengue', 'Tiêu chuẩn chẩn đoán', 'Dấu hiệu cảnh báo DWS', 'Hematocrit', 'Tiểu cầu', 'NS1Ag', 'Sốc SXHD', 'QĐ 2760/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Thời điểm nguy hiểm nhất là khi bắt đầu hạ sốt (N3-N7); Hct tăng ≥ 20% là tiêu chuẩn vàng cô đặc máu; tuyệt đối ngưng bù dịch ở pha tái hấp thu để ngừa phù phổi cấp.',
        order: 1,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-01-chan-doan-phan-do-va-dong-hoc.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-09',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2024/2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-pathophysiology-3phases', number: 2, title: 'Tổng Quan Sinh Lý Bệnh & Động Học 3 Giai Đoạn Bệnh', icon: 'fa-diagram-project' },
          { id: 'sec-clinical-dws-staging', number: 3, title: 'Giá Trị Yếu Tố Lâm Sàng, Dấu Hiệu Cảnh Báo (DWS) & Phân Độ', icon: 'fa-clipboard-check' },
          { id: 'sec-lab-biomarkers-cbc', number: 4, title: 'Giá Trị Cận Lâm Sàng: Dấu Ấn Vi Sinh & Động Học Công Thức Máu', icon: 'fa-vial-virus' },
          { id: 'sec-biochem-imaging-pitfalls', number: 5, title: 'Sinh Hóa Máu, Chẩn Đoán Hình Ảnh & Cạm Bẫy Lâm Sàng', icon: 'fa-triangle-exclamation' },
          { id: 'sec-decision-flow', number: 6, title: 'Lưu Đồ Thuật Toán Phân Tầng & Ray Dẫn Đường Quyết Định', icon: 'fa-route' },
          { id: 'sec-case-scenarios', number: 7, title: 'Tuyển Tập 3 Ca Lâm Sàng Thực Chiến & Biện Luận Phức Tạp', icon: 'fa-user-doctor' },
          { id: 'sec-self-assessment', number: 8, title: 'Bộ Câu Hỏi Tự Đánh Giá & Đáp Án Biện Luận Y Khoa', icon: 'fa-circle-question' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-02-viem-gan-nang-va-suy-gan-cap',
        slug: 'dengue-02-viem-gan-nang-va-suy-gan-cap',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Bệnh Nhân Sốt Xuất Huyết Dengue Có Men Gan > 1000 U/L (Viêm Gan Nặng & Suy Gan Cấp)',
        subtitle: 'Phân tầng DISH vs ALF, bẫy Ringer Lactate/Paracetamol, phác đồ N-Acetylcysteine và lọc máu cấp cứu (QĐ 2760/QĐ-BYT)',
        description: 'Hướng dẫn toàn diện từ cơ chế 5 tầng hoại tử tế bào gan, thang điểm MELD, tiêu chuẩn chẩn đoán Viêm gan nặng (DISH) và Suy gan cấp (ALF) đến phác đồ dịch truyền NaCl 0.9%, NAC tĩnh mạch, TPE/CRRT và phân tích 3 ca thực chiến có bẫy tán huyết.',
        estimatedMinutes: 25,
        tags: ['Sốt xuất huyết Dengue', 'Men gan > 1000 U/L', 'Viêm gan nặng (DISH)', 'Suy gan cấp (ALF)', 'N-Acetylcysteine (NAC)', 'Thay huyết tương (TPE)', 'MELD Score', 'Bẫy Ringer Lactate', 'QĐ 2760/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Men gan AST/ALT ≥ 1000 U/L là SXHD nặng; chống chỉ định Ringer Lactate và ngưng tuyệt đối Paracetamol; dùng ngay NAC khi có Bệnh não gan + INR ≥ 1.5 hoặc MELD ≥ 15.',
        order: 2,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-02-viem-gan-nang-va-suy-gan-cap.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-09',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-definition-staging', number: 2, title: 'Định Nghĩa, Phân Tầng DISH - ALF & Gánh Nặng Dịch Tễ', icon: 'fa-layer-group' },
          { id: 'sec-pathophysiology', number: 3, title: 'Cơ Chế Bệnh Sinh 5 Tầng Tổn Thương Gan & Editorial SVG', icon: 'fa-diagram-project' },
          { id: 'sec-clinical-biomarkers', number: 4, title: 'Đặc Điểm Lâm Sàng, Động Học AST > ALT & Thang Điểm MELD', icon: 'fa-chart-line' },
          { id: 'sec-diagnostic-flowtrack', number: 5, title: 'Quy Trình 4 Bước Phân Tầng & Bảng Chẩn Đoán Phân Biệt', icon: 'fa-route' },
          { id: 'sec-treatment-protocol', number: 6, title: 'Phác Đồ Hồi Sức Tích Cực, Liệu Pháp NAC & Thay Huyết Tương', icon: 'fa-heart-pulse' },
          { id: 'sec-pitfalls-grid', number: 7, title: 'Lưới 4 Cạm Bẫy Lâm Sàng Tử Vong Trong Suy Gan Dengue', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 8, title: 'Tuyển Tập 3 Ca Lâm Sàng Thực Chiến & Biện Luận Phức Tạp', icon: 'fa-user-doctor' },
          { id: 'sec-self-assessment', number: 9, title: 'Bộ Câu Hỏi Tự Đánh Giá & Đáp Án Biện Luận Y Khoa', icon: 'fa-circle-question' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-03-chi-dinh-truyen-tieu-cau',
        slug: 'dengue-03-chi-dinh-truyen-tieu-cau',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Chỉ Định Truyền Tiểu Cầu Trong Sốt Xuất Huyết Dengue: Từ Bằng Chứng Đến Thực Hành Lâm Sàng',
        subtitle: 'Động học giảm tiểu cầu, sự phân ly lâm sàng, ngưỡng truyền điều trị vs chống truyền dự phòng (ADEPT), biến chứng TACO/TRALI, chỉ số IPF và HLH thứ phát',
        description: 'Hướng dẫn thực hành toàn diện dựa trên QĐ 2760/QĐ-BYT (Phụ lục 17 & mục C.2.7), WHO 2024–2025 và thử nghiệm ADEPT (Lancet 2017): phân tích 3 cơ chế giảm tiểu cầu, 5 ngưỡng chỉ định truyền tiểu cầu, hồi sức đa chế phẩm, lựa chọn RDP/SDP và 4 ca lâm sàng thực chiến.',
        estimatedMinutes: 25,
        tags: ['Sốt xuất huyết Dengue', 'Truyền tiểu cầu', 'Ngưỡng tiểu cầu', 'ADEPT Trial', 'Chỉ số IPF', 'TACO & TRALI', 'HLH thứ phát', 'QĐ 2760/QĐ-BYT', 'WHO 2024–2025', 'EBM 2026'],
        keyTakeaway: 'Tuyệt đối không truyền tiểu cầu dự phòng theo con số nếu không có xuất huyết nặng; truyền khi xuất huyết nặng (< 50.000/mm³), chọc dò giảm áp (< 50.000/mm³), thủ thuật xâm lấn (< 30.000/mm³), trước mổ cấp cứu (đích > 75.000/mm³) hoặc cá thể hóa khi < 5.000/mm³ kèm nguy cơ cao.',
        order: 3,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-03-chi-dinh-truyen-tieu-cau.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-10',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2024–2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Đặt Vấn Đề Lâm Sàng', icon: 'fa-bolt' },
          { id: 'sec-pathophysiology', number: 2, title: 'Sinh Lý Bệnh Giảm Tiểu Cầu, Động Học & Sự Phân Ly Lâm Sàng', icon: 'fa-dna' },
          { id: 'sec-indications', number: 3, title: 'Các Trường Hợp Có Chỉ Định Truyền Tiểu Cầu & Ngưỡng Mục Tiêu', icon: 'fa-bullseye' },
          { id: 'sec-evidence-risks', number: 4, title: 'Bằng Chứng Chống Truyền Dự Phòng (ADEPT), Biến Chứng & Chỉ Số IPF', icon: 'fa-shield-halved' },
          { id: 'sec-protocol-dosing', number: 5, title: 'Quy Trình, Lựa Chọn Chế Phẩm, Liều Lượng & Theo Dõi An Toàn', icon: 'fa-droplet' },
          { id: 'sec-case-scenarios', number: 6, title: 'Tuyển Tập 4 Ca Lâm Sàng Minh Họa Thực Tế', icon: 'fa-user-doctor' },
          { id: 'sec-bedside-checklist', number: 7, title: 'Bảng Kiểm Thực Hành & Lưu Đồ Ra Quyết Định Tại Giường Bệnh', icon: 'fa-route' },
          { id: 'sec-take-home', number: 8, title: 'Kết Luận & 5 Thông Điệp Thực Hành Cốt Lõi', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-04-sot-cap-ns1-am-tinh-giam-tieu-cau',
        slug: 'dengue-04-sot-cap-ns1-am-tinh-giam-tieu-cau',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Chẩn Đoán Sốt Cấp Tính Có NS1Ag Âm Tính & Tiểu Cầu Giảm Dần',
        subtitle: 'Giải mã hiện tượng NS1Ag âm tính giả trong nhiễm thứ phát, hệ thống 3 nhóm chẩn đoán phân biệt nhiệt đới và lưu đồ xử trí 3 bước',
        description: 'Chiến lược tiếp cận sốt cấp kèm giảm tiểu cầu khi NS1Ag âm tính: động học NS1 và phức hợp miễn dịch IgG, 3 chiến lược xét nghiệm giải cứu (RDT bộ ba, RT-PCR, huyết thanh kép), phân biệt Arbovirus, nhiễm khuẩn huyết, sốt mò, sốt rét, Leptospirosis, thương hàn, HLH, TMA, G6PD và 4 ca lâm sàng thực chiến.',
        estimatedMinutes: 25,
        tags: ['Sốt xuất huyết Dengue', 'NS1Ag âm tính', 'Giảm tiểu cầu', 'Âm tính giả', 'Chẩn đoán phân biệt', 'Nhiễm khuẩn huyết', 'Sốt mò', 'Leptospirosis', 'HLH thứ phát', 'TMA & G6PD', 'WHO 2025', 'QĐ 2760/QĐ-BYT'],
        keyTakeaway: 'Tuyệt đối không loại trừ SXHD chỉ vì NS1Ag (-) từ ngày 4–7 hay nhiễm thứ phát (độ nhạy giảm còn 67,1–77,3%); phối hợp bộ ba NS1+IgM+IgG hoặc RT-PCR, đồng thời sàng lọc nhiễm khuẩn huyết, sốt mò, sốt rét, Leptospirosis, HLH và TMA.',
        order: 4,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-04-sot-cap-ns1-am-tinh-giam-tieu-cau.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-11',
        evidenceLevel: 'EBM 2026 • WHO 2025 • QĐ 2760/QĐ-BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Thách Thức Chẩn Đoán', icon: 'fa-bolt' },
          { id: 'sec-ns1-kinetics', number: 2, title: 'Giải Mã Hiện Tượng NS1Ag Âm Tính Giả & Chiến Lược Khắc Phục', icon: 'fa-vial-virus' },
          { id: 'sec-differential-system', number: 3, title: 'Hệ Thống 3 Nhóm Chẩn Đoán Phân Biệt Sốt Cấp Giảm Tiểu Cầu', icon: 'fa-layer-group' },
          { id: 'sec-diagnostic-flow', number: 4, title: 'Lưu Đồ & Chiến Lược Cận Lâm Sàng Tiếp Cận Từng Bước', icon: 'fa-route' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 6, title: 'Tuyển Tập 4 Ca Lâm Sàng Thực Chiến & Biện Luận Phức Tạp', icon: 'fa-user-doctor' },
          { id: 'sec-recommendations', number: 7, title: '5 Khuyến Cáo Thực Hành Lâm Sàng Cho Bác Sĩ Điều Trị', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-05-tien-luong-that-bai-chong-soc',
        slug: 'dengue-05-tien-luong-that-bai-chong-soc',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Các Yếu Tố Tiên Lượng Thất Bại Khi Chống Sốc Ở Bệnh Nhân Sốc Sốt Xuất Huyết Dengue',
        subtitle: 'Phân định sốc thất bại bù dịch, sốc kéo dài, tái sốc, 18 yếu tố tiên lượng độc lập và quy trình hồi sức bậc thang 4 bước có POCUS/CVP',
        description: 'Phân tích chuyên sâu 4 cơ chế thất bại hồi sức tuần hoàn (phá hủy glycocalyx, viêm cơ tim Dengue, toan lactic trơ vận mạch, xuất huyết nội ẩn), 6 nhóm yếu tố tiên lượng (aOR Albumin ≤ 30 g/L = 26,1; Hct giảm > 20%; Lactate ≥ 2–4 mmol/L), công thức cân nặng hiệu chỉnh béo phì, quy trình bậc thang 4 bước và 4 ca ICU thực chiến.',
        estimatedMinutes: 30,
        tags: ['Sốt xuất huyết Dengue', 'Thất bại chống sốc', 'Sốc kéo dài', 'Tái sốc', 'Xuất huyết nội ẩn giấu', 'Viêm cơ tim Dengue', 'Lactate & Toan chuyển hóa', 'Albumin máu', 'Cân nặng hiệu chỉnh', 'POCUS & CVP', 'QĐ 2760/QĐ-BYT', 'WHO 2025'],
        keyTakeaway: 'Khi sốc thất bại giờ đầu hay kéo dài ≥ 6 giờ / > 40–60 mL/kg, tuyệt đối không tăng dịch máy móc: kiểm tra Hct giảm > 20% (xuất huyết nội ẩn cần hồng cầu lắng), tầm soát viêm cơ tim (POCUS/Troponin I), chỉnh tam chứng ACS và dùng cân nặng hiệu chỉnh ở người béo phì.',
        order: 5,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-05-tien-luong-that-bai-chong-soc.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-17',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Định Nghĩa 3 Nhóm Thất Bại Chống Sốc', icon: 'fa-bolt' },
          { id: 'sec-pathophysiology', number: 2, title: 'Cơ Chế Bệnh Sinh 4 Tầng Của Thất Bại Hồi Sức Tuần Hoàn', icon: 'fa-diagram-project' },
          { id: 'sec-prognostic-pillars', number: 3, title: '6 Nhóm Yếu Tố Tiên Lượng Thất Bại Chống Sốc Bên Giường Bệnh', icon: 'fa-layer-group' },
          { id: 'sec-prognostic-matrix', number: 4, title: 'Bảng Tổng Hợp 18 Thông Số Tiên Lượng & Ngưỡng Cắt Sống Còn', icon: 'fa-table-list' },
          { id: 'sec-rescue-protocol', number: 5, title: 'Quy Trình Hồi Sức Bậc Thang 4 Bước & Chiến Lược Cứu Vãn', icon: 'fa-route' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Chết Người Trong Chống Sốc Dengue Kháng Trị', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 7, title: 'Tuyển Tập 4 Ca Lâm Sàng Thực Chiến & Biện Luận ICU', icon: 'fa-user-doctor' },
          { id: 'sec-recommendations', number: 8, title: 'Kết Luận & 5 Khuyến Cáo Thực Hành Hồi Sức Cá Thể Hóa', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-06-thai-ky-san-khoa-va-chu-sinh',
        slug: 'dengue-06-thai-ky-san-khoa-va-chu-sinh',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Và Quản Lý Sốt Xuất Huyết Dengue Ở Phụ Nữ Có Thai: Sinh Lý Bệnh, Chiến Lược Sản Khoa & Hồi Sức Chu Sinh',
        subtitle: 'Bẫy Hct pha loãng sinh lý thai kỳ, phân biệt SXHD vs HELLP/AFLP, bù dịch theo cân nặng hiệu chỉnh (ABW), xử trí chuyển dạ pha nguy hiểm & Dengue sơ sinh',
        description: 'Hướng dẫn toàn diện quản lý SXHD ở thai phụ (nguy cơ nặng & tử vong gấp 3 lần): biến đổi sinh lý che lấp sốc và cô đặc máu (Hct quý 3: 28–40%), chẩn đoán phân biệt với HELLP và AFLP, công thức ABW chống sốc quý 3, phác đồ bù dịch có POCUS, chiến lược trì hoãn chuyển dạ/xử trí PPH (tiểu cầu > 50k/75k, bóng Bakri), lây truyền dọc chu sinh (18,5–56,2%) và 4 ca lâm sàng thực chiến.',
        estimatedMinutes: 30,
        tags: ['Sốt xuất huyết Dengue', 'Thai kỳ', 'Sản khoa', 'Hội chứng HELLP', 'AFLP', 'Cân nặng hiệu chỉnh ABW', 'Băng huyết sau sinh', 'Lây truyền dọc', 'Dengue sơ sinh', 'POCUS', 'QĐ 2760/QĐ-BYT', 'WHO 2025'],
        keyTakeaway: 'Nhập viện 100% thai phụ SXHD (Nhóm B/C); cảnh giác Hct 38–40% ở quý 3 đã là cô đặc máu nặng; cấm mổ nhầm HELLP; chống sốc quý 3 theo cân nặng hiệu chỉnh (ABW) & nằm nghiêng trái; trì hoãn chuyển dạ pha nguy hiểm; theo dõi trẻ sơ sinh 7–10 ngày và duy trì bú mẹ.',
        order: 6,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-06-thai-ky-san-khoa-va-chu-sinh.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-17',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Thách Thức Cốt Lõi Khi Thai Phụ Mắc Dengue', icon: 'fa-bolt' },
          { id: 'sec-physiology', number: 2, title: 'Tương Tác Sinh Lý Thai Kỳ & Cơ Chế Bệnh Sinh Tại Bánh Nhau', icon: 'fa-person-pregnant' },
          { id: 'sec-differential', number: 3, title: 'Phân Tầng Nguy Cơ & Chẩn Đoán Phân Biệt Với HELLP / AFLP', icon: 'fa-scale-balanced' },
          { id: 'sec-resuscitation', number: 4, title: 'Nguyên Tắc Hồi Sức, Hạ Sốt & Liệu Pháp Dịch Truyền Thai Kỳ', icon: 'fa-droplet' },
          { id: 'sec-obstetrics', number: 5, title: 'Chiến Lược Sản Khoa, Chuyển Dạ & Băng Huyết Sau Sinh', icon: 'fa-baby-carriage' },
          { id: 'sec-neonatal', number: 6, title: 'Lây Truyền Dọc & Quản Lý Trẻ Sơ Sinh Từ Mẹ Mắc Dengue', icon: 'fa-baby' },
          { id: 'sec-pitfalls', number: 7, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Trong Dengue Thai Kỳ', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 8, title: 'Tuyển Tập 4 Ca Lâm Sàng Thực Chiến & Biện Luận Chu Sinh', icon: 'fa-user-doctor' },
          { id: 'sec-checklist', number: 9, title: 'Bảng Tổng Hợp Khuyến Cáo Thực Hành Lâm Sàng Cốt Lõi (Checklist)', icon: 'fa-clipboard-check' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-07-dung-dich-cao-phan-tu-trong-soc-dengue',
        slug: 'dengue-07-dung-dich-cao-phan-tu-trong-soc-dengue',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Có Nên Sử Dụng Dung Dịch Cao Phân Tử Trong Sốc Sốt Xuất Huyết Dengue?',
        subtitle: 'So sánh dược lý Tinh thể vs Cao phân tử, bằng chứng WHO 2025 vs ISCCM 2024, phác đồ QĐ 2760/Phụ lục 10, ngưỡng trần 60 mL/kg & chỉ định Albumin',
        description: 'Phân tích toàn diện vai trò vũ khí hồi sức bậc 2 (Rescue Therapy) của dung dịch cao phân tử (Dextran 40/70, HES 6%, Albumin) trong sốc sốt xuất huyết Dengue: dược động học áp lực keo, phân tích gộp WHO 2025 (RR phản vệ/đông máu = 7,75), phác đồ chuyển dịch trẻ em & người lớn QĐ 2760/QĐ-BYT, tiêu chuẩn Phụ lục 10, 4 nhóm độc tính và ca thực chiến hạ liều bậc thang.',
        estimatedMinutes: 25,
        tags: ['Sốc sốt xuất huyết Dengue', 'Dung dịch cao phân tử', 'Tinh thể vs Cao phân tử', 'Dextran 40', 'HES 6%', 'Albumin', 'Phụ lục 10 BYT', 'WHO 2025', 'QĐ 2760/QĐ-BYT', 'ISCCM 2024'],
        keyTakeaway: 'CÓ sử dụng cao phân tử nhưng chỉ làm Rescue Therapy bậc 2 (sốc thất bại tinh thể giờ đầu kèm Hct cao, sốc nặng M=0/HA=0 hoặc tái sốc); giới hạn tổng liều HES/Dextran < 60 mL/kg và chuyển lại điện giải ngay khi đạt Phụ lục 10.',
        order: 7,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-07-dung-dich-cao-phan-tu-trong-soc-dengue.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-26',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT • WHO 2025 • ISCCM 2024',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Sinh Lý Bệnh Thoát Huyết Tương', icon: 'fa-bolt' },
          { id: 'sec-pharmacology', number: 2, title: 'So Sánh Dược Lý & Áp Lực Keo: Tinh Thể vs Cao Phân Tử', icon: 'fa-flask-vial' },
          { id: 'sec-evidence', number: 3, title: 'Bằng Chứng Lâm Sàng Quốc Tế (WHO 2025) vs Thực Tiễn Sốc Trơ', icon: 'fa-scale-balanced' },
          { id: 'sec-protocol', number: 4, title: 'Chỉ Định & Phác Đồ Bộ Y Tế (QĐ 2760/QĐ-BYT & Phụ Lục 10)', icon: 'fa-route' },
          { id: 'sec-safety-pitfalls', number: 5, title: 'Tác Dụng Bất Lợi, Cạm Bẫy & Cảnh Báo An Toàn Khi Dùng Cao Phân Tử', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenario', number: 6, title: 'Ca Lâm Sàng Thực Chiến & Diễn Tiến Hạ Liều Bậc Thang', icon: 'fa-user-doctor' },
          { id: 'sec-recommendations', number: 7, title: 'Kết Luận & 5 Thông Điệp Lâm Sàng Cốt Lõi', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'dengue-08-xuat-huyet-tieu-hoa-tren-nang',
        slug: 'dengue-08-xuat-huyet-tieu-hoa-tren-nang',
        diseaseId: 'sot-xuat-huyet-dengue',
        specialtyId: 'truyen-nhiem',
        title: 'Xuất Huyết Tiêu Hóa Trên Trong Sốt Xuất Huyết Dengue Nặng: Bệnh Học, Chiến Lược Cấp Cứu & Hồi Sức Lâm Sàng',
        subtitle: '4 cơ chế vi mô, phân ly huyết động – Hct (< 35% hoặc giảm > 20%), phác đồ PRBC + CPT song song, chỉnh đông máu, PPI tĩnh mạch & xử trí ABCS',
        description: 'Hướng dẫn hồi sức cấp cứu toàn diện xuất huyết tiêu hóa trên (UGIB) trong sốt xuất huyết Dengue nặng: 4 cơ chế bệnh học vi mô (giảm tiểu cầu TLR4/NS1, DIC, thiếu máu niêm mạc, suy gan cấp), nhận diện sớm sốc mất máu, phác đồ truyền PRBC 5–10 mL/kg song song CPT 10 mL/kg/giờ, FFP, kết tủa lạnh, tiểu cầu, Vitamin K1, Omeprazol TTM, xử trí ABCS + hạ Natri máu nặng, lưu đồ xử trí nhanh và ca thực chiến suy đa tạng.',
        estimatedMinutes: 22,
        tags: ['Sốt xuất huyết Dengue nặng', 'Xuất huyết tiêu hóa trên', 'Sốc mất máu', 'Truyền hồng cầu lắng', 'Rối loạn đông máu', 'DIC', 'Giảm tiểu cầu nặng', 'ABCS', 'Omeprazol tĩnh mạch', 'QĐ 2760/QĐ-BYT', 'WHO 2025'],
        keyTakeaway: 'Huyết động bất ổn kèm Hct ≤ 35% hoặc giảm nhanh > 20% nền là sốc mất máu cấp do XHTH: truyền ngay PRBC 5–10 mL/kg trong 1–2 giờ song song duy trì CPT 10 mL/kg/giờ, cấm NGT đường mũi, dùng Omeprazol TTM và điều chỉnh đồng bộ đông máu + ABCS + hạ Natri máu.',
        order: 8,
        filePath: 'truyen-nhiem/sot-xuat-huyet-dengue/dengue-08-xuat-huyet-tieu-hoa-tren-nang.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-22',
        evidenceLevel: 'EBM 2026 • QĐ 2760/QĐ-BYT (2023) • WHO 2025',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây, Tổng Quan & 4 Cơ Chế Bệnh Học Vi Mô', icon: 'fa-bolt' },
          { id: 'sec-diagnosis', number: 2, title: 'Tiếp Cận Chẩn Đoán, Nhận Diện Sớm & Cận Lâm Sàng Bắt Buộc', icon: 'fa-magnifying-glass' },
          { id: 'sec-resuscitation', number: 3, title: 'Phác Đồ Điều Trị Hồi Sức, Truyền Chế Phẩm Máu & Xử Trí ABCS', icon: 'fa-kit-medical' },
          { id: 'sec-algorithm', number: 4, title: 'Lưu Đồ Tiếp Cận Xử Trí Nhanh XHTH Trên Trong SXH Dengue Nặng', icon: 'fa-route' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Trong Hồi Sức XHTH Dengue', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Thực Chiến & Diễn Tiến Sau 12 Giờ Hồi Sức Tích Cực', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'ap-xe-gan',
    slug: 'ap-xe-gan',
    specialtyId: 'truyen-nhiem',
    name: 'Áp Xe Gan (Liver Abscess)',
    nameEn: 'Amoebic, Pyogenic, Fasciola & Fungal Liver Abscess',
    icd10: 'K75.0 / A06.4',
    icon: 'fa-microscope',
    color: '#0d9488',
    badge: 'EBM 2026 • Đa căn nguyên',
    summary: 'Tiếp cận tam giác chẩn đoán truyền nhiễm (Dịch tễ – Lâm sàng – Cận lâm sàng) phân biệt 4 căn nguyên gây áp xe gan: Amip (ALA), Vi khuẩn sinh mủ (PLA), Sán lá gan lớn (Fasciola) và Nấm (Aspergillus).',
    keyPearlsPreview: [
      'Áp xe gan Amip (ALA): ưu thế nam trẻ uống rượu (4:1–14:1), ổ đơn độc thùy phải dấu "bia đôi", mủ nâu "sốt cá cơm" vô khuẩn, tiêu chảy chỉ < 1/3 ca',
      'Áp xe vi khuẩn (PLA): lớn tuổi, ĐTĐ/sỏi mật, dấu "cụm" (cluster sign), cảnh giác Klebsiella pneumoniae sinh khí & di căn mắt/màng não',
      'Sán lá gan lớn (Fasciola): ăn rau thủy sinh, tăng mạnh Eosinophil, cụm "hình tổ ong" dễ nhầm u gan — dùng Triclabendazole, tránh chọc hút',
      'Áp xe gan do Nấm (Aspergillus): 86% suy giảm miễn dịch sâu, cấy máu nhạy chỉ 11% — định hướng Galactomannan & sinh thiết sợi nấm 45°'
    ],
    guidelines: ['Quyết định 1203/QĐ-BYT (2022)', 'Quyết định 487/QĐ-BYT (2021)', 'IDSA / EBM 2026'],
    order: 3,
    articles: [
      {
        id: 'ap-xe-gan-01-tam-giac-chan-doan-phan-biet-can-nguyen',
        slug: 'ap-xe-gan-01-tam-giac-chan-doan-phan-biet-can-nguyen',
        diseaseId: 'ap-xe-gan',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Tam Giác Chẩn Đoán Truyền Nhiễm Trong Phân Biệt Các Căn Nguyên Gây Áp Xe Gan',
        subtitle: 'Phân biệt Amip (ALA), Vi khuẩn sinh mủ (PLA), Sán lá gan lớn (Fasciola) và Nấm (Aspergillus) qua 3 đỉnh Dịch tễ – Lâm sàng – Cận lâm sàng',
        description: 'Vận dụng mô hình tam giác chẩn đoán truyền nhiễm để nhận diện và điều trị trúng đích 4 căn nguyên gây áp xe gan, bảng ma trận so sánh 7 tiêu chí, cạm bẫy chẩn đoán và 4 ca lâm sàng thực tế (vỡ màng phổi, Actinomyces, Fasciola, Aspergillus).',
        estimatedMinutes: 25,
        tags: ['Áp xe gan', 'Tam giác chẩn đoán', 'Áp xe gan Amip (ALA)', 'Áp xe gan vi khuẩn (PLA)', 'Sán lá gan lớn (Fasciola)', 'Áp xe gan do nấm (Aspergillus)', 'Klebsiella pneumoniae', 'Actinomyces', 'QĐ 1203/QĐ-BYT', 'EBM 2026'],
        keyTakeaway: 'Kết hợp 3 đỉnh Dịch tễ – Lâm sàng – Cận lâm sàng/CT ("bia đôi" ALA, "cụm" PLA, "tổ ong" + Eosinophil Fasciola, Galactomannan + SGMD Aspergillus) giúp chọn đúng điều trị đặc hiệu và tránh chọc hút hay kháng sinh mù quáng.',
        order: 1,
        filePath: 'truyen-nhiem/ap-xe-gan/ap-xe-gan-01-tam-giac-chan-doan-phan-biet-can-nguyen.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-11',
        evidenceLevel: 'EBM 2026 • QĐ 1203/QĐ-BYT • QĐ 487/QĐ-BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Bài Học', icon: 'fa-bolt' },
          { id: 'sec-diagnostic-triangle', number: 2, title: 'Mô Hình Tam Giác Chẩn Đoán Truyền Nhiễm', icon: 'fa-diagram-project' },
          { id: 'sec-four-etiologies', number: 3, title: 'Phân Tích 4 Căn Nguyên Theo Tam Giác Chẩn Đoán', icon: 'fa-layer-group' },
          { id: 'sec-comparison-matrix', number: 4, title: 'Bảng Tổng Hợp So Sánh & Lưu Đồ Tiếp Cận Tại Giường', icon: 'fa-table-list' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Chẩn Đoán & Điều Trị Sống Còn', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 6, title: 'Tuyển Tập 4 Ca Lâm Sàng Minh Họa & Biện Luận', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'nhiem-khuan-huyet',
    slug: 'sepsis',
    specialtyId: 'truyen-nhiem',
    name: 'Nhiễm Khuẩn Huyết & Sốc Nhiễm Khuẩn',
    nameEn: 'Sepsis & Septic Shock (Sepsis-3)',
    icd10: 'A41.9',
    icon: 'fa-shield-halved',
    color: '#8b5cf6',
    badge: 'Hồi sức Cấp cứu',
    summary: 'Chiến dịch Sống còn Nhiễm khuẩn huyết (SSC 2026), bó 1 giờ (1-hour bundle), sử dụng Noradrenalin sớm qua ngoại vi và mục tiêu thanh thải Lactate.',
    keyPearlsPreview: [
      'Khởi động Noradrenalin sớm ngay trong lúc bù dịch nếu MAP < 65 mmHg kéo dài',
      'Cấy máu trước khi cho kháng sinh nhưng không được trì hoãn kháng sinh quá 1 giờ',
      'Bù dịch ban đầu 30 mL/kg tinh thể cân bằng, sau đó đánh giá đáp ứng dịch động (PLR)'
    ],
    guidelines: ['Surviving Sepsis Campaign 2026', 'IDSA Sepsis Guidance'],
    order: 4,
    articles: [
      {
        id: 'sepsis-01-tiep-can-ban-dau-va-quan-ly-ssc-2026',
        slug: 'sepsis-01-tiep-can-ban-dau-va-quan-ly-ssc-2026',
        diseaseId: 'nhiem-khuan-huyet',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Ban Đầu & Quản Lý Nhiễm Trùng Huyết - Sốc Nhiễm Trùng Theo Surviving Sepsis Campaign (SSC) 2026',
        subtitle: 'Đồng thuận Sepsis-3, sàng lọc NEWS2 vs qSOFA, kháng sinh 1 giờ vs 3 giờ, Noradrenalin ngoại vi sớm, hồi sức dịch 30 mL/kg và kiểm soát nguồn nhiễm trong 6 giờ',
        description: 'Cẩm nang thực chiến chẩn đoán và hồi sức nhiễm trùng huyết & sốc nhiễm trùng theo hướng dẫn mới nhất SSC 2026: tối ưu hóa PK/PD kháng sinh, nghiệm pháp PLR đánh giá đáp ứng dịch, phân tầng thuốc vận mạch 3 bậc và ca lâm sàng thực tế tại khoa cấp cứu.',
        estimatedMinutes: 30,
        keyTakeaway: 'Dùng kháng sinh trong vòng 1 giờ cho mọi ca sốc hoặc sepsis chắc chắn; Noradrenalin sớm qua ngoại vi nếp khuỷu; bù 30 mL/kg Ringer Lactate trong 3h rồi đánh giá động (PLR); kiểm soát nguồn nhiễm triệt để ≤ 6 giờ.',
        order: 1,
        filePath: 'truyen-nhiem/sepsis/sepsis-01-tiep-can-ban-dau-va-quan-ly-ssc-2026.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • Surviving Sepsis Campaign (SSC) • Sepsis-3',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Học Tập', icon: 'fa-bolt' },
          { id: 'sec-definitions-framework', number: 2, title: 'Định Nghĩa Sepsis-3 & Khung Phân Tầng SSC 2026', icon: 'fa-diagram-project' },
          { id: 'sec-screening-early-warning', number: 3, title: 'Nhận Diện & Sàng Lọc: NEWS2 vs qSOFA', icon: 'fa-clipboard-check' },
          { id: 'sec-antimicrobial-timing', number: 4, title: 'Kháng Sinh 1 Giờ vs 3 Giờ & Tối Ưu Hóa PK/PD', icon: 'fa-clock' },
          { id: 'sec-fluid-resuscitation', number: 5, title: 'Hồi Sức Dịch Ban Đầu & Đánh Giá Động (PLR)', icon: 'fa-droplet' },
          { id: 'sec-vasopressors-inotropes', number: 6, title: 'Vận Mạch Ngoại Vi Sớm & Thuốc Bổ Trợ', icon: 'fa-heart-pulse' },
          { id: 'sec-source-control', number: 7, title: 'Kiểm Soát Nguồn Nhiễm Khẩn Cấp ≤ 6 Giờ', icon: 'fa-crosshairs' },
          { id: 'sec-clinical-pitfalls', number: 8, title: 'Lưới Cạm Bẫy Lâm Sàng & Cờ Đỏ Tử Vong', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenario', number: 9, title: 'Ca Lâm Sàng Thực Chiến: Sốc Nhiễm Trùng Đường Mật', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ],
        tags: [
          'Nhiễm trùng huyết',
          'Sốc nhiễm trùng',
          'Surviving Sepsis Campaign 2026',
          'Sepsis-3',
          'NEWS2',
          'qSOFA',
          'Kháng sinh 1 giờ',
          'Norepinephrine ngoại vi',
          'Hồi sức dịch 30 mL/kg',
          'Đánh giá PLR',
          'Source Control',
          'EBM 2026'
        ]
      },
      {
        id: 'sepsis-02-10-van-de-quan-trong-tiep-can-soc-nhiem-trung',
        slug: 'sepsis-02-10-van-de-quan-trong-tiep-can-soc-nhiem-trung',
        diseaseId: 'nhiem-khuan-huyet',
        specialtyId: 'truyen-nhiem',
        title: 'Tổng Hợp 10 Vấn Đề Quan Trọng Trong Tiếp Cận Sốc Nhiễm Trùng (Septic Shock)',
        subtitle: 'Sepsis-3, sàng lọc SIRS/NEWS, cấy máu 2 bộ, kháng sinh 1 giờ PK/PD, dịch tinh thể 30 mL/kg, Norepinephrine ngoại vi, PLR/CRT, Source Control 6 giờ & sốc kháng trị',
        description: 'Tổng hợp 10 vấn đề thực chiến cốt lõi khi tiếp cận một trường hợp nghi ngờ sốc nhiễm trùng theo Surviving Sepsis Campaign (SSC 2021/2026): tối ưu hóa truyền kéo dài Beta-lactam, phân tầng đích MAP 60–65 mmHg ở người ≥ 65 tuổi, nghiệm pháp PLR, CRT ≤ 3 giây (ANDROMEDA-SHOCK), bậc thang Vasopressin/Dobutamine/Hydrocortisone và ca lâm sàng sốc nhiễm trùng tiết niệu tắc nghẽn.',
        estimatedMinutes: 25,
        keyTakeaway: 'Kháng sinh phổ rộng + Lactate trong 1 giờ; truyền kéo dài Beta-lactam sau liều tải; bù 30 mL/kg tinh thể cân bằng & khởi động Norepinephrine ngoại vi sớm (MAP 60–65 mmHg nếu ≥ 65 tuổi); đánh giá PLR/CRT; Source Control & nhập ICU trong 6 giờ.',
        order: 2,
        filePath: 'truyen-nhiem/sepsis/sepsis-02-10-van-de-quan-trong-tiep-can-soc-nhiem-trung.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-20',
        evidenceLevel: 'EBM 2026 • Surviving Sepsis Campaign (SSC 2021/2026) • Sepsis-3',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Định Nghĩa Sepsis-3 (The Bottom Line)', icon: 'fa-bolt' },
          { id: 'sec-screening-microbiology', number: 2, title: 'Vấn Đề 1–2: Sàng Lọc Sớm, Lactate Giờ Đầu & Cấy Vi Sinh Chuẩn', icon: 'fa-vial-virus' },
          { id: 'sec-antibiotics-fluids', number: 3, title: 'Vấn Đề 3–4: Kháng Sinh 1 Giờ Vàng (PK/PD) & Hồi Sức Dịch 30 mL/kg', icon: 'fa-droplet' },
          { id: 'sec-vasopressors-dynamic', number: 4, title: 'Vấn Đề 5–7: Vận Mạch Sớm, Chỉ Số Động Lực Học (PLR) & Đích Tưới Máu Mô', icon: 'fa-heart-pulse' },
          { id: 'sec-source-refractory-icu', number: 5, title: 'Vấn Đề 8–10: Source Control 6 Giờ, Sốc Kháng Trị & Chăm Sóc ICU', icon: 'fa-crosshairs' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Chết Người Trong Hồi Sức Sốc Nhiễm Trùng', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Sốc Nhiễm Trùng Tiết Niệu Tắc Nghẽn (Nam 68 Tuổi)', icon: 'fa-user-doctor' },
          { id: 'sec-summary-matrix', number: 8, title: 'Bảng Tổng Kết: 10 Nguyên Tắc Hành Động Cốt Lõi (SSC)', icon: 'fa-table-list' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ],
        tags: [
          'Sốc nhiễm trùng',
          'Septic Shock',
          'Sepsis-3',
          'Surviving Sepsis Campaign 2026',
          'Kháng sinh 1 giờ',
          'PK/PD Beta-lactam',
          'Hồi sức dịch 30 mL/kg',
          'Norepinephrine & Vasopressin',
          'PLR & CRT',
          'Source Control 6 giờ',
          'Hydrocortisone',
          'EBM 2026'
        ]
      }
    ]
  },
  {
    id: 'viem-nao-mang-nao',
    slug: 'viem-nao-mang-nao',
    specialtyId: 'truyen-nhiem',
    name: 'Viêm Màng Não Mủ & Viêm Não Virus',
    nameEn: 'Bacterial Meningitis & Viral Encephalitis',
    icd10: 'G00.9 / G04.9',
    icon: 'fa-brain',
    color: '#ec4899',
    badge: 'Khẩn cấp Thần kinh',
    summary: 'Phân tích dịch não tủy (DNT), chỉ định chụp CT sọ não trước chọc dò, vai trò Dexamethasone trước liều kháng sinh đầu và điều trị Acyclovir sớm.',
    keyPearlsPreview: [
      'Dexamethasone 10mg IV nên dùng trước hoặc cùng lúc với liều kháng sinh đầu tiên ở viêm màng não do Phế cầu',
      'Nghi ngờ viêm não do Herpes simplex (HSV-1) phải tiêm ngay Acyclovir tĩnh mạch không chờ kết quả PCR DNT',
      'Đường huyết máu phải đo cùng lúc với chọc dịch não tủy để tính tỷ lệ Glucose DNT / Máu (bình thường > 0.6)'
    ],
    guidelines: ['WHO 2024 Meningitis Manual', 'Quyết định 4068/QĐ-BYT', 'EAN/ESCMID 2026 Encephalitis Guidelines', 'IDSA Meningitis Guidelines'],
    order: 5,
    articles: [
      {
        id: 'vmn-01-phan-tich-ket-qua-dich-nao-tuy',
        slug: 'vmn-01-phan-tich-ket-qua-dich-nao-tuy',
        diseaseId: 'viem-nao-mang-nao',
        specialtyId: 'truyen-nhiem',
        title: 'Phân Tích Các Kết Quả Chọc Dò Dịch Não Tủy Thường Gặp',
        subtitle: 'Áp lực mở, đại thể, tế bào – sinh hóa, vi sinh, bảng đối chiếu 6 hội chứng, công thức hiệu chỉnh chạm mạch và bẫy phân ly đạm - tế bào',
        description: 'Hướng dẫn thực chiến đọc kết quả dịch não tủy (DNT): đo áp lực mở & đại thể (xanthochromia, màng mạng nhện), tế bào học, tỷ số Glucose DNT/máu, Lactate, ADA, nhuộm Gram/CrAg/GeneXpert, phân biệt chạm mạch vs xuất huyết dưới nhện, ảnh hưởng kháng sinh trước LP và biện luận ca bệnh phân ly đạm - tế bào.',
        estimatedMinutes: 22,
        tags: ['Dịch não tủy (DNT)', 'Chọc dò tủy sống', 'Viêm màng não vi khuẩn', 'Viêm màng não virus', 'Viêm màng não lao', 'Cryptococcus', 'Xuất huyết dưới nhện (SAH)', 'Chạm mạch thủ thuật', 'Phân ly đạm - tế bào', 'QĐ 4068/QĐ-BYT', 'WHO 2024'],
        keyTakeaway: 'Luôn đo đường huyết tĩnh mạch cùng lúc chọc dò để tính tỷ số Glucose DNT/máu (< 0,4 gợi ý vi khuẩn/lao); hiệu chỉnh trừ 1 WBC mỗi 500–1.000 RBC khi chạm mạch và cảnh giác phân ly đạm - tế bào để tránh lạm dụng kháng sinh.',
        order: 1,
        filePath: 'truyen-nhiem/viem-nao-mang-nao/vmn-01-phan-tich-ket-qua-dich-nao-tuy.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-12',
        evidenceLevel: 'EBM 2026 • WHO 2024 • IDSA / ESCMID • QĐ 4068/QĐ-BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Bài Học', icon: 'fa-bolt' },
          { id: 'sec-collection-gross', number: 2, title: 'Quy Trình Thu Thập, Áp Lực Mở & Đại Thể DNT', icon: 'fa-droplet' },
          { id: 'sec-routine-params', number: 3, title: 'Thông Số Tế Bào, Sinh Hóa & Vi Sinh Chuyên Sâu', icon: 'fa-vial-virus' },
          { id: 'sec-syndrome-matrix', number: 4, title: 'Bảng Đối Chiếu 6 Hội Chứng Dịch Não Tủy Kinh Điển', icon: 'fa-table-list' },
          { id: 'sec-diagnostic-svg', number: 5, title: 'Lưu Đồ Tiếp Cận DNT & Định Hướng Xử Trí Sớm', icon: 'fa-diagram-project' },
          { id: 'sec-pitfalls', number: 6, title: 'Tình Huống Đặc Biệt & Cạm Bẫy Đọc Kết Quả', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Phân Ly Đạm - Tế Bào & Chạm Mạch', icon: 'fa-user-doctor' },
          { id: 'sec-key-pearls', number: 8, title: '4 Thông Điệp Thực Hành Cốt Lõi (Key Pearls)', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'vmn-02-khang-sinh-kinh-nghiem-va-trung-dich-viem-mang-nao-mu',
        slug: 'vmn-02-khang-sinh-kinh-nghiem-va-trung-dich-viem-mang-nao-mu',
        diseaseId: 'viem-nao-mang-nao',
        specialtyId: 'truyen-nhiem',
        title: 'Điều Trị Kháng Sinh Theo Kinh Nghiệm & Trúng Đích Trong Viêm Màng Não Vi Khuẩn Cấp Tính',
        subtitle: 'Cửa sổ vàng 1 giờ, phân tầng 6 nhóm cơ địa (bao gồm ESBL Việt Nam), Dexamethasone, lưu đồ SVG và ca bệnh Não mô cầu PCR',
        description: 'Hướng dẫn thực chiến lựa chọn kháng sinh kinh nghiệm và trúng đích trong viêm màng não mủ: cửa sổ vàng 1 giờ, phân tầng theo lứa tuổi/Listeria/Phế cầu kháng C3G/hậu phẫu/ESBL cộng đồng tại Việt Nam, quy tắc dùng và ngưng Dexamethasone, lưu đồ SVG tổng hợp và ca lâm sàng Não mô cầu định danh bằng Real-time PCR.',
        estimatedMinutes: 18,
        tags: ['Viêm màng não vi khuẩn', 'Kháng sinh kinh nghiệm', 'Kháng sinh trúng đích', 'Cửa sổ vàng 1 giờ', 'Dexamethasone', 'Listeria monocytogenes', 'ESBL Việt Nam', 'Neisseria meningitidis', 'Real-time PCR', 'QĐ 4068/QĐ-BYT', 'WHO 2024', 'NICE NG240'],
        keyTakeaway: 'Khởi động kháng sinh IV trong ≤ 1 giờ (không trì hoãn vì CT/LP); nền tảng Ceftriaxone/Cefotaxime + Ampicillin nếu nguy cơ Listeria, cân nhắc Meropenem ở cơ địa ĐTĐ/corticoid/giun lươn tại Việt Nam (75,9% E. coli ESBL) và tận dụng Real-time PCR khi soi Gram âm tính do kháng sinh tuyến trước.',
        order: 2,
        filePath: 'truyen-nhiem/viem-nao-mang-nao/vmn-02-khang-sinh-kinh-nghiem-va-trung-dich-viem-mang-nao-mu.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-21',
        evidenceLevel: 'EBM 2026 • WHO 2024 • NICE NG240 • IDSA / ESCMID • QĐ 4068/QĐ-BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Cửa Sổ Vàng 1 Giờ', icon: 'fa-bolt' },
          { id: 'sec-empiric-stratification', number: 2, title: 'Phân Tầng Phác Đồ Kinh Nghiệm Theo Lứa Tuổi & Cơ Địa', icon: 'fa-layer-group' },
          { id: 'sec-adjunctive-duration', number: 3, title: 'Liệu Pháp Corticoid Hỗ Trợ & Thời Gian Điều Trị Kinh Nghiệm', icon: 'fa-syringe' },
          { id: 'sec-algorithm-svg', number: 4, title: 'Lưu Đồ Tổng Hợp Kháng Sinh Kinh Nghiệm & Trúng Đích', icon: 'fa-diagram-project' },
          { id: 'sec-pitfalls', number: 5, title: 'Cạm Bẫy Lâm Sàng Sống Còn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Thực Chiến: VMN Não Mô Cầu & Giá Trị Real-time PCR', icon: 'fa-user-doctor' },
          { id: 'sec-summary', number: 7, title: 'Tổng Kết & Khuyến Cáo Thực Hành Lâm Sàng', icon: 'fa-clipboard-check' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'viem-phoi-cong-dong',
    slug: 'viem-phoi-cong-dong',
    specialtyId: 'truyen-nhiem',
    name: 'Viêm Phổi & Nhiễm Trùng Hô Hấp Dưới (CAP / HAP / VAP)',
    nameEn: 'Pneumonia & Lower Respiratory Tract Infections',
    icd10: 'J18.9 / J15.9',
    icon: 'fa-lungs-virus',
    color: '#06b6d4',
    badge: 'EBM 2026 • Nhiễm khuẩn Hô hấp',
    summary: 'Kinh nghiệm sử dụng kháng sinh trong CAP, HAP & VAP tại Việt Nam: bản đồ đề kháng tại chỗ, tối ưu PK/PD & thâm nhập mô phổi (ELF), phác đồ CRAB/CRE, xuống thang sau 48–72h và tiêu chuẩn IV-to-PO.',
    keyPearlsPreview: [
      'Cấm đơn trị Macrolide cho CAP ngoại trú tại Việt Nam vì phế cầu kháng macrolide > 90%; ưu tiên Amoxicillin hoặc Beta-lactam + Macrolide/Doxycycline',
      'Beta-lactam và Aminoglycoside thấm ELF kém -> truyền kéo dài 3–4h cho Beta-lactam, liều cao 1 lần/ngày cho Aminoglycoside và TDM Vancomycin đạt AUC/MIC 400–600',
      'VAP do CRAB: phối hợp Colistin TM (có liều nạp) + Sulbactam liều cao (6–9 g/ngày truyền 4h) ± Meropenem liều cao ± Colistin khí dung màng rung',
      'Đánh giá lúc 48–72h để xuống thang, chuyển IV-to-PO khi đủ 5 tiêu chuẩn ổn định và cân nhắc dừng thuốc khi PCT < 0,25 ng/mL hoặc giảm ≥ 80%'
    ],
    guidelines: ['Quyết định 4815/QĐ-BYT', 'Hội Hô Hấp VN (2023–2024)', 'ATS/IDSA & ERS/ESICM 2023', 'NICE NG250'],
    order: 6,
    articles: [
      {
        id: 'vp-01-kinh-nghiem-su-dung-khang-sinh-nhiem-trung-ho-hap',
        slug: 'vp-01-kinh-nghiem-su-dung-khang-sinh-nhiem-trung-ho-hap',
        diseaseId: 'viem-phoi-cong-dong',
        specialtyId: 'truyen-nhiem',
        title: 'Kinh Nghiệm Sử Dụng Kháng Sinh Ở Bệnh Nhân Nhiễm Trùng Hô Hấp (CAP, HAP & VAP)',
        subtitle: 'Dịch tễ đề kháng tại Việt Nam, tối ưu PK/PD & thâm nhập ELF, phác đồ CAP/HAP/VAP, xử trí CRAB/CRE, xuống thang & IV-to-PO',
        description: 'Hướng dẫn thực chiến sử dụng kháng sinh trong nhiễm trùng hô hấp dưới tại Việt Nam: từ xu hướng đề kháng phế cầu >90% Macrolide và CRAB ICU, nguyên tắc PK/PD & 6 tương tác thuốc nguy hiểm, phân tầng CURB-65 & ATS/IDSA, lưu đồ HAP/VAP đến tiêu chuẩn chuyển đường uống (IV-to-PO), động học Procalcitonin và 3 ca lâm sàng điển hình.',
        estimatedMinutes: 28,
        tags: [
          'Viêm phổi cộng đồng (CAP)',
          'Viêm phổi bệnh viện (HAP/VAP)',
          'Tối ưu PK/PD',
          'Thâm nhập mô phổi ELF',
          'Kháng sinh đa kháng (CRAB/CRE)',
          'CURB-65',
          'Xuống thang & IV-to-PO',
          'Procalcitonin',
          'QĐ 4815/QĐ-BYT',
          'ATS/IDSA & ERS 2023'
        ],
        keyTakeaway: 'Tiêm kháng sinh trong ≤ 1h nếu sốc/HAP-VAP nặng (≤ 4h nếu CAP nhập viện); cấm đơn trị Macrolide tại VN; truyền kéo dài Beta-lactam 3–4h; phối hợp diệt CRAB; xuống thang và chuyển IV-to-PO ở mốc 48–72h.',
        order: 1,
        filePath: 'truyen-nhiem/viem-phoi/vp-01-kinh-nghiem-su-dung-khang-sinh-nhiem-trung-ho-hap.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-17',
        evidenceLevel: 'EBM 2026 • QĐ 4815/QĐ-BYT • Hội Hô Hấp VN 2023–2024 • ATS/IDSA • ERS 2023',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Bài Học', icon: 'fa-bolt' },
          { id: 'sec-epidemiology', number: 2, title: 'Đại Cương & Dịch Tễ Vi Sinh Đề Kháng Tại Việt Nam', icon: 'fa-virus-covid' },
          { id: 'sec-pkpd-pharmacology', number: 3, title: 'Nguyên Tắc PK/PD, Thâm Nhập Phổi (ELF) & Tương Tác Thuốc', icon: 'fa-flask-vial' },
          { id: 'sec-cap-regimens', number: 4, title: 'Phác Đồ Kháng Sinh Viêm Phổi Cộng Đồng (CAP)', icon: 'fa-lungs' },
          { id: 'sec-hap-vap-mdr', number: 5, title: 'Phác Đồ HAP / VAP & Xử Trí Vi Khuẩn Đa Kháng (CRAB / CRE)', icon: 'fa-hospital' },
          { id: 'sec-deescalation-duration', number: 6, title: 'Xuống Thang, Chuyển Đường Uống (IV-to-PO) & Thời Gian Điều Trị', icon: 'fa-arrows-rotate' },
          { id: 'sec-pitfalls', number: 7, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Trong Kháng Sinh Hô Hấp', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-scenarios', number: 8, title: 'Tuyển Tập 3 Ca Lâm Sàng Thực Chiến Tại Giường Bệnh', icon: 'fa-user-doctor' },
          { id: 'sec-takeaways-references', number: 9, title: 'Thông Điệp Thực Hành & Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'vp-02-yeu-to-tien-luong-that-bai-dieu-tri-khang-sinh',
        slug: 'vp-02-yeu-to-tien-luong-that-bai-dieu-tri-khang-sinh',
        diseaseId: 'viem-phoi-cong-dong',
        specialtyId: 'truyen-nhiem',
        title: 'Các Yếu Tố Tiên Lượng Thất Bại Điều Trị Kháng Sinh Ở Bệnh Nhân Viêm Phổi',
        subtitle: 'Phân loại thất bại sớm/muộn mốc 72h, 6 trục tiên lượng, bảng chấm chi tiết PSI (20 biến) & PES (MDR), PK/PD phổi (ELF), mô bệnh học 2026 và ca ICU',
        description: 'Hướng dẫn thực chiến nhận diện và xử trí thất bại điều trị kháng sinh trong CAP và HAP/VAP: định nghĩa mốc 72 giờ vs đáp ứng chậm (X-quang 4–6 tuần), bảng tính chi tiết thang điểm PSI (Fine Score 20 biến) và PES (Prina 2015), đối chiếu CURB-65/ATS-IDSA/SMART-COP, dược lý PK/PD tại dịch phế nang ELF, phân tích gộp mô bệnh học 2026 và ca lâm sàng Pseudomonas đa kháng biến chứng viêm mủ màng phổi.',
        estimatedMinutes: 30,
        tags: [
          'Thất bại điều trị kháng sinh',
          'Viêm phổi cộng đồng (CAP)',
          'Viêm phổi bệnh viện (HAP/VAP)',
          'Thang điểm PSI (Fine)',
          'Thang điểm PES (MDR)',
          'CURB-65 & ATS/IDSA',
          'SMART-COP',
          'PK/PD & Mô phổi ELF',
          'Viêm mủ màng phổi',
          'Động học Procalcitonin',
          'Mô bệnh học phổi',
          'EBM 2026'
        ],
        keyTakeaway: 'Phân biệt thất bại sớm (≤ 72h) vs muộn (> 72h) và đáp ứng chậm (X-quang 4–6 tuần); chấm song song độ nặng (ATS/IDSA ≥ 3, PSI > 90) với PES ≥ 5 để phát hiện sớm vi khuẩn MDR; rà soát nhánh không nhiễm trùng, biến chứng mủ màng phổi và tối ưu PK/PD (truyền kéo dài Beta-lactam).',
        order: 2,
        filePath: 'truyen-nhiem/viem-phoi/vp-02-yeu-to-tien-luong-that-bai-dieu-tri-khang-sinh.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-17',
        evidenceLevel: 'EBM 2026 • Hội Hô Hấp VN 2023–2024 • ATS/IDSA • ERS 2023 • NICE NG250',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây, Mục Tiêu & Định Nghĩa Thất Bại (Mốc 72 Giờ)', icon: 'fa-bolt' },
          { id: 'sec-six-axes', number: 2, title: 'Bản Đồ 6 Trục Yếu Tố Tiên Lượng: Vật Chủ & Vi Sinh Kháng Thuốc', icon: 'fa-diagram-project' },
          { id: 'sec-severity-scores', number: 3, title: 'Hệ Thống Thang Điểm Tiên Lượng: Chi Tiết PSI, PES, CURB-65 & ATS/IDSA', icon: 'fa-clipboard-check' },
          { id: 'sec-pkpd-complications', number: 4, title: 'Dược Lý PK/PD (ELF), Biến Chứng Tại Chỗ & Động Học Biomarker – Mô Bệnh Học', icon: 'fa-flask-vial' },
          { id: 'sec-approach-workflow', number: 5, title: 'Quy Trình 4 Bước Tiếp Cận & Xử Trí Thất Bại Điều Trị Sau 48–72 Giờ', icon: 'fa-route' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Khi Đánh Giá Thất Bại Kháng Sinh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Thất Bại Sớm Do Pseudomonas Đa Kháng & Viêm Mủ Màng Phổi', icon: 'fa-user-doctor' },
          { id: 'sec-quiz-references', number: 8, title: 'Câu Hỏi Lượng Giá Tự Học & Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'vp-03-hinh-anh-xquang-goi-y-tac-nhan-viem-phoi',
        slug: 'vp-03-hinh-anh-xquang-goi-y-tac-nhan-viem-phoi',
        diseaseId: 'viem-phoi-cong-dong',
        specialtyId: 'truyen-nhiem',
        title: 'Các Hình Ảnh Gợi Ý Tác Nhân Viêm Phổi Trên X-quang Ngực: Từ Dấu Hiệu X-quang Đến Quyết Định Điều Trị',
        subtitle: '4 mẫu hình tổn thương, bảng đối chiếu 8 nhóm tác nhân, CA-MRSA/PVL, thang điểm PES, ATS/IDSA vs CURB-65 vs PSI và ca viêm phổi hoại tử sau cúm A',
        description: 'Hướng dẫn đọc X-quang ngực để định hướng tác nhân vi sinh trong viêm phổi: đông đặc phế nang, phế quản phổi, mô kẽ, hoại tử hang/bóng khí; bảng đối chiếu phế cầu, tụ cầu/CA-MRSA, Klebsiella, Pseudomonas, Haemophilus, Mycoplasma, Legionella, virus; cơ chế độc tố PVL, thang điểm PES, giới hạn của X-quang (CT, siêu âm màng phổi), giá trị tiên lượng ATS/IDSA và phác đồ Linezolid/Vancomycin + IVIG + dẫn lưu màng phổi.',
        estimatedMinutes: 25,
        tags: [
          'X-quang ngực & tác nhân vi sinh',
          'Viêm phổi cộng đồng nặng',
          'CA-MRSA & độc tố PVL',
          'Viêm phổi hoại tử',
          'Bóng khí (pneumatocele)',
          'Thang điểm PES (MDR)',
          'ATS/IDSA vs CURB-65 vs PSI',
          'Linezolid & Vancomycin',
          'IVIG & dẫn lưu màng phổi',
          'Viêm phổi sau cúm',
          'EBM 2026'
        ],
        keyTakeaway: 'Hang hoại tử/bóng khí biến đổi nhanh trên X-quang ở CAP nặng sau cúm là báo động đỏ CA-MRSA/PVL: phủ ngay Linezolid hoặc Vancomycin (không chờ cấy), phối hợp kháng virus, dẫn lưu triệt để ổ mủ màng phổi; X-quang có thể âm tính giả nên cần CT và siêu âm màng phổi bổ trợ.',
        order: 3,
        filePath: 'truyen-nhiem/viem-phoi/vp-03-hinh-anh-xquang-goi-y-tac-nhan-viem-phoi.mdx',
        isFeatured: false,
        lastUpdated: '2026-11-30',
        evidenceLevel: 'EBM 2026 • ATS/IDSA 2019 • GLIMP 2016 • Hội Hô hấp VN 2023–2025 • ASHP/IDSA 2020',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Hai Câu Hỏi Lâm Sàng Then Chốt', icon: 'fa-bolt' },
          { id: 'sec-xray-patterns', number: 2, title: 'Bốn Mẫu Hình Tổn Thương X-quang Ngực & Định Hướng Vi Sinh', icon: 'fa-x-ray' },
          { id: 'sec-xray-matrix', number: 3, title: 'Bảng Đối Chiếu Đặc Điểm X-quang Theo Tám Nhóm Tác Nhân', icon: 'fa-table-list' },
          { id: 'sec-mrsa-pvl', number: 4, title: 'CA-MRSA, Độc Tố Panton-Valentine (PVL) & Thang Điểm PES', icon: 'fa-biohazard' },
          { id: 'sec-limitations', number: 5, title: 'Giới Hạn Của X-quang Ngực & Vai Trò Bắt Buộc Của CT, Siêu Âm Màng Phổi', icon: 'fa-magnifying-glass-chart' },
          { id: 'sec-prognostic-scores', number: 6, title: 'Giá Trị Tiên Lượng: ATS/IDSA So Với CURB-65 Và PSI', icon: 'fa-chart-line' },
          { id: 'sec-treatment', number: 7, title: 'Quyết Định Điều Trị Viêm Phổi Hoại Tử Nghi CA-MRSA: Bốn Trụ Cột', icon: 'fa-pills' },
          { id: 'sec-pitfalls', number: 8, title: 'Lưới Cạm Bẫy Lâm Sàng Khi Đọc X-quang Ngực Viêm Phổi', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 9, title: 'Ca Lâm Sàng Thực Chiến: Viêm Phổi Hoại Tử Kịch Phát Sau Cúm A', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'cum-mua',
    slug: 'cum-mua',
    specialtyId: 'truyen-nhiem',
    name: 'Cúm & Nhiễm Trùng Hô Hấp Virus Cấp',
    nameEn: 'Influenza & Acute Viral Respiratory Infection',
    icd10: 'J10',
    icon: 'fa-head-side-cough',
    color: '#10b981',
    badge: 'EBM 2026 • Dịch tễ Mùa',
    summary: 'Chỉ định thuốc kháng virus đặc hiệu theo phân tầng mức độ nặng (WHO 2024, CDC/IDSA), cửa sổ vàng 48 giờ, bảng phác đồ Oseltamivir/Baloxavir/Zanamivir/Peramivir và tránh lạm dụng Corticosteroid.',
    keyPearlsPreview: [
      'Cúm nặng / nội trú: Khởi động Oseltamivir 75 mg x 2/ngày NGAY trong Ngày 0, không chờ RT-PCR (trì hoãn làm tăng tử vong 14%–40%)',
      'Cúm nhẹ ngoại trú nguy cơ cao: Ưu tiên Baloxavir marboxil liều đơn (40/80 mg) trong 48h (WHO 2024) hoặc Oseltamivir (CDC/IDSA)',
      'Không dùng kháng virus thường quy cho người khỏe mạnh nguy cơ thấp; tránh tuyệt đối Corticosteroid thường quy và Zanamivir hít ở hen/COPD',
      'Bệnh nhân cúm có dấu hiệu sốt lại sau khi đã lui sốt kèm đờm mủ, PCT tăng cao hoặc đông đặc mới X-quang phải cảnh giác bội nhiễm vi khuẩn'
    ],
    guidelines: ['WHO Influenza Guidelines 2024', 'CDC Influenza Antiviral Guidance', 'IDSA Influenza Guidelines'],
    order: 7,
    articles: [
      {
        id: 'cum-01-khi-nao-can-dieu-tri-dac-hieu',
        slug: 'cum-01-khi-nao-can-dieu-tri-dac-hieu',
        diseaseId: 'cum-mua',
        specialtyId: 'truyen-nhiem',
        title: 'Cúm Mùa: Khi Nào Cần Điều Trị Đặc Hiệu?',
        subtitle: 'Phân tầng cúm nặng vs không nặng (WHO 2024), nhóm nguy cơ cao, cửa sổ 48h (FluSurv-NET), Oseltamivir vs Baloxavir và cạm bẫy Corticosteroid',
        description: 'Hướng dẫn toàn diện chỉ định thuốc kháng virus đặc hiệu trong cúm mùa: phân tầng mức độ nặng và yếu tố nguy cơ, lưu đồ quyết định WHO 2024 & CDC/IDSA, bằng chứng tử vong theo thời gian từ FluSurv-NET (26.233 ca), bảng dược lý 4 thuốc (Oseltamivir, Baloxavir, Zanamivir, Peramivir), dự phòng PEP và ca thực chiến cúm A/H3N2 trên nền COPD.',
        estimatedMinutes: 20,
        tags: ['Cúm mùa', 'Oseltamivir', 'Baloxavir marboxil', 'Zanamivir & Peramivir', 'Cửa sổ 48 giờ', 'Phân tầng nguy cơ', 'WHO 2024', 'CDC / IDSA'],
        keyTakeaway: 'Cúm nặng/nội trú: dùng Oseltamivir ngay Ngày 0 không chờ RT-PCR; ngoại trú nguy cơ cao: Baloxavir liều đơn trong 48h; khỏe mạnh nguy cơ thấp: không dùng kháng virus; nói KHÔNG với Corticosteroid thường quy.',
        order: 1,
        filePath: 'truyen-nhiem/cum/cum-01-khi-nao-can-dieu-tri-dac-hieu.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-17',
        evidenceLevel: 'EBM 2026 • WHO 2024 • CDC / IDSA',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Đặt Vấn Đề Lâm Sàng', icon: 'fa-bolt' },
          { id: 'sec-risk-stratification', number: 2, title: 'Phân Tầng Lâm Sàng & Nhận Diện Nhóm Nguy Cơ Cao', icon: 'fa-layer-group' },
          { id: 'sec-antiviral-indications', number: 3, title: 'Chỉ Định Điều Trị Đặc Hiệu & Lưu Đồ Thuật Toán', icon: 'fa-diagram-project' },
          { id: 'sec-golden-window', number: 4, title: 'Cửa Sổ Thời Gian Vàng 48 Giờ & Bằng Chứng FluSurv-NET', icon: 'fa-clock' },
          { id: 'sec-antiviral-pharmacology', number: 5, title: 'Chi Tiết Thuốc Kháng Virus & Các Thực Hành Cần Tránh', icon: 'fa-pills' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Thực Chiến: Cúm A/H3N2 Nặng Trên Nền COPD', icon: 'fa-user-doctor' },
          { id: 'sec-take-home', number: 7, title: 'Năm Thông Điệp Thực Hành Cốt Lõi (Take-Home Messages)', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'uon-van',
    slug: 'uon-van',
    specialtyId: 'truyen-nhiem',
    name: 'Uốn Ván (Tetanus)',
    nameEn: 'Tetanus Infection',
    icd10: 'A35',
    icon: 'fa-syringe',
    color: '#f59e0b',
    badge: 'Hồi sức Đặc biệt',
    summary: 'Kinh nghiệm xử trí co cứng và co giật cơ, mở khí quản chủ động sớm, xử lý vết thương ngõ vào, SAT vs TIG và phối hợp Metronidazole.',
    keyPearlsPreview: [
      'Mở khí quản chủ động sớm trong uốn ván độ II trở lên để kiểm soát co thắt thanh quản đột ngột gây tử vong',
      'Ưu tiên dùng Kháng thể uốn ván người (TIG) nếu có điều kiện để tránh nguy cơ sốc phản vệ so với huyết thanh ngựa (SAT)'
    ],
    guidelines: ['Hướng dẫn Chẩn đoán & Điều trị Uốn ván Bộ Y tế'],
    order: 8,
    articles: []
  },
  {
    id: 'sot-ret',
    slug: 'sot-ret',
    specialtyId: 'truyen-nhiem',
    name: 'Sốt Rét (Malaria)',
    nameEn: 'Malaria Infection (P. falciparum & P. vivax)',
    icd10: 'B54',
    icon: 'fa-temperature-arrow-up',
    color: '#eab308',
    badge: 'Bệnh Ký sinh trùng',
    summary: 'Nhận diện sốt rét ác tính (thể não, suy thận, đái huyết cầu tố), Artemisinin tiêm tĩnh mạch, điều trị tiệt căn thể ngủ P. vivax với Primaquine và sàng lọc G6PD.',
    keyPearlsPreview: [
      'Artesunate tiêm tĩnh mạch là thuốc lựa chọn hàng đầu cho sốt rét ác tính, vượt trội hơn Quinin',
      'Bắt buộc xét nghiệm men G6PD trước khi dùng Primaquine điều trị tiệt căn thể ngủ P. vivax để ngừa tán huyết cấp'
    ],
    guidelines: ['WHO Guidelines for Malaria 2024', 'Quyết định 2699/QĐ-BYT'],
    order: 9,
    articles: []
  },
  {
    id: 'roi-loan-tri-giac',
    slug: 'roi-loan-tri-giac',
    specialtyId: 'truyen-nhiem',
    name: 'Rối Loạn Tri Giác & Hôn Mê',
    nameEn: 'Altered Mental Status & Coma',
    icd10: 'R40.2',
    icon: 'fa-brain',
    color: '#6366f1',
    badge: 'Cấp cứu Thần kinh – Truyền nhiễm',
    summary: 'Tiếp cận nguyên nhân và xử trí cấp cứu bệnh nhân rối loạn tri giác / hôn mê: giải phẫu aRAS, ABCDE & Coma Cocktail, phân biệt tổn thương cấu trúc vs chuyển hóa (AEIOU-TIPS, Toxidromes), khám GCS/FOUR/đồng tử và bẫy tắc động mạch thân nền.',
    keyPearlsPreview: [
      'Thử đường huyết mao mạch & đánh giá SpO2 trong 2 phút đầu tiên; đặt NKQ khi GCS ≤ 8 và cố định cột sống cổ nếu nghi chấn thương',
      'Bộ ba Coma Cocktail: Dextrose 50% (glucose < 70 mg/dL), Thiamine 100–500 mg IV trước/cùng truyền đường, Naloxone 0,4–2 mg IV nếu nghi Opioid',
      'Tổn thương vỏ não 1 bên đơn độc KHÔNG gây hôn mê trừ khi có hiệu ứng khối gây tụt não chèn ép thân não (aRAS)',
      'Đồng tử đầu kim kèm apneustic, ocular bobbing và duỗi cứng mất não: cảnh giác tắc động mạch thân nền hoặc xuất huyết cầu não'
    ],
    guidelines: ['ENLS Coma Protocol v6.0 (2024)', 'Quyết định 5331/QĐ-BYT'],
    order: 10,
    articles: [
      {
        id: 'roi-loan-tri-giac-01-tiep-can-nguyen-nhan-va-cap-cuu',
        slug: 'roi-loan-tri-giac-01-tiep-can-nguyen-nhan-va-cap-cuu',
        diseaseId: 'roi-loan-tri-giac',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Nguyên Nhân & Xử Trí Cấp Cứu Bệnh Nhân Rối Loạn Tri Giác / Hôn Mê',
        subtitle: 'Giải phẫu aRAS, quy trình ABCDE & Coma Cocktail, phân biệt Cấu trúc vs AEIOU-TIPS / Toxidromes, thang điểm GCS/FOUR và ca thực chiến tắc ĐM thân nền',
        description: 'Hướng dẫn toàn diện tiếp cận bệnh nhân rối loạn tri giác và hôn mê: từ sinh lý bệnh aRAS, lưu đồ cấp cứu 2 phút đầu, bảng AEIOU-TIPS, 5 hội chứng độc học (Toxidromes), thăm khám đồng tử – kiểu thở – Coma Mimics đến chiến lược cận lâm sàng 3 bậc và ca lâm sàng tắc động mạch thân nền.',
        estimatedMinutes: 25,
        tags: ['Rối loạn tri giác', 'Hôn mê', 'aRAS', 'ABCDE & Coma Cocktail', 'AEIOU-TIPS', 'Toxidromes', 'GCS & FOUR', 'Tắc động mạch thân nền', 'ENLS v6.0', 'QĐ 5331/QĐ-BYT'],
        keyTakeaway: 'Ổn định ABCDE và đo đường huyết mao mạch/SpO2 trong 2 phút đầu; phân biệt tổn thương cấu trúc (dấu khu trú/CT) với chuyển hóa-độc chất (AEIOU-TIPS); bắt buộc chụp CT sọ trước khi chọc dò dịch não tủy.',
        order: 1,
        filePath: 'truyen-nhiem/roi-loan-tri-giac/roi-loan-tri-giac-01-tiep-can-nguyen-nhan-va-cap-cuu.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-12',
        evidenceLevel: 'EBM 2026 • ENLS v6.0 (2024) • QĐ 5331/QĐ-BYT',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Bài Học', icon: 'fa-bolt' },
          { id: 'sec-neuroanatomy', number: 2, title: 'Giải Phẫu & Sinh Lý Bệnh Học Của Tri Giác', icon: 'fa-brain' },
          { id: 'sec-abcde', number: 3, title: 'Cấp Cứu Ban Đầu ABCDE & Điều Trị Đảo Ngược Tức Thì', icon: 'fa-truck-medical' },
          { id: 'sec-etiologies', number: 4, title: 'Phân Loại Hệ Thống Nguyên Nhân (Cấu Trúc, AEIOU-TIPS & Toxidromes)', icon: 'fa-layer-group' },
          { id: 'sec-neuro-exam', number: 5, title: 'Thăm Khám Thần Kinh Có Định Hướng Nguyên Nhân', icon: 'fa-eye' },
          { id: 'sec-workup', number: 6, title: 'Chiến Lược Cận Lâm Sàng Theo 3 Bậc', icon: 'fa-microscope' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Hôn Mê Do Tắc Động Mạch Thân Nền', icon: 'fa-user-doctor' },
          { id: 'sec-pitfalls', number: 8, title: 'Cạm Bẫy Lâm Sàng & Điểm Then Chốt Cần Nhớ', icon: 'fa-triangle-exclamation' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'sot-crnn',
    slug: 'sot-crnn',
    specialtyId: 'truyen-nhiem',
    name: 'Sốt Không Rõ Nguyên Nhân (FUO)',
    nameEn: 'Fever of Unknown Origin',
    icd10: 'R50.9',
    icon: 'fa-temperature-arrow-up',
    color: '#f59e0b',
    badge: 'EBM 2026 • Delphi Consensus',
    summary: 'Quy trình tiếp cận từng bước sốt kéo dài (FUO) và viêm chưa rõ nguyên nhân (IUO): 5 nhóm căn nguyên kinh điển, bộ xét nghiệm tối thiểu tiêu chuẩn, khai thác manh mối PDCs, ứng dụng 18F-FDG PET/CT, sinh thiết đích và nghệ thuật điều trị thử.',
    keyPearlsPreview: [
      'Sốt kéo dài không đồng nghĩa với nhiễm trùng: bệnh tự miễn/viêm mạch và bệnh lý ác tính chiếm tỷ trọng lớn',
      'Khám lâm sàng có hệ thống lặp lại mỗi ngày để tìm manh mối PDCs (đáy mắt, ĐM thái dương, hạch, mào tinh hoàn)',
      'Bộ xét nghiệm tối thiểu (cấy máu 3 bộ, CT ngực-bụng-chậu cản quang) phải hoàn tất trước khi nghĩ đến FUO',
      '18F-FDG PET/CT có giá trị then chốt trong định vị mục tiêu sinh thiết mô khi các thăm dò cơ bản âm tính'
    ],
    guidelines: ['Delphi Consensus 2024 (FUO/IUO Update)', 'Mandell Infectious Diseases 9th Ed', 'Petersdorf & Durack Consensus'],
    order: 11,
    articles: [
      {
        id: 'fuo-01-tiep-can-chan-doan-va-xu-tri',
        slug: 'fuo-01-tiep-can-chan-doan-va-xu-tri',
        diseaseId: 'sot-crnn',
        specialtyId: 'truyen-nhiem',
        title: 'Tiếp Cận Bệnh Nhân Sốt Kéo Dài & Sốt Không Rõ Nguyên Nhân (FUO)',
        subtitle: 'Đồng thuận quốc tế Delphi 2024, phân loại 5 nhóm nguyên nhân, khai thác manh mối PDCs, bộ xét nghiệm tối thiểu, vai trò 18F-FDG PET/CT và ca thực chiến GCA',
        description: 'Hướng dẫn toàn diện tiếp cận sốt không rõ nguyên nhân (FUO) và viêm chưa rõ nguyên nhân (IUO) theo đồng thuận Delphi 2024, từ bộ xét nghiệm tối thiểu, khai thác manh mối PDCs, chỉ định 18F-FDG PET/CT đến ca lâm sàng viêm động mạch tế bào khổng lồ (GCA).',
        estimatedMinutes: 25,
        tags: ['FUO', 'Sốt kéo dài', 'IUO', 'PDCs', '18F-FDG PET/CT', 'Viêm mạch GCA', 'Bộ xét nghiệm tối thiểu', 'Sốt do thuốc', 'EBM 2026'],
        keyTakeaway: 'Sốt kéo dài không đồng nghĩa nhiễm trùng; khám lâm sàng lặp lại mỗi ngày tìm PDCs; CT ngực-bụng-chậu cản quang là tối thiểu; cấm kháng sinh/corticoid bao vây khi bệnh nhân ổn định.',
        order: 1,
        filePath: 'truyen-nhiem/sot-crnn/fuo-01-tiep-can-chan-doan-va-xu-tri.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • Delphi Consensus / Mandell',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây (The Bottom Line & Rule of Thumb)', icon: 'fa-bolt' },
          { id: 'sec-definitions', number: 2, title: 'Định Nghĩa Cổ Điển & Cập Nhật Đồng Thuận Quốc Tế (FUO & IUO)', icon: 'fa-temperature-arrow-up' },
          { id: 'sec-etiology', number: 3, title: 'Năm Nhóm Căn Nguyên Kinh Điển Gây Sốt Kéo Dài', icon: 'fa-viruses' },
          { id: 'sec-pdcs', number: 4, title: 'Khai Thác Manh Mối Tiềm Tàng (PDCs) & Khám Thực Thể Toàn Diện', icon: 'fa-magnifying-glass' },
          { id: 'sec-minimum-workup', number: 5, title: 'Bộ Xét Nghiệm Tối Thiểu Bắt Buộc (Bậc 1 Minimum Workup)', icon: 'fa-vial' },
          { id: 'sec-advanced-workup', number: 6, title: 'Thăm Dò Nâng Cao: 18F-FDG PET/CT, TEE, Sinh Thiết & NGS', icon: 'fa-microscope' },
          { id: 'sec-treatment-trials', number: 7, title: 'Nguyên Tắc Xử Trí, Sốt Do Thuốc & Nghệ Thuật Điều Trị Thử', icon: 'fa-pills' },
          { id: 'sec-pitfalls', number: 8, title: 'Bốn Cạm Bẫy Nguy Hiểm Cần Tránh Khi Tiếp Cận FUO', icon: 'fa-triangle-exclamation' },
          { id: 'sec-bedside-case', number: 9, title: 'Ca Lâm Sàng Thực Chiến: Viêm Động Mạch Tế Bào Khổng Lồ (GCA)', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'fuo-02-tam-soat-o-nhiem-trung-source-control',
        slug: 'fuo-02-tam-soat-o-nhiem-trung-source-control',
        diseaseId: 'sot-crnn',
        specialtyId: 'truyen-nhiem',
        title: 'Tầm Soát Các Ổ Nhiễm Trùng Từ Cơ Bản Đến Nâng Cao & Kiểm Soát Nguồn Nhiễm (Source Control)',
        subtitle: 'Mô hình 3 tầng bậc, động học biomarkers (CRP, PCT, Presepsin, IG%), hướng dẫn vi sinh IDSA/ASM, hình ảnh học chuyên sâu và ca thực chiến',
        description: 'Hướng dẫn toàn diện quy trình tầm soát ổ nhiễm trùng theo 3 tầng bậc từ lâm sàng, dấu ấn sinh học phản ứng viêm đến kỹ thuật vi sinh phân tử và PET/CT, tuân thủ nguyên tắc giờ vàng kiểm soát nguồn nhiễm (Source Control) theo Surviving Sepsis Campaign.',
        estimatedMinutes: 30,
        tags: ['Tầm soát ổ nhiễm trùng', 'Source Control', 'Nhiễm trùng huyết', 'Dấu ấn sinh học', 'Procalcitonin', 'Presepsin', 'IG%', 'IDSA/ASM', '18F-FDG PET/CT', 'MALDI-TOF', 'mNGS', 'EBM 2026'],
        keyTakeaway: 'Kiểm soát ổ nhiễm trùng (Source control) trong 6 giờ đầu quyết định tử vong; không dấu ấn nào đơn độc thay thế lâm sàng; phân ly PCT/CRP gợi ý ổ áp-xe kín; cấy máu đủ thể tích trước kháng sinh.',
        order: 2,
        filePath: 'truyen-nhiem/sot-crnn/fuo-02-tam-soat-o-nhiem-trung-source-control.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-14',
        evidenceLevel: 'EBM 2026 • SSC / IDSA / ASM',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Học Tập (The Bottom Line)', icon: 'fa-bolt' },
          { id: 'sec-source-control', number: 2, title: 'Đại Cương & Giờ Vàng Kiểm Soát Ổ Nhiễm Trùng (Source Control)', icon: 'fa-crosshairs' },
          { id: 'sec-stepwise-model', number: 3, title: 'Mô Hình Tiếp Cận Tầm Soát Theo 3 Tầng Bậc', icon: 'fa-diagram-project' },
          { id: 'sec-level-1-biomarkers', number: 4, title: 'Tầng 1: Khám Hệ Thống, Động Học Biomarkers & Vi Sinh Cơ Bản', icon: 'fa-vial' },
          { id: 'sec-level-2-advanced-imaging', number: 5, title: 'Tầng 2: Thăm Dò Nâng Cao Định Hướng Mô & Vi Sinh Nhanh', icon: 'fa-microscope' },
          { id: 'sec-level-3-deep-exploration', number: 6, title: 'Tầng 3: Thăm Dò Chuyên Sâu Ổ Ẩn Kín & Thủ Thuật Xâm Lấn', icon: 'fa-radiation' },
          { id: 'sec-idsa-asm-guidelines', number: 7, title: 'Bảng Hướng Dẫn Thu Thập Bệnh Phẩm & Tầm Soát Theo IDSA/ASM', icon: 'fa-table-list' },
          { id: 'sec-clinical-cases', number: 8, title: 'Phân Tích Các Ca Lâm Sàng Thực Chiến Tại Giường Bệnh', icon: 'fa-user-doctor' },
          { id: 'sec-clinical-pitfalls', number: 9, title: 'Lưới Cạm Bẫy Lâm Sàng & Cờ Đỏ Tử Vong Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-references', number: 10, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'fuo-03-tiep-can-chan-doan-va-dieu-tri-sot-mo',
        slug: 'fuo-03-tiep-can-chan-doan-va-dieu-tri-sot-mo',
        diseaseId: 'sot-crnn',
        specialtyId: 'truyen-nhiem',
        title: 'Khi Nào Nghĩ Đến Sốt Mò? Tiếp Cận Chẩn Đoán & Điều Trị Bệnh Nhân Nghi Ngờ Sốt Mò (Scrub Typhus)',
        subtitle: 'Ba trụ cột nhận diện, kỹ thuật tìm vết loét Eschar, tiêu chuẩn ICMR/CDC, phác đồ Doxycycline/Azithromycin (INTREST Trial) & ca thực chiến viêm phổi kẽ',
        description: 'Bài giảng lâm sàng toàn diện về Sốt mò (Orientia tsutsugamushi) tại Việt Nam: dịch tễ Tam giác Tsutsugamushi, 3 trụ cột nghi ngờ sớm, giải phẫu vết loét eschar, lưu đồ chẩn đoán & phân tầng ICMR/CDC, phác đồ kháng sinh kinh nghiệm thể nhẹ/nặng/thai kỳ (INTREST NEJM 2023) và ca lâm sàng thực chiến nam 42 tuổi cắt sốt ngoạn mục sau 48 giờ.',
        estimatedMinutes: 25,
        tags: [
          'Sốt mò',
          'Scrub Typhus',
          'Orientia tsutsugamushi',
          'Vết loét Eschar',
          'Sốt cấp không rõ nguyên nhân (AUFI)',
          'Doxycycline',
          'Azithromycin',
          'Thử nghiệm INTREST',
          'PCR dịch nốt loét',
          'ICMR / CDC',
          'EBM 2026'
        ],
        keyTakeaway: 'Nghĩ đến sốt mò trước mọi ca sốt cấp > 5 ngày vùng nông thôn/đồi núi kèm đau đầu dữ dội – tăng men gan – giảm tiểu cầu; bộc lộ toàn thân tìm eschar nhưng không thấy eschar không loại trừ bệnh; khởi trị Doxycycline ngay (Azithromycin cho thai phụ) không chờ PCR/IgM.',
        order: 3,
        filePath: 'truyen-nhiem/sot-crnn/fuo-03-tiep-can-chan-doan-va-dieu-tri-sot-mo.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-20',
        evidenceLevel: 'EBM 2026 • DHR-ICMR • US CDC • INTREST Trial (NEJM)',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Dịch Tễ Học Lâm Sàng Sốt Mò (The Bottom Line)', icon: 'fa-bolt' },
          { id: 'sec-clinical-suspicion', number: 2, title: 'Khi Nào Nghĩ Đến Sốt Mò? Ba Trụ Cột Định Hướng & Cờ Đỏ Biến Chứng', icon: 'fa-magnifying-glass' },
          { id: 'sec-diagnostic-approach', number: 3, title: 'Tiếp Cận Chẩn Đoán & Lưu Đồ Phân Tầng Xử Trí (ICMR / CDC)', icon: 'fa-diagram-project' },
          { id: 'sec-treatment-strategy', number: 4, title: 'Chiến Lược Điều Trị Kháng Sinh Kinh Nghiệm & Hồi Sức Thể Nặng', icon: 'fa-pills' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Khi Tiếp Cận Sốt Mò', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Thực Chiến: Sốt Mò Ngày 8 Biến Chứng Viêm Phổi Kẽ (Nam 42 Tuổi)', icon: 'fa-user-doctor' },
          { id: 'sec-key-takeaways', number: 7, title: 'Bốn Thông Điệp Lâm Sàng Cốt Lõi (Key Takeaways)', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'fuo-04-gia-tri-dong-hoc-marker-viem-nhiem',
        slug: 'fuo-04-gia-tri-dong-hoc-marker-viem-nhiem',
        diseaseId: 'sot-crnn',
        specialtyId: 'truyen-nhiem',
        title: 'Giá Trị & Động Học Của Các Marker Viêm Nhiễm Trong Lâm Sàng (CRP, PCT, NLR, IG%, Presepsin, MDW)',
        subtitle: 'Biểu đồ động học cửa sổ thời gian, hiệu suất chẩn đoán CRP/PCT và phối hợp CRP+PCT (AUC 0.91), quản lý kháng sinh theo SSC 2021, NLR/IG% và ca thực chiến bất tương hợp biomarker',
        description: 'Phân tích chuyên sâu giá trị chẩn đoán, tiên lượng và động học sinh học của 6 marker viêm nhiễm cốt lõi (CRP, PCT, NLR, IG%, Presepsin, MDW), vai trò thuật toán PCT rút ngắn thời gian kháng sinh (16 RCTs, 6.885 BN), khuyến cáo SSC 2021 và ca lâm sàng thực chiến áp xe túi cùng Douglas giải mã hiện tượng bất tương hợp biomarker.',
        estimatedMinutes: 25,
        tags: [
          'Marker viêm nhiễm',
          'Động học Biomarker',
          'CRP',
          'Procalcitonin (PCT)',
          'NLR',
          'IG%',
          'Presepsin (sCD14-ST)',
          'MDW',
          'Quản lý kháng sinh',
          'Sepsis & Septic Shock',
          'SSC 2021',
          'EBM 2026'
        ],
        keyTakeaway: 'Phối hợp đa bảng chỉ điểm (CRP + PCT đạt AUC 0.91; IG% báo động sớm -24h; NLR ≥ 6 tiên lượng tử vong 72h với NPV 97%); dùng động học PCT để ngừng kháng sinh an toàn (không để trì hoãn khởi trị); cảnh giác ổ áp xe khu trú kín khi các marker bất tương hợp.',
        order: 4,
        filePath: 'truyen-nhiem/sot-crnn/fuo-04-gia-tri-dong-hoc-marker-viem-nhiem.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-28',
        evidenceLevel: 'EBM 2026 • SSC 2021 • Meta-Analysis 16 RCTs (n = 6.885)',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Tổng Quan Biomarker Viêm Trong Giờ Vàng', icon: 'fa-bolt' },
          { id: 'sec-kinetics-timeline', number: 2, title: 'Biểu Đồ Động Học Sinh Học & Cửa Sổ Thời Gian (IG%, PCT, CRP)', icon: 'fa-chart-line' },
          { id: 'sec-crp-pct', number: 3, title: 'C-Reactive Protein (CRP), Procalcitonin (PCT) & Phối Hợp CRP + PCT', icon: 'fa-vial-virus' },
          { id: 'sec-cbc-markers', number: 4, title: 'Chỉ Điểm Từ Công Thức Máu: NLR, IG% & Vai Trò Tiên Lượng Sớm', icon: 'fa-microscope' },
          { id: 'sec-comparison-matrix', number: 5, title: 'Bảng So Sánh Tổng Hợp 6 Marker Viêm Nhiễm Cốt Lõi', icon: 'fa-table-list' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Lâm Sàng & Hiện Tượng Bất Tương Hợp Biomarker', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến & Bình Luận Chuyên Gia (Áp Xe Túi Cùng Douglas)', icon: 'fa-user-doctor' },
          { id: 'sec-key-recommendations', number: 8, title: 'Bốn Kết Luận & Khuyến Cáo Thực Hành Lâm Sàng', icon: 'fa-lightbulb' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'nhiem-trung-tieu',
    slug: 'nhiem-trung-tieu',
    specialtyId: 'truyen-nhiem',
    name: 'Nhiễm Trùng Đường Tiết Niệu (UTI)',
    nameEn: 'Adult Urinary Tract Infections',
    icd10: 'N39.0 / N10',
    icon: 'fa-droplet',
    color: '#0d9488',
    badge: 'EBM 2026 • EAU / IDSA / VUNA',
    summary: 'Hướng dẫn các hệ thống phân loại UTI ở người lớn: giải phẫu trên/dưới, ORENUC (EAU 2011), mô hình mới Localised vs Systemic UTI (EAU 2025/2026 & IDSA 2025), phân tầng nguy cơ đa kháng VUNA và xử trí ABU/CAUTI/Urosepsis.',
    keyPearlsPreview: [
      'EAU 2025/2026 bỏ hẳn "đơn thuần / phức tạp", chuyển sang Nhiễm trùng tiểu khu trú (Localised) vs Toàn thân (Systemic) kèm đánh giá Yếu tố nguy cơ độc lập',
      'Giới tính nam không còn bị mặc định là nhiễm trùng phức tạp nếu chỉ viêm bàng quang khu trú không kèm bệnh lý tuyến tiền liệt',
      'Tuyệt đối không tầm soát và không điều trị kháng sinh cho Khuẩn niệu không triệu chứng (ABU), trừ 2 chỉ định: phụ nữ có thai và trước thủ thuật niệu khoa xâm lấn niêm mạc',
      'Urosepsis do sỏi niệu quản kẹt là cấp cứu niệu khoa 3 mũi nhọn: hồi sức tuần hoàn, kháng sinh tĩnh mạch giờ đầu và giải áp khẩn cấp (JJ/PCN)'
    ],
    guidelines: ['EAU Urological Infections 2026', 'IDSA cUTI Guideline 2025', 'Hướng dẫn Điều trị Nhiễm khuẩn Đường tiết niệu (VUNA)'],
    order: 12,
    articles: [
      {
        id: 'nt-tieu-01-he-thong-phan-loai-nhiem-trung-tieu-nguoi-lon',
        slug: 'nt-tieu-01-he-thong-phan-loai-nhiem-trung-tieu-nguoi-lon',
        diseaseId: 'nhiem-trung-tieu',
        specialtyId: 'truyen-nhiem',
        title: 'Nhiễm Trùng Tiểu Ở Người Lớn: Hướng Dẫn Các Hệ Thống Phân Loại (EAU 2025/2026, IDSA 2025 & VUNA)',
        subtitle: 'Từ phân loại giải phẫu & nhị phân truyền thống đến ORENUC, Localised vs Systemic UTI (EAU 2026), phân tầng đa kháng VUNA và xử trí ABU/CAUTI/Urosepsis',
        description: 'Hướng dẫn toàn diện các hệ thống phân loại nhiễm trùng đường tiết niệu ở người lớn: khắc phục bẫy Undertreatment/Overtreatment của phân loại nhị phân, bảng ORENUC, mô hình EAU 2025/2026 & IDSA 2025, phân tầng nguy cơ đa kháng VUNA, các hội chứng đặc biệt (ABU, CAUTI, viêm bàng quang tái phát, urosepsis) và ca lâm sàng sốc nhiễm khuẩn do sỏi niệu quản kẹt.',
        estimatedMinutes: 25,
        tags: [
          'Nhiễm trùng tiểu (UTI)',
          'EAU 2025/2026',
          'Localised vs Systemic UTI',
          'IDSA 2025',
          'ORENUC',
          'Phân tầng đa kháng VUNA',
          'Khuẩn niệu không triệu chứng (ABU)',
          'CAUTI',
          'Urosepsis',
          'EBM 2026'
        ],
        keyTakeaway: 'Chuyển từ "đơn thuần / phức tạp" sang "khu trú / toàn thân" theo EAU 2025/2026; đánh giá độc lập yếu tố nguy cơ & phân tầng đa kháng VUNA; không điều trị ABU ngoài thai kỳ/thủ thuật niệu khoa; giải áp khẩn cấp (JJ/PCN) trong urosepsis do tắc nghẽn.',
        order: 1,
        filePath: 'truyen-nhiem/nhiem-trung-tieu/nt-tieu-01-he-thong-phan-loai-nhiem-trung-tieu-nguoi-lon.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-19',
        evidenceLevel: 'EBM 2026 • EAU 2025/2026 • IDSA 2025 • VUNA',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Tầm Quan Trọng Của Phân Loại UTI', icon: 'fa-bolt' },
          { id: 'sec-anatomical-traditional', number: 2, title: 'Phân Loại Giải Phẫu, Truyền Thống & Bất Cập Nhị Phân', icon: 'fa-layer-group' },
          { id: 'sec-orenuc', number: 3, title: 'Hệ Thống Phân Loại ORENUC (EAU 2011)', icon: 'fa-table-list' },
          { id: 'sec-modern-eau-idsa', number: 4, title: 'Bước Chuyển Dịch Hiện Đại: EAU 2025/2026 & Cập Nhật IDSA 2025', icon: 'fa-diagram-project' },
          { id: 'sec-vuna-mdr', number: 5, title: 'Hoàn Cảnh Mắc Bệnh & Phân Tầng Nguy Cơ Đa Kháng (VUNA)', icon: 'fa-shield-virus' },
          { id: 'sec-special-syndromes', number: 6, title: 'Các Phân Nhóm & Hội Chứng Lâm Sàng Đặc Biệt (ABU, CAUTI, Urosepsis)', icon: 'fa-notes-medical' },
          { id: 'sec-bedside-algorithm', number: 7, title: 'Thuật Toán Tiếp Cận & Xử Trí Phân Tầng Tại Giường Bệnh', icon: 'fa-route' },
          { id: 'sec-clinical-case', number: 8, title: 'Ca Lâm Sàng Thực Chiến: Sốc Nhiễm Khuẩn Do Sỏi Niệu Quản Kẹt', icon: 'fa-user-doctor' },
          { id: 'sec-take-home-references', number: 9, title: 'Tổng Kết Bài Học & Tài Liệu Tham Khảo (Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'hiv',
    slug: 'hiv',
    specialtyId: 'truyen-nhiem',
    name: 'Nhiễm HIV / AIDS & Bệnh HIV Tiến Triển (AHD)',
    nameEn: 'HIV/AIDS & Advanced HIV Disease',
    icd10: 'B20 – B24',
    icon: 'fa-shield-virus',
    color: '#dc2626',
    badge: 'EBM 2026 • Chiến lược III BYT',
    summary: 'Tiếp cận lâm sàng sốt ở người lớn nghi nhiễm HIV (ARS vs AHD/FUO), phổ căn nguyên nhiễm trùng cơ hội phân tầng theo T-CD4 tại Việt Nam, hiện tượng đồng nhiễm, thuật toán Chiến lược III (QĐ 2674/QĐ-BYT) và gói tầm soát AHD.',
    keyPearlsPreview: [
      'Nghi nhiễm HIV cấp (ARS) khi sốt giống cúm sau 2–6 tuần phơi nhiễm — chỉ định HIV Ag/Ab thế hệ 4 hoặc HIV-RNA NAT để tránh âm tính giả giai đoạn cửa sổ',
      'Sốt kéo dài ≥ 38,3°C > 4 tuần ngoại trú / > 3 ngày nội trú (hoặc > 38,5°C trên 14 ngày theo BYT) chưa rõ nguyên nhân bắt buộc tầm soát HIV',
      '93,3% FUO ở BN HIV là nhiễm trùng cơ hội (Lao 46,7%, T. marneffei 29,2%, PCP 20,5%) và 46,2% đồng nhiễm ≥ 2 tác nhân',
      'Khẳng định HIV người lớn bằng Chiến lược III (phản ứng cả SP1 + SP2 + SP3 khác nguyên lý, bỏ Western Blot); tăng gấp đôi liều DTG (50 mg × 2/ngày) khi đồng điều trị Rifampicin'
    ],
    guidelines: ['Quyết định 2674/QĐ-BYT (2018)', 'Quyết định 5456/QĐ-BYT (2019)', 'Quyết định 5968/QĐ-BYT (2021)', 'WHO Consolidated HIV & AHD Toolkit 2021–2025', 'DHHS HIV Guidelines 2024'],
    order: 13,
    articles: [
      {
        id: 'hiv-01-sot-o-nguoi-lon-va-tiep-can-chan-doan-hiv',
        slug: 'hiv-01-sot-o-nguoi-lon-va-tiep-can-chan-doan-hiv',
        diseaseId: 'hiv',
        specialtyId: 'truyen-nhiem',
        title: 'Khi Nào Sốt Ở Người Lớn Nghĩ Tới HIV? — Tiếp Cận Chẩn Đoán HIV',
        subtitle: 'Sinh lý bệnh sốt trong ARS vs AHD, phổ căn nguyên FUO phân tầng theo T-CD4 tại Việt Nam, thuật toán Chiến lược III (QĐ 2674), gói tầm soát AHD và ca thực chiến Lao phổi / CD4 = 18',
        description: 'Hướng dẫn tiếp cận toàn diện bệnh nhân người lớn sốt nghi ngờ nhiễm HIV: nhận diện Hội chứng nhiễm HIV cấp (ARS) tránh bẫy cửa sổ, phổ 9 căn nguyên OIs và tỷ lệ đồng nhiễm 46,2% (BV Nhiệt đới TW), thuật toán khẳng định Chiến lược III & nguyên tắc 5 Cs, 4 dấu hiệu nguy hiểm WHO, 5 bước tầm soát AHD và ca lâm sàng Lao phổi trên nền CD4 = 18 chỉnh liều DTG với Rifampicin.',
        estimatedMinutes: 25,
        tags: [
          'HIV / AIDS',
          'Sốt ở người lớn',
          'Hội chứng nhiễm HIV cấp (ARS)',
          'Bệnh HIV tiến triển (AHD)',
          'Sốt chưa rõ nguyên nhân (FUO)',
          'Nhiễm trùng cơ hội (OIs)',
          'Chiến lược III',
          'QĐ 2674/QĐ-BYT',
          'QĐ 5456/QĐ-BYT',
          'Lao & Talaromyces marneffei',
          'CrAg & LF-LAM',
          'WHO 2025'
        ],
        keyTakeaway: 'Nghi HIV trong 2 kịch bản: sốt giống cúm 2–6 tuần sau phơi nhiễm (ARS — làm Ag/Ab hoặc NAT) và sốt kéo dài/FUO; khẳng định bằng Chiến lược III (3 sinh phẩm); tầm soát đồng nhiễm (46,2%), Lao (Xpert + LF-LAM), CrAg (CD4 < 200) và tăng gấp đôi liều DTG khi dùng Rifampicin.',
        order: 1,
        filePath: 'truyen-nhiem/hiv/hiv-01-sot-o-nguoi-lon-va-tiep-can-chan-doan-hiv.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-27',
        evidenceLevel: 'EBM 2026 • QĐ 2674 & 5456/QĐ-BYT • WHO 2021–2025 • DHHS 2024',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây, Mục Tiêu & Sinh Lý Bệnh Của Sốt Trong Nhiễm HIV', icon: 'fa-bolt' },
          { id: 'sec-when-to-suspect', number: 2, title: 'Khi Nào Sốt Ở Người Lớn Cần Nghĩ Tới Nhiễm HIV? (ARS vs FUO)', icon: 'fa-magnifying-glass' },
          { id: 'sec-fuo-spectrum', number: 3, title: 'Phổ Căn Nguyên Sốt Kéo Dài Theo T-CD4 & Hiện Tượng Đồng Nhiễm', icon: 'fa-table-list' },
          { id: 'sec-strategy-iii', number: 4, title: 'Quy Trình Chẩn Đoán Nhiễm HIV Ở Người Lớn (Chiến Lược III & 5 Cs)', icon: 'fa-diagram-project' },
          { id: 'sec-ahd-workup', number: 5, title: 'Tiếp Cận Tầm Soát Căn Nguyên Sốt Ở Bệnh Nhân HIV Tiến Triển (AHD)', icon: 'fa-route' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Lâm Sàng Sống Còn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Minh Họa: Lao Phổi Trên Nền AHD (CD4 = 18 Tế Bào/mm³)', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      },
      {
        id: 'hiv-02-tam-soat-va-chan-doan-nhiem-trung-co-hoi-o-ahd',
        slug: 'hiv-02-tam-soat-va-chan-doan-nhiem-trung-co-hoi-o-ahd',
        diseaseId: 'hiv',
        specialtyId: 'truyen-nhiem',
        title: 'Tầm Soát và Chẩn Đoán Các Nhiễm Trùng Cơ Hội Ở Bệnh Nhân HIV/AIDS Tiến Triển (AHD)',
        subtitle: 'Tiêu chuẩn AHD (WHO 2025 & BYT), 4 dấu hiệu nguy hiểm, phổ 9 căn nguyên OIs theo T-CD4 tại Việt Nam, chiến lược Xpert + LF-LAM đồng thời, CrAg, T. marneffei & ca đồng nhiễm CD4 = 12',
        description: 'Hướng dẫn thực chiến tầm soát và chẩn đoán hệ thống các nhiễm trùng cơ hội ở bệnh nhân Bệnh HIV tiến triển (AHD): lưu đồ phân loại AHD, 4 dấu hiệu nguy hiểm và Gói Chăm sóc Thiết yếu WHO, dữ liệu dịch tễ 195 ca FUO tại BV Nhiệt đới TW và tỷ lệ đồng nhiễm 46,2%, thuật toán Xpert MTB/RIF Ultra + LF-LAM đồng thời, tầm soát CrAg máu/DNT, nấm Talaromyces marneffei, PCP, CMV, Toxoplasma, MAC và ca lâm sàng đồng nhiễm Lao phổi + T. marneffei (CD4 = 12).',
        estimatedMinutes: 25,
        tags: [
          'HIV / AIDS',
          'Bệnh HIV tiến triển (AHD)',
          'Nhiễm trùng cơ hội (OIs)',
          'Sốt chưa rõ nguyên nhân (FUO)',
          'Xpert MTB/RIF Ultra & LF-LAM',
          'CrAg & Cryptococcus',
          'Talaromyces marneffei',
          'Viêm phổi PCP',
          'CMV, Toxoplasma & MAC',
          'Đồng nhiễm AHD',
          'QĐ 5456 & 5968/QĐ-BYT',
          'WHO AHD Toolkit 2025'
        ],
        keyTakeaway: 'Xác định AHD (CD4 ≤ 200 hoặc GĐ 3–4 WHO; mọi trẻ < 5 tuổi chưa ổn định ARV), triển khai ngay Xpert + LF-LAM đồng thời tìm Lao, CrAg máu trước ARV, truy tìm đồng nhiễm (46,2%) khi sốt không lui và tăng gấp đôi liều DTG khi dùng Rifampicin.',
        order: 2,
        filePath: 'truyen-nhiem/hiv/hiv-02-tam-soat-va-chan-doan-nhiem-trung-co-hoi-o-ahd.mdx',
        isFeatured: true,
        lastUpdated: '2026-11-27',
        evidenceLevel: 'EBM 2026 • WHO 2021–2025 • QĐ 5456 & 5968/QĐ-BYT • DHHS 2024',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Mục Tiêu Bài Học', icon: 'fa-bolt' },
          { id: 'sec-ahd-definition', number: 2, title: 'Bệnh HIV Tiến Triển (AHD): Tiêu Chuẩn, Dấu Hiệu Nguy Hiểm & Gói Chăm Sóc', icon: 'fa-shield-virus' },
          { id: 'sec-epidemiology', number: 3, title: 'Phổ Dịch Tễ Học Nhiễm Trùng Cơ Hội & Hiện Tượng Đồng Nhiễm Tại Việt Nam', icon: 'fa-table-list' },
          { id: 'sec-oi-screening', number: 4, title: 'Quy Trình Tầm Soát & Chẩn Đoán Các Nhiễm Trùng Cơ Hội Chính', icon: 'fa-microscope' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng & Xét Nghiệm Sống Còn Ở AHD', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Minh Họa: Đồng Nhiễm Lao Phổi & Nấm T. marneffei (CD4 = 12)', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Chuẩn AMA Format)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'thuy-dau',
    slug: 'thuy-dau',
    specialtyId: 'truyen-nhiem',
    name: 'Thủy Đậu (Varicella / VZV)',
    nameEn: 'Varicella (Chickenpox)',
    icd10: 'B01',
    icon: 'fa-virus',
    color: '#db2777',
    badge: 'EBM 2026 • Lây nhiễm rất cao',
    summary: 'Đúc kết lâm sàng về diễn tiến tự nhiên 4 giai đoạn của Thủy đậu (VZV), cơ chế 2 pha nhiễm virus máu, chu trình tiến hóa 4 bước của sang thương "giọt sương trên cánh hoa hồng", dấu hiệu đa lứa tuổi, cửa sổ lây nhiễm −48 giờ và tiêu chuẩn cách ly.',
    keyPearlsPreview: [
      'Khả năng lây truyền lên tới 90% ở người chưa miễn dịch; bắt đầu lây từ 1–2 ngày (48 giờ) TRƯỚC khi phát ban cho đến khi 100% sang thương đóng vảy khô hoàn toàn',
      'Thời gian ủ bệnh 10–21 ngày (phổ biến 14–16 ngày theo WHO / 14–17 ngày theo QĐ 5643/QĐ-BYT), hoàn toàn im lặng lâm sàng',
      'Dấu hiệu đặc hiệu (Pathognomonic): Ban phân bố hướng tâm (dày ở thân mình, gốc chi) và "đa lứa tuổi sang thương" trên cùng một vùng da — phân biệt với Đậu mùa',
      'Thủy đậu điển hình hiếm để lại sẹo vĩnh viễn trừ khi có bội nhiễm vi khuẩn thứ phát (S. aureus hoặc S. pyogenes)'
    ],
    guidelines: ['Quyết định 5643/QĐ-BYT (2015)', 'WHO SAGE Varicella Position Paper', 'RCH Melbourne Chickenpox CPG 2024'],
    order: 14,
    articles: [
      {
        id: 'thuydau-01-dien-tien-dien-hinh-thuy-dau',
        slug: 'thuydau-01-dien-tien-dien-hinh-thuy-dau',
        diseaseId: 'thuy-dau',
        specialtyId: 'truyen-nhiem',
        title: 'Diễn Tiến Điển Hình Của Một Ca Lâm Sàng Thủy Đậu (Varicella)',
        subtitle: 'Cơ chế bệnh sinh & dịch tễ VZV, 4 giai đoạn lâm sàng, 4 bước tiến hóa sang thương, lưu đồ SVG trực quan, đối chiếu Đậu mùa và cạm bẫy cách ly',
        description: 'Phân tích hệ thống diễn tiến điển hình của bệnh Thủy đậu (Varicella-Zoster Virus): đường lây và cửa sổ lây nhiễm từ −48h trước phát ban đến khi đóng vảy khô hoàn toàn, 4 giai đoạn lâm sàng (ủ bệnh 10–21 ngày, tiền triệu 24–48h, toàn phát hướng tâm đa lứa tuổi, hồi phục 1–2 tuần), lưu đồ tiến hóa sang thương, bảng phân biệt Đậu mùa và ca lâm sàng thực chiến.',
        estimatedMinutes: 15,
        tags: [
          'Thủy đậu (Varicella)',
          'Varicella-Zoster Virus (VZV)',
          'Herpesviridae',
          'Diễn tiến lâm sàng',
          'Đa lứa tuổi sang thương',
          'Giọt sương trên cánh hoa hồng',
          'Thời kỳ lây nhiễm',
          'QĐ 5643/QĐ-BYT',
          'WHO SAGE',
          'RCH Melbourne 2024'
        ],
        keyTakeaway: 'VZV lây tới 90% ngay từ 48 giờ trước phát ban cho đến khi 100% nốt phỏng đóng vảy khô hoàn toàn; nhận diện đặc hiệu nhờ hình ảnh "giọt sương trên cánh hoa hồng" phân bố hướng tâm và "đa lứa tuổi sang thương" trên cùng một vùng da.',
        order: 1,
        filePath: 'truyen-nhiem/thuy-dau/thuydau-01-dien-tien-dien-hinh-thuy-dau.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-19',
        evidenceLevel: 'EBM 2026 • QĐ 5643/QĐ-BYT • WHO SAGE • RCH Melbourne 2024',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây, Cơ Chế Bệnh Sinh & Đặc Điểm Dịch Tễ Nền Tảng', icon: 'fa-bolt' },
          { id: 'sec-clinical-stages', number: 2, title: 'Phân Tích Chi Tiết 4 Giai Đoạn Lâm Sàng Của Bệnh Thủy Đậu', icon: 'fa-timeline' },
          { id: 'sec-lesion-flowchart', number: 3, title: 'Lưu Đồ Diễn Tiến Sang Thương Điển Hình Của Thủy Đậu', icon: 'fa-diagram-project' },
          { id: 'sec-differential-matrix', number: 4, title: 'Bảng Tổng Hợp Mốc Thời Gian & Phân Biệt Thủy Đậu vs Đậu Mùa', icon: 'fa-table-list' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng & Kiểm Soát Nhiễm Khuẩn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Thực Chiến Minh Họa Diễn Tiến Điển Hình', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  },
  {
    id: 'nhiem-trung-da-mo-mem',
    slug: 'nhiem-trung-da-mo-mem',
    specialtyId: 'truyen-nhiem',
    name: 'Nhiễm Trùng Da & Mô Mềm (SSTIs)',
    nameEn: 'Skin and Soft-Tissue Infections (SSTIs & NSTIs)',
    icd10: 'L03 / M72.6',
    icon: 'fa-bandage',
    color: '#e11d48',
    badge: 'EBM 2026 • IDSA & WSES',
    summary: 'Đúc kết phân tầng kháng sinh kinh nghiệm 3 tầng trong nhiễm trùng da và mô mềm (SSTIs) theo 2 trục IDSA (không tụ mủ vs. có tụ mủ) & Eron (Class 1–4), chỉ định rạch dẫn lưu I&D, cửa sổ vàng cắt lọc ≤ 6 giờ trong NSTIs và phác đồ phối hợp ức chế độc tố.',
    keyPearlsPreview: [
      'Phân tầng bắt buộc theo 2 trục: IDSA (Non-purulent: Liên cầu/MSSA vs. Purulent: S. aureus/CA-MRSA) kết hợp Eron Class 1–4',
      'Áp xe da: Rạch dẫn lưu (I&D) là điều trị nền tảng; chỉ thêm kháng sinh uống phủ CA-MRSA khi đường kính > 5 cm, viêm mô tế bào rộng hoặc ĐTĐ/SGMD',
      'Viêm mạc hoại tử (NSTIs): Phẫu thuật cắt lọc kiểm soát nguồn nhiễm trong vòng ≤ 6 giờ vàng là yếu tố sống còn',
      'Phác đồ Tầng 3 NSTIs bắt buộc phối hợp 3 trụ cột: Phủ MRSA (Vancomycin/Linezolid) + Phủ Gram âm/Kỵ khí (Pip-Tazo/Meropenem) + Ức chế độc tố (Clindamycin/Linezolid)'
    ],
    guidelines: ['IDSA SSTI Guidelines (2014)', 'WSES/GAIS/WSIS/SIS-E/AAST Clinical Pathways (2022)', 'Surgical Infection Society (SIS 2020)'],
    order: 15,
    articles: [
      {
        id: 'ssti-01-phan-tang-khang-sinh-kinh-nghiem-sstis',
        slug: 'ssti-01-phan-tang-khang-sinh-kinh-nghiem-sstis',
        diseaseId: 'nhiem-trung-da-mo-mem',
        specialtyId: 'truyen-nhiem',
        title: 'Phân Tầng Kháng Sinh Kinh Nghiệm Trong Nhiễm Trùng Da & Mô Mềm (SSTIs)',
        subtitle: 'Cơ sở vi sinh IDSA & Eron (Class 1–4), lưu đồ quyết định 3 tầng kháng sinh, bảng liều dùng chi tiết, cạm bẫy lâm sàng và ca thực chiến Viêm mạc hoại tử',
        description: 'Hướng dẫn thực chiến phân tầng kháng sinh kinh nghiệm 3 tầng cho nhiễm trùng da và mô mềm từ nhẹ ngoại trú đến nhiễm trùng hoại tử đe dọa tính mạng (NSTIs): phân loại IDSA & Eron, sơ đồ quyết định SVG trực quan, phác đồ liều chuẩn, tiêu chuẩn IV-to-PO switch, cạm bẫy sống còn và ca lâm sàng viêm mạc hoại tử đa vi khuẩn Týp I.',
        estimatedMinutes: 18,
        tags: [
          'SSTIs',
          'Nhiễm trùng da và mô mềm',
          'NSTIs',
          'Viêm mạc hoại tử',
          'CA-MRSA',
          'IDSA',
          'Phân loại Eron',
          'LRINEC',
          'Kháng sinh kinh nghiệm',
          'Anti-toxin',
          'Source control',
          'EBM 2026'
        ],
        keyTakeaway: 'Phân tầng theo IDSA (có/không tụ mủ) & Eron (Class 1–4); kháng sinh không thay thế được phẫu thuật (I&D trong áp xe da, cắt lọc ≤ 6 giờ trong NSTIs); phác đồ Tầng 3 bắt buộc có tác nhân ức chế độc tố (Clindamycin hoặc Linezolid).',
        order: 1,
        filePath: 'truyen-nhiem/nhiem-trung-da-mo-mem/ssti-01-phan-tang-khang-sinh-kinh-nghiem-sstis.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-21',
        evidenceLevel: 'EBM 2026 • IDSA SSTI Guidelines • WSES 2022 • SIS 2020',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Thông Điệp Lâm Sàng Cốt Lõi (The Bottom Line)', icon: 'fa-bolt' },
          { id: 'sec-rationale-stratification', number: 2, title: 'Cơ Sở Lý Luận & Phân Tầng Nguy Cơ Vi Sinh (IDSA & Eron)', icon: 'fa-layer-group' },
          { id: 'sec-empiric-flowchart', number: 3, title: 'Sơ Đồ Phân Tầng Các Tầng Kháng Sinh Kinh Nghiệm Trong SSTIs', icon: 'fa-diagram-project' },
          { id: 'sec-tier-regimens', number: 4, title: 'Phân Tích Chi Tiết 3 Tầng Kháng Sinh Kinh Nghiệm & Phác Đồ Liều Dùng', icon: 'fa-pills' },
          { id: 'sec-pitfalls', number: 5, title: 'Lưới Cạm Bẫy Lâm Sàng & Cờ Đỏ Tử Vong Trong Xử Trí SSTIs', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 6, title: 'Ca Lâm Sàng Minh Họa: Viêm Mạc Hoại Tử & Sốc Nhiễm Khuẩn (LRINEC Nguy Cơ Rất Cao)', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 7, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  }
];

// Danh sách các bệnh lý thuộc chuyên khoa Tim Mạch Học
export const CARDIOLOGY_DISEASES: HandbookDisease[] = [
  {
    id: 'hc-vanh-man',
    slug: 'hc-vanh-man',
    specialtyId: 'tim-mach',
    name: 'Hội Chứng Vành Mạn (CCS)',
    nameEn: 'Chronic Coronary Syndromes',
    icd10: 'I25',
    icon: 'fa-heart-pulse',
    color: '#ef4444',
    badge: 'EBM 2026 • ESC 2024 & BYT 2023',
    summary: 'Đúc kết chiến lược điều trị nội khoa tối ưu (GDMT) trong Hội chứng vành mạn: 2 trụ cột giảm triệu chứng (BB/CCB, Nitrat, Ranolazine, Ivabradine) và dự phòng biến cố tim mạch (SAPT/DAPT/HBR, Rung nhĩ + PCI, Statin – Ezetimibe – PCSK9i, RAAS, MRA/ARNI & SGLT2i/GLP-1 RA).',
    keyPearlsPreview: [
      'Đánh giá lại đáp ứng lâm sàng sau 2–4 tuần; 100% BN CCS có chỉ định Statin cường độ cao đạt đích LDL-C < 1,4 mmol/L VÀ giảm ≥ 50% so với nền',
      'Chống chỉ định tuyệt đối phối hợp Nitrat với PDE-5i (Sildenafil); chống chỉ định non-DHP CCB (Verapamil/Diltiazem) ở HFrEF',
      'ESC 2024: Không khuyến cáo Ivabradine phối hợp ở BN CCS có LVEF > 40% không suy tim (Class III, Level B)',
      'AF sau PCI: Ngừng Aspirin sớm (≤ 1 tuần), duy trì DOAC + Clopidogrel 6–12 tháng rồi DOAC đơn trị; cấm Triple Therapy kéo dài hoặc Ticagrelor/Prasugrel trong phác đồ 3 thuốc'
    ],
    guidelines: ['2024 ESC Guidelines for CCS', 'Quyết định 2248/QĐ-BYT (2023)', '2023 AHA/ACC Chronic Coronary Disease Guideline'],
    order: 1,
    articles: [
      {
        id: 'hcvm-01-quan-ly-va-dieu-tri-thuoc-hoi-chung-vanh-man',
        slug: 'hcvm-01-quan-ly-va-dieu-tri-thuoc-hoi-chung-vanh-man',
        diseaseId: 'hc-vanh-man',
        specialtyId: 'tim-mach',
        title: 'Quản Lý & Điều Trị Thuốc Trong Hội Chứng Vành Mạn (CCS)',
        subtitle: 'Điều trị nội khoa tối ưu (GDMT): Thuốc chống đau thắt ngực, liệu pháp chống huyết khối (SAPT/DAPT/AF + PCI), bậc thang hạ LDL-C, RAAS & SGLT2i/GLP-1 RA',
        description: 'Phân tích chuyên sâu 2 trụ cột điều trị nội khoa tối ưu (GDMT) trong Hội chứng vành mạn theo ESC 2024, QĐ 2248/QĐ-BYT và AHA/ACC 2023: phân tầng BB/CCB/Nitrat/Ranolazine/Ivabradine, phác đồ SAPT/DAPT/HBR/COMPASS và Rung nhĩ sau PCI, chiến lược hạ lipid máu đạt đích < 1,4 mmol/L, ACE-I/ARB/MRA/ARNI/SGLT2i và lưới cạm bẫy lâm sàng.',
        estimatedMinutes: 25,
        tags: [
          'Hội chứng vành mạn (CCS)',
          'GDMT',
          'ESC 2024',
          'AHA/ACC 2023',
          'QĐ 2248/QĐ-BYT',
          'Thuốc chống đau thắt ngực',
          'Kháng tiểu cầu (SAPT/DAPT)',
          'Rung nhĩ & PCI',
          'Statin & LDL-C < 1,4 mmol/L',
          'RAAS & SGLT2i'
        ],
        keyTakeaway: 'Điều trị nội khoa tối ưu (GDMT) trong CCS kết hợp chặt chẽ 2 trụ cột giảm triệu chứng và dự phòng biến cố (SAPT/DAPT/DOAC, Statin cường độ cao đạt LDL-C < 1,4 mmol/L, RAAS, SGLT2i), đánh giá lại sau 2–4 tuần và tránh tuyệt đối các cạm bẫy sống còn (Nitrat + PDE-5i, non-DHP CCB trong HFrEF, Triple Therapy kéo dài).',
        order: 1,
        filePath: 'tim-mach/hc-vanh-man/hcvm-01-quan-ly-va-dieu-tri-thuoc-hoi-chung-vanh-man.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-20',
        evidenceLevel: 'EBM 2026 • ESC 2024 • QĐ 2248/QĐ-BYT • AHA/ACC 2023',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Kiến Trúc Điều Trị Nội Khoa Tối Ưu (GDMT)', icon: 'fa-bolt' },
          { id: 'sec-antianginal', number: 2, title: 'Thuốc Giảm Triệu Chứng & Thiếu Máu Cục Bộ (Anti-Ischaemic Drugs)', icon: 'fa-heart-pulse' },
          { id: 'sec-antithrombotic', number: 3, title: 'Liệu Pháp Chống Huyết Khối (SAPT, DAPT, Rung Nhĩ & Dự Phòng XHTH)', icon: 'fa-droplet' },
          { id: 'sec-lipid-raas', number: 4, title: 'Hạ Lipid Máu, Ức Chế Hệ RAAS & Thuốc Chuyển Hóa Bảo Vệ Tim Mạch', icon: 'fa-pills' },
          { id: 'sec-summary-table', number: 5, title: 'Bảng Tổng Kết Mục Tiêu & Khuyến Cáo Thuốc Trong CCS', icon: 'fa-table-list' },
          { id: 'sec-pitfalls', number: 6, title: 'Lưới Cạm Bẫy Lâm Sàng & Chống Chỉ Định Sống Còn Cần Tránh', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Cá Thể Hóa GDMT Trên BN CCS Kèm Rung Nhĩ & HFrEF', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  }
];

const PULMONOLOGY_DISEASES: HandbookDisease[] = [
  {
    id: 'copd',
    slug: 'copd',
    specialtyId: 'ho-hap',
    name: 'Bệnh Phổi Tắc Nghẽn Mạn Tính (COPD)',
    nameEn: 'Chronic Obstructive Pulmonary Disease',
    icd10: 'J44.1 / J44.9',
    icon: 'fa-lungs',
    color: '#06b6d4',
    badge: 'GOLD 2026 • QĐ 8834/QĐ-BYT',
    summary: 'Phân tầng mức độ nặng đợt cấp COPD theo Khung phân loại Rome, tiêu chuẩn Anthonisen, phác đồ 5 trụ cột (Oxy SpO2 88-92%, SABA+SAMA khí nén, Corticoid đúng 5 ngày, Kháng sinh theo nguy cơ Pseudomonas, NPPV/HFNC/IMV).',
    keyPearlsPreview: [
      'Oxy liệu pháp kiểm soát chặt SpO2 88–92% (PaO2 60–70 mmHg), kiểm tra lại ABG sau 30–60 phút',
      'Phun khí dung SABA + SAMA bằng máy nén khí (air-driven), tránh dùng oxy đẩy và tránh Methylxanthines IV',
      'Glucocorticoid toàn thân 40 mg/ngày dùng đúng 5 ngày; khởi động ngay NPPV/NIV khi pH ≤ 7,35 và PaCO2 ≥ 45 mmHg'
    ],
    guidelines: ['GOLD 2026 Report', 'Quyết định 8834/QĐ-BYT (2026)', 'JRS COPD Guidelines 2026', 'Rome Proposal'],
    order: 1,
    articles: [
      {
        id: 'copd-01-xu-tri-ban-dau-dot-cap-copd',
        slug: 'copd-01-xu-tri-ban-dau-dot-cap-copd',
        diseaseId: 'copd',
        specialtyId: 'ho-hap',
        title: 'Phân Tầng Mức Độ Nặng & Xử Trí Ban Đầu Đợt Cấp COPD',
        subtitle: 'Khung phân loại Rome, tiêu chuẩn Anthonisen, lưu đồ SVG 5 trụ cột, phân tầng Pseudomonas, NPPV/HFNC/IMV và ca bệnh toan hô hấp cấp',
        description: 'Hướng dẫn thực chiến phân tầng mức độ nặng theo Rome Proposal và xử trí ban đầu đợt cấp COPD chuẩn GOLD 2026 & QĐ 8834/QĐ-BYT: oxy kiểm soát SpO2 88–92%, SABA+SAMA khí nén, Corticoid đúng 5 ngày, kháng sinh theo Anthonisen/Pseudomonas, hỗ trợ hô hấp NPPV/HFNC/IMV và ca lâm sàng thực chiến.',
        estimatedMinutes: 20,
        tags: ['Đợt cấp COPD', 'Rome Proposal', 'Tiêu chuẩn Anthonisen', 'Oxy kiểm soát SpO2 88-92%', 'SABA + SAMA', 'Corticoid 5 ngày', 'NPPV / NIV', 'HFNC', 'GOLD 2026', 'QĐ 8834/QĐ-BYT'],
        keyTakeaway: 'Phân tầng ngay bằng Khung Rome & ABG; giữ đích SpO2 88–92%, khí dung SABA+SAMA bằng máy nén khí, Glucocorticoid 40 mg/ngày đúng 5 ngày, kháng sinh 5–7 ngày theo Anthonisen/Pseudomonas và khởi động NPPV sớm khi pH ≤ 7,35.',
        order: 1,
        filePath: 'ho-hap/copd/copd-01-xu-tri-ban-dau-dot-cap-copd.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-21',
        evidenceLevel: 'EBM 2026 • GOLD 2026 • QĐ 8834/QĐ-BYT • JRS 2026 • Rome Proposal',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Định Nghĩa Đợt Cấp COPD', icon: 'fa-bolt' },
          { id: 'sec-severity-classification', number: 2, title: 'Phân Tầng Rome Proposal & Tiêu Chuẩn Anthonisen', icon: 'fa-layer-group' },
          { id: 'sec-algorithm-svg', number: 3, title: 'Lưu Đồ Tổng Hợp Xử Trí Ban Đầu Đợt Cấp COPD', icon: 'fa-diagram-project' },
          { id: 'sec-core-therapies', number: 4, title: 'Chi Tiết 5 Trụ Cột Điều Trị Ban Đầu Chuẩn Hóa', icon: 'fa-pills' },
          { id: 'sec-respiratory-support', number: 5, title: 'Hỗ Trợ Hô Hấp Nâng Cao (NPPV, HFNC & IMV)', icon: 'fa-lungs' },
          { id: 'sec-pitfalls', number: 6, title: 'Cạm Bẫy Lâm Sàng Cần Tránh Trong Cấp Cứu COPD', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 7, title: 'Ca Lâm Sàng Thực Chiến: Đợt Cấp COPD Nặng Toan Hô Hấp', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 8, title: 'Tài Liệu Tham Khảo (Định Dạng AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  }
];

const NEUROLOGY_DISEASES: HandbookDisease[] = [
  {
    id: 'dot-quy',
    slug: 'dot-quy',
    specialtyId: 'than-kinh',
    name: 'Đột Quỵ Não Cấp (Acute Stroke)',
    nameEn: 'Acute Cerebrovascular Accident / Stroke',
    icd10: 'I63 / I61 / I64',
    icon: 'fa-brain',
    color: '#6366f1',
    badge: 'AHA/ASA 2026 • Bộ Y tế 2024',
    summary: 'Quy trình phản ứng nhanh Code Stroke cho đột quỵ nội viện (In-Hospital Stroke): bấm đường huyết tại giường loại trừ giả đột quỵ, hồi sức ABC & kiểm soát huyết áp phân tầng, chụp đồng thời NCCT + CTA ≤ 20–25 phút (không chờ Creatinine) và tái tưới máu IVT (Tenecteplase/Alteplase) – EVT.',
    keyPearlsPreview: [
      'Đường huyết mao mạch tại giường (< 50 mg/dL) là xét nghiệm bắt buộc duy nhất trước tái tưới máu nhằm loại trừ Stroke Mimics',
      'Mục tiêu Door-to-Imaging ≤ 20–25 phút: chụp đồng thời NCCT (loại trừ ICH, ASPECTS) + CTA (tìm LVO) mà không trì hoãn chờ Creatinine máu',
      'Huyết áp trước IVT phải < 185/110 mmHg (duy trì < 180/105 mmHg trong 24h); nếu không tái tưới máu không hạ HA trừ khi ≥ 220/120 mmHg',
      'Tenecteplase 0,25 mg/kg tiêm 1 liều ưu việt ở bệnh nhân LVO; EVT áp dụng ≤ 6h (ASPECTS ≥ 6) và mở rộng 6–24h (Perfusion / tắc ĐM nền)'
    ],
    guidelines: ['AHA/ASA Acute Ischemic Stroke Guideline 2026', 'Hướng dẫn Chẩn đoán & Điều trị Đột quỵ Não - Bộ Y tế (2024)', 'ESO Expedited Recommendation on Tenecteplase (2023)'],
    order: 1,
    articles: [
      {
        id: 'dot-quy-01-xu-tri-ban-dau-dot-quy-noi-vien',
        slug: 'dot-quy-01-xu-tri-ban-dau-dot-quy-noi-vien',
        diseaseId: 'dot-quy',
        specialtyId: 'than-kinh',
        title: 'Xử Trí Ban Đầu Đột Quỵ Trong Nội Viện (In-Hospital Stroke - IHS)',
        subtitle: 'Quy trình Code Stroke đa chuyên khoa, đường huyết tại giường, hồi sức ABC & huyết áp phân tầng, NCCT/ASPECTS + CTA, IVT (Tenecteplase/Alteplase) & EVT',
        description: 'Hướng dẫn thực chiến xử trí ban đầu đột quỵ nội viện chuẩn AHA/ASA 2026 & Bộ Y tế 2024: chuyển dịch tư duy Time is Brain sang Tissue is Brain, kích hoạt Code Stroke, kiểm soát SpO2 > 94% & huyết áp phân tầng, chụp NCCT + CTA ≤ 20–25 phút không chờ Creatinine, chỉ định IVT/EVT theo cửa sổ chuẩn và mở rộng cùng ca lâm sàng tắc M1 sau PCI.',
        estimatedMinutes: 18,
        tags: [
          'Đột quỵ nội viện (IHS)',
          'Code Stroke',
          'NIHSS',
          'ASPECTS',
          'NCCT & CTA',
          'Tiêu sợi huyết (IVT)',
          'Alteplase & Tenecteplase',
          'Lấy huyết khối cơ học (EVT)',
          'AHA/ASA 2026',
          'Bộ Y tế 2024'
        ],
        keyTakeaway: 'Bấm đường huyết tại giường loại trừ hạ đường huyết (< 50 mg/dL), kích hoạt Code Stroke tức thì, chụp đồng thời NCCT + CTA trong ≤ 20–25 phút không chờ Creatinine, kiểm soát HA < 185/110 mmHg trước IVT (ưu tiên Tenecteplase 0,25 mg/kg khi có LVO) và chuyển thẳng phòng DSA lấy huyết khối cơ học (EVT).',
        order: 1,
        filePath: 'than-kinh/dot-quy/dot-quy-01-xu-tri-ban-dau-dot-quy-noi-vien.mdx',
        isFeatured: true,
        lastUpdated: '2026-12-21',
        evidenceLevel: 'EBM 2026 • AHA/ASA 2026 • ESO Tenecteplase • Bộ Y tế 2024',
        sections: [
          { id: 'sec-takeaway', number: 1, title: 'Đúc Kết 30 Giây & Đặc Thù Đột Quỵ Nội Viện (IHS)', icon: 'fa-bolt' },
          { id: 'sec-code-stroke', number: 2, title: 'Nhận Diện Sớm, Đường Huyết Tại Giường & Kích Hoạt Code Stroke', icon: 'fa-bell' },
          { id: 'sec-stabilization', number: 3, title: 'Hồi Sức ABC, Thang Điểm NIHSS & Kiểm Soát Huyết Áp', icon: 'fa-heart-pulse' },
          { id: 'sec-neuroimaging', number: 4, title: 'Chẩn Đoán Hình Ảnh Khẩn Cấp (NCCT, ASPECTS & CTA)', icon: 'fa-brain' },
          { id: 'sec-reperfusion', number: 5, title: 'Điều Trị Tái Tưới Máu (IVT & EVT)', icon: 'fa-syringe' },
          { id: 'sec-algorithm-svg', number: 6, title: 'Lưu Đồ Xử Trí Ban Đầu Đột Quỵ Nội Viện (IHS)', icon: 'fa-diagram-project' },
          { id: 'sec-pitfalls', number: 7, title: 'Cạm Bẫy Lâm Sàng Sống Còn Trong Đột Quỵ Nội Viện', icon: 'fa-triangle-exclamation' },
          { id: 'sec-case-study', number: 8, title: 'Ca Lâm Sàng Thực Chiến: Đột Quỵ Nội Viện Sau PCI (Tắc M1 Trái)', icon: 'fa-user-doctor' },
          { id: 'sec-references', number: 9, title: 'Tài Liệu Tham Khảo (Theo Chuẩn AMA)', icon: 'fa-book-bookmark' }
        ]
      }
    ]
  }
];

// Gán danh sách bệnh lý vào từng chuyên khoa
HANDBOOK_SPECIALTIES[0].diseases = INFECTIOUS_DISEASES;
HANDBOOK_SPECIALTIES[1].diseases = CARDIOLOGY_DISEASES;
HANDBOOK_SPECIALTIES[3].diseases = PULMONOLOGY_DISEASES;
HANDBOOK_SPECIALTIES[7].diseases = NEUROLOGY_DISEASES;

/**
 * Helper tra cứu nhanh
 */
export function getHandbookSpecialtyById(id: SpecialtyId): HandbookSpecialty | undefined {
  return HANDBOOK_SPECIALTIES.find(s => s.id === id);
}

export function getHandbookDisease(specialtyId: SpecialtyId, diseaseSlug: string): HandbookDisease | undefined {
  const specialty = getHandbookSpecialtyById(specialtyId);
  return specialty?.diseases.find(d => d.slug === diseaseSlug);
}

export function getHandbookArticle(specialtyId: SpecialtyId, diseaseSlug: string, articleSlug: string): HandbookArticle | undefined {
  const disease = getHandbookDisease(specialtyId, diseaseSlug);
  return disease?.articles.find(a => a.slug === articleSlug);
}

export function getAllHandbookArticles(): HandbookArticle[] {
  const articles: HandbookArticle[] = [];
  for (const spec of HANDBOOK_SPECIALTIES) {
    for (const dis of spec.diseases) {
      articles.push(...dis.articles);
    }
  }
  return articles;
}

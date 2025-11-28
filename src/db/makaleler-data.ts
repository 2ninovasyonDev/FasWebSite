export interface Article {
  id: string;
  title: string;
  shortDescription: string;
  pdfPath: string;
  category: string;
}

export const articles: Article[] = [
  {
    id: 'tfrs',
    title: 'MUHASEBE DENETİMİNDE DİJİTAL DÖNÜŞÜM: DENETİM YAZILIMLARI',
    shortDescription: 'Muhasebe denetiminde dijital dönüşüm ve denetim yazılımları hakkında akademik makale.',
    pdfPath: '/pdf/MUHASEBE_DENETIMINDE_DIJITAL_DONUSUM_DENETIM_YAZIL.pdf',
    category: 'Dijital Dönüşüm'
  },
  {
    id: 'ai-audit',
    title: "ARTIFICIAL INTELLIGENCE-BASED AUDIT SOFTWARE: TODAY'S REALITIES AND FUTURE VISION",
    shortDescription: 'Yapay zeka tabanlı denetim yazılımları: Bugünün gerçekleri ve gelecek vizyonu.',
    pdfPath: '/pdf/SalahattinAltunda-Denetiim.pdf',
    category: 'AI Audit Software'
  },
  {
    id: 'cloud-computing',
    title: 'Bulut Bilişim ve Stok Hesaplarının Denetimi: BDS 805 Kapsamında Örnek Bir Uygulama',
    shortDescription: 'Bulut bilişim ortamında stok hesaplarının denetimi üzerine örnek uygulama çalışması.',
    pdfPath: '/pdf/Bulut.pdf',
    category: 'Bulut Bilişim'
  },
  {
    id: 'fas-sunu',
    title: 'FAS Sunu',
    shortDescription: 'FAS Sunumu ve ilgili detaylar.',
    pdfPath: '/pdf/fas_sunu.pdf',
    category: 'FAS Sunum'
  }
];


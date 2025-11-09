export interface ChannelAnalysis {
  kanalAdi: string;
  genelBakis: string;
  hedefKitle: string;
  istatistikler: {
    aboneSayisi: string;
    toplamIzlenme: string;
    videoSayisi: string;
    kurulusTarihi: string;
    populerVideolar: {
      baslik: string;
      izlenme: string;
    }[];
  };
  icerikStratejisi: {
    anaKonsept: string;
    formatlar: string[];
    tutarlilik: string;
  };
  gucluYonler: string[];
  zayifYonler: string[];
  oneriler: {
    icerikFikirleri: string[];
    seoTavsiyeleri: string[];
    thumbnailTavsiyeleri: string[];
    cagriTavsiyeleri: string[];
  };
  paraKazanmaPotansiyeli: string[];
}

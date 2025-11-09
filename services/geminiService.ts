import { GoogleGenAI } from "@google/genai";
import type { ChannelAnalysis } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// The TypeScript interface as a string to be included in the prompt
const analysisInterfaceString = `
interface ChannelAnalysis {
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
`;


export const analyzeChannel = async (channelUrl: string): Promise<ChannelAnalysis> => {
    try {
        const prompt = `
        Bir YouTube kanal analisti olarak GÖREVİN: ${channelUrl} adresindeki kanal hakkında GERÇEK ve GÜNCEL bir analiz sunmak.

        ADIMLAR:
        1.  **Google ARAMA ARACINI KULLAN:** Sağlanan aracı kullanarak ${channelUrl} hakkında en son bilgileri, güncel istatistikleri ve içerik özetlerini bul.
        2.  **ANALİZİNİ ARAMA SONUÇLARINA DAYANDIR:** Raporunu SADECE ve SADECE Google aramasından elde ettiğin somut verilere göre oluştur. Kanalın son videoları, genel teması ve kamuya açık verileri ne ise onu raporla.
        3.  **BİLGİ UYDURMA:** Eğer bir bilgiyi (örneğin kesin kuruluş tarihi) arama sonuçlarında bulamazsan, bu alanı "Belirtilmemiş" veya "Bulunamadı" olarak doldur. ASLA varsayım yapma.
        4.  **JSON FORMATINDA ÇIKTI VER:** Tüm analizini, aşağıda belirtilen TypeScript arayüzüne harfiyen uyan TEK BİR JSON nesnesi olarak formatla. Cevabın SADECE \`\`\`json ... \`\`\` markdown kod bloğu içinde olmalı. Başka hiçbir metin veya açıklama ekleme.

        JSON Yapısı için TypeScript Arayüzü:
        ${analysisInterfaceString}
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
            config: {
                tools: [{googleSearch: {}}],
            },
        });
        
        const responseText = response.text.trim();
        
        // Extract JSON from the markdown block
        const jsonMatch = responseText.match(/```json\n([\s\S]*)\n```/);
        
        let jsonText: string;

        if (jsonMatch && jsonMatch[1]) {
            jsonText = jsonMatch[1];
        } else {
            // Fallback if the model doesn't use markdown block
            jsonText = responseText;
        }

        const parsedData: ChannelAnalysis = JSON.parse(jsonText);
        return parsedData;

    } catch (error) {
        console.error("Gemini API Error:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Modelden gelen yanıt JSON formatında değildi. Lütfen tekrar deneyin.");
        }
        throw new Error("Kanal analiz edilirken bir hata oluştu.");
    }
};

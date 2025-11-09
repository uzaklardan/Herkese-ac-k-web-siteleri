import React from 'react';
import type { ChannelAnalysis } from '../types';
import { 
    LightbulbIcon, 
    CheckCircleIcon, 
    XCircleIcon, 
    DollarSignIcon, 
    BarChartIcon, 
    TargetIcon,
    UsersIcon,
    PlayCircleIcon,
    EyeIcon,
    CalendarIcon
} from './icons/CardIcons';

interface AnalysisDisplayProps {
    analysis: ChannelAnalysis;
}

interface AnalysisSectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

const AnalysisSection: React.FC<AnalysisSectionProps> = ({ title, icon, children, className = '' }) => (
    <div className={`bg-slate-800/50 rounded-xl p-6 border border-slate-700 shadow-lg transform transition-all duration-300 hover:shadow-red-500/10 hover:-translate-y-1 ${className}`}>
        <div className="flex items-center mb-4">
            <div className="text-red-400 mr-4">{icon}</div>
            <h3 className="text-2xl font-bold text-slate-100">{title}</h3>
        </div>
        <div className="text-slate-300 space-y-3">{children}</div>
    </div>
);

const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start">
        <svg className="w-5 h-5 text-red-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        <span>{children}</span>
    </li>
);

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
    <div className="bg-slate-800 p-4 rounded-lg flex items-center">
        <div className="text-red-400 mr-4">{icon}</div>
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-xl font-bold text-white">{value}</p>
        </div>
    </div>
);


const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
    const { istatistikler } = analysis;

    return (
        <div className="animate-fade-in space-y-8">
            <header className="text-center bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 mb-2">{analysis.kanalAdi}</h2>
                <p className="text-slate-400 text-lg">{analysis.genelBakis}</p>
            </header>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={<UsersIcon />} label="Aboneler" value={istatistikler.aboneSayisi} />
                <StatCard icon={<EyeIcon />} label="Toplam İzlenme" value={istatistikler.toplamIzlenme} />
                <StatCard icon={<PlayCircleIcon />} label="Video Sayısı" value={istatistikler.videoSayisi} />
                <StatCard icon={<CalendarIcon />} label="Kuruluş" value={istatistikler.kurulusTarihi} />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnalysisSection title="Popüler Videolar" icon={<BarChartIcon />} className="lg:col-span-1">
                    <ul className="space-y-4">
                        {istatistikler.populerVideolar.map((video, i) => (
                            <li key={i} className="border-b border-slate-700 pb-3 last:border-b-0 last:pb-0">
                                <p className="font-semibold text-white truncate">{video.baslik}</p>
                                <p className="text-sm text-red-300">{video.izlenme} Görüntülenme</p>
                            </li>
                        ))}
                    </ul>
                </AnalysisSection>

                <AnalysisSection title="Güçlü Yönler" icon={<CheckCircleIcon />} className="lg:col-span-1">
                    <ul className="space-y-2">{analysis.gucluYonler.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                </AnalysisSection>

                <AnalysisSection title="Zayıf Yönler" icon={<XCircleIcon />} className="lg:col-span-1">
                    <ul className="space-y-2">{analysis.zayifYonler.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                </AnalysisSection>

                <AnalysisSection title="İçerik Stratejisi" icon={<TargetIcon />} className="lg:col-span-2">
                    <p><strong className="font-semibold text-white">Ana Konsept:</strong> {analysis.icerikStratejisi.anaKonsept}</p>
                    <p><strong className="font-semibold text-white">Formatlar:</strong> {analysis.icerikStratejisi.formatlar.join(', ')}</p>
                    <p><strong className="font-semibold text-white">Tutarlılık:</strong> {analysis.icerikStratejisi.tutarlilik}</p>
                     <p className="mt-4 pt-4 border-t border-slate-700"><strong className="font-semibold text-white">Hedef Kitle:</strong> {analysis.hedefKitle}</p>
                </AnalysisSection>

                 <AnalysisSection title="Para Kazanma Potansiyeli" icon={<DollarSignIcon />} className="lg:col-span-1">
                    <ul className="space-y-2">{analysis.paraKazanmaPotansiyeli.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                </AnalysisSection>
            </div>
            
            <AnalysisSection title="Büyüme Önerileri" icon={<LightbulbIcon />}>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                        <h4 className="font-bold text-lg text-red-300 mb-2">İçerik Fikirleri</h4>
                        <ul className="space-y-2">{analysis.oneriler.icerikFikirleri.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                    </div>
                     <div>
                        <h4 className="font-bold text-lg text-red-300 mb-2">SEO Tavsiyeleri</h4>
                        <ul className="space-y-2">{analysis.oneriler.seoTavsiyeleri.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                    </div>
                     <div>
                        <h4 className="font-bold text-lg text-red-300 mb-2">Küçük Resim (Thumbnail) Tavsiyeleri</h4>
                        <ul className="space-y-2">{analysis.oneriler.thumbnailTavsiyeleri.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                    </div>
                     <div>
                        <h4 className="font-bold text-lg text-red-300 mb-2">Eylem Çağrısı (CTA) Tavsiyeleri</h4>
                        <ul className="space-y-2">{analysis.oneriler.cagriTavsiyeleri.map((item, i) => <ListItem key={i}>{item}</ListItem>)}</ul>
                    </div>
                </div>
            </AnalysisSection>
        </div>
    );
};

export default AnalysisDisplay;

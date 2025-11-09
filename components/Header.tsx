
import React from 'react';
import { YoutubeIcon } from './icons/YoutubeIcon';

const Header: React.FC = () => (
    <header className="text-center mb-10">
        <div className="inline-flex items-center justify-center bg-red-500/10 text-red-400 p-3 rounded-full mb-4">
             <YoutubeIcon className="w-12 h-12" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
            YouTube Kanal Analiz Uzmanı
        </h1>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Kanalınızın potansiyelini ortaya çıkarın. Gemini AI ile derinlemesine analizler ve büyüme stratejileri alın.
        </p>
    </header>
);

export default Header;


import React from 'react';
import { YoutubeIcon } from './icons/YoutubeIcon';

const Welcome: React.FC = () => (
    <div className="text-center p-8 bg-slate-800/30 border border-slate-700 rounded-xl max-w-3xl mx-auto">
         <div className="flex justify-center mb-6">
            <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-purple-600 rounded-full blur opacity-25"></div>
                <div className="relative p-3 bg-slate-900 rounded-full">
                    <YoutubeIcon className="w-16 h-16 text-red-500" />
                </div>
            </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-100 mb-3">Analize Başlamaya Hazır Mısınız?</h2>
        <p className="text-slate-400 max-w-xl mx-auto">
            Yukarıdaki alana bir YouTube kanalı URL'si yapıştırın ve "Analiz Et" düğmesine tıklayarak kanalın gizli potansiyelini, güçlü yönlerini ve nasıl daha iyi hale getirilebileceğini keşfedin.
        </p>
    </div>
);

export default Welcome;


import React from 'react';

interface ChannelInputProps {
    channelUrl: string;
    setChannelUrl: (url: string) => void;
    onAnalyze: () => void;
    isLoading: boolean;
}

const ChannelInput: React.FC<ChannelInputProps> = ({ channelUrl, setChannelUrl, onAnalyze, isLoading }) => {
    
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !isLoading) {
            onAnalyze();
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-slate-800/50 rounded-lg p-4 shadow-lg border border-slate-700">
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                    type="text"
                    value={channelUrl}
                    onChange={(e) => setChannelUrl(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="https://www.youtube.com/@kullaniciadi"
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-colors duration-200 placeholder-slate-500"
                    disabled={isLoading}
                />
                <button
                    onClick={onAnalyze}
                    disabled={isLoading || !channelUrl.trim()}
                    className="w-full sm:w-auto px-8 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-red-500 transition-all duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Analiz Ediliyor...
                        </>
                    ) : (
                        "Analiz Et"
                    )}
                </button>
            </div>
        </div>
    );
};

export default ChannelInput;

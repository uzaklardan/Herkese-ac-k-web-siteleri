
import React, { useState, useCallback } from 'react';
import type { ChannelAnalysis } from './types';
import { analyzeChannel } from './services/geminiService';
import Header from './components/Header';
import ChannelInput from './components/ChannelInput';
import AnalysisDisplay from './components/AnalysisDisplay';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import Welcome from './components/Welcome';

const App: React.FC = () => {
    const [channelUrl, setChannelUrl] = useState<string>('');
    const [analysis, setAnalysis] = useState<ChannelAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = useCallback(async () => {
        if (!channelUrl.trim()) {
            setError('Lütfen geçerli bir YouTube kanalı URL\'si girin.');
            return;
        }
        
        setIsLoading(true);
        setError(null);
        setAnalysis(null);

        try {
            const result = await analyzeChannel(channelUrl);
            setAnalysis(result);
        } catch (err) {
            console.error(err);
            setError('Analiz sırasında bir hata oluştu. Lütfen URL\'yi kontrol edip tekrar deneyin. Sorun devam ederse, API anahtarınızla ilgili bir sorun olabilir.');
        } finally {
            setIsLoading(false);
        }
    }, [channelUrl]);

    return (
        <div className="min-h-screen bg-slate-900 font-sans">
            <main className="container mx-auto px-4 py-8 md:py-12">
                <Header />
                <ChannelInput 
                    channelUrl={channelUrl}
                    setChannelUrl={setChannelUrl}
                    onAnalyze={handleAnalyze}
                    isLoading={isLoading}
                />
                
                <div className="mt-12">
                    {isLoading && <Loader />}
                    {error && <ErrorMessage message={error} />}
                    {analysis && !isLoading && <AnalysisDisplay analysis={analysis} />}
                    {!isLoading && !error && !analysis && <Welcome />}
                </div>
            </main>
             <footer className="text-center py-6 text-slate-500 text-sm">
                <p>Gemini AI ile güçlendirilmiştir.</p>
            </footer>
        </div>
    );
};

export default App;

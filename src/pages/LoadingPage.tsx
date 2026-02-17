import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const LoadingPage: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/preview');
        }, 3000); // Mock generation time
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white">
            <div className="relative">
                <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
                <div className="relative bg-white p-4 rounded-full shadow-xl">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                </div>
            </div>
            <h2 className="mt-8 text-2xl font-bold text-gray-900 animate-pulse">Creating your masterpiece...</h2>
            <p className="mt-2 text-gray-500">AI is analyzing your text, selecting visuals, and animating scenes.</p>

            <div className="w-64 mt-8 bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full animate-progress" style={{ width: '60%' }}></div>
            </div>
        </div>
    );
};

export default LoadingPage;

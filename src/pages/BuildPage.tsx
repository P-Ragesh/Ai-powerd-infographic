import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Wand2, Mic } from 'lucide-react';

const BuildPage: React.FC = () => {
    const navigate = useNavigate();
    const [topic, setTopic] = useState('');
    const [style, setStyle] = useState('Simple');
    const [theme, setTheme] = useState('Blue');
    const [language, setLanguage] = useState('English');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate generation delay
        setTimeout(() => {
            navigate('/loading');
        }, 1000);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6">
            {/* Left Panel - Inputs */}
            <div className="w-1/3 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col overflow-y-auto">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Create New Video</h2>

                <div className="space-y-6 flex-grow">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Topic or Script</label>
                        <textarea
                            className="w-full h-32 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                            placeholder="Enter your topic (e.g., 'The Future of Renewable Energy')"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                        />
                        <div className="flex justify-between mt-2 text-xs text-gray-500">
                            <span>0/500 characters</span>
                            <button className="flex items-center gap-1 hover:text-primary"><Mic className="w-3 h-3" /> Dictate</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Video Style</label>
                            <select
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                                value={style}
                                onChange={(e) => setStyle(e.target.value)}
                            >
                                <option>Simple & Clean</option>
                                <option>Detailed & Tech</option>
                                <option>Cartoon & Fun</option>
                                <option>Corporate</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                            <select className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent bg-white">
                                <option>~30 Seconds</option>
                                <option>~1 Minute</option>
                                <option>~3 Minutes</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Theme Color</label>
                        <div className="flex gap-3">
                            {['#0D1B2A', '#E63946', '#457B9D', '#2A9D8F', '#F4A261'].map((c) => (
                                <button
                                    key={c}
                                    className={`w-8 h-8 rounded-full border-2 ${theme === c ? 'border-gray-900 scale-110' : 'border-transparent'}`}
                                    style={{ backgroundColor: c }}
                                    onClick={() => setTheme(c)}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                        <select
                            className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                        >
                            <option>English</option>
                            <option>Spanish</option>
                            <option>French</option>
                            <option>German</option>
                        </select>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={!topic || isGenerating}
                    className="mt-6 w-full py-3 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                    {isGenerating ? 'Processing...' : <><Wand2 className="w-5 h-5" /> Generate Video</>}
                </button>
            </div>

            {/* Right Panel - Chat / Preview Placeholder */}
            <div className="w-2/3 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col">
                <div className="flex-grow overflow-y-auto space-y-4 mb-4">
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">AI</div>
                        <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none max-w-lg text-sm text-gray-700">
                            Hi! I'm your video assistant. Describe your topic on the left, and I'll create a script and storyboard for you.
                        </div>
                    </div>

                    {topic && (
                        <div className="flex gap-3 justify-end">
                            <div className="bg-primary p-3 rounded-2xl rounded-tr-none max-w-lg text-sm text-white">
                                I want to make a video about... {topic.substring(0, 30)}...
                            </div>
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">ME</div>
                        </div>
                    )}
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Discuss changes with AI..."
                        className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-primary hover:bg-blue-50 rounded-lg transition-colors">
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BuildPage;

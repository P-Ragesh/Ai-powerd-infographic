import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, RotateCcw, Edit, Save, Palette } from 'lucide-react';

const PreviewPage: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <Link to="/build" className="text-gray-500 hover:text-primary text-sm mb-1 inline-block">← Back to Editor</Link>
                    <h1 className="text-2xl font-bold text-gray-900">Project Preview</h1>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                        <Save className="w-4 h-4" /> Save Draft
                    </button>
                    <Link to="/export" className="px-4 py-2 bg-primary text-white rounded-lg font-medium shadow-md hover:bg-secondary flex items-center gap-2">
                        Download / Export
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Video Player */}
                <div className="lg:col-span-2">
                    <div className="aspect-video bg-black rounded-2xl relative overflow-hidden shadow-2xl group">
                        {/* Mock Video Content */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                            <span className="text-white opacity-50 text-lg">Detailed Infographic Animation Mockup</span>
                        </div>

                        {/* Controls Overlay */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="p-4 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors transform hover:scale-110"
                            >
                                {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                            </button>
                        </div>

                        {/* Bottom Bar */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                            <div className="flex items-center justify-between text-xs font-medium mb-2">
                                <span>0:12</span>
                                <span>1:30</span>
                            </div>
                            <div className="w-full bg-gray-600 h-1 rounded-full cursor-pointer">
                                <div className="bg-primary h-1 rounded-full" style={{ width: '15%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-center gap-4">
                        <button className="p-3 rounded-full border border-gray-200 text-gray-600 hover:text-primary hover:border-primary transition-colors tooltip" title="Regenerate">
                            <RotateCcw className="w-5 h-5" />
                        </button>
                        <button className="p-3 rounded-full border border-gray-200 text-gray-600 hover:text-primary hover:border-primary transition-colors tooltip" title="Edit Content">
                            <Edit className="w-5 h-5" />
                        </button>
                        <button className="p-3 rounded-full border border-gray-200 text-gray-600 hover:text-primary hover:border-primary transition-colors tooltip" title="Change Theme">
                            <Palette className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Sidebar / Properties */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Scene List</h3>
                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className={`p-3 rounded-xl border cursor-pointer hover:border-primary transition-colors flex gap-3 ${i === 1 ? 'border-primary bg-primary/5' : 'border-gray-100'}`}>
                                <div className="w-16 h-10 bg-gray-200 rounded-md flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-sm font-medium text-gray-800">Scene {i}</h4>
                                    <p className="text-xs text-gray-500 line-clamp-1">Introduction to the topic...</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PreviewPage;

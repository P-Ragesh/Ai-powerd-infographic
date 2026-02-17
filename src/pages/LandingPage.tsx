import React from 'react';
import { Link } from 'react-router-dom';
import { Wand2, Zap, LayoutTemplate, ArrowRight, Sparkles } from 'lucide-react';
import FallingParticles from '../components/FallingParticles';

const LandingPage: React.FC = () => {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <div className="relative bg-gradient-to-br from-blue-50 to-white overflow-hidden">
                <FallingParticles />

                {/* Hero Section */}
                <section className="relative z-10 pt-20 pb-32">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm text-primary font-medium text-sm mb-8 animate-fade-in-up border border-blue-100">
                            <Sparkles className="w-4 h-4" />
                            <span>AI-Powered Video Creation</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-6 tracking-tight leading-tight animate-fade-in-up animation-delay-100 opacity-0">
                            Turn ideas into <br /> infographic videos
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200 opacity-0">
                            Transform your text prompts into stunning, professional infographic videos in seconds. No design skills required.
                        </p>
                        <div className="flex justify-center items-center animate-fade-in-up animation-delay-300 opacity-0">
                            <Link to="/build" className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-secondary transition-all transform hover:scale-105 shadow-xl shadow-primary/20 flex items-center gap-2">
                                Get Started <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="p-8 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group animate-fade-in-up animation-delay-100 opacity-0">
                            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <Wand2 className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Text to Video</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Simply type your topic or script, and our AI instantly generates a complete video with relevant visuals and animations.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group animate-fade-in-up animation-delay-200 opacity-0">
                            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <Zap className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Powered</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Our advanced AI understands context, selects the perfect icons, and times animations to match your narrative flow.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group animate-fade-in-up animation-delay-300 opacity-0">
                            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <LayoutTemplate className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Templates</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Choose from a library of sleek, modern templates designed by professionals to keep your audience engaged.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;

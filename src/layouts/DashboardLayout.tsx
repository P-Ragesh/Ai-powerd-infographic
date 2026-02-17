import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Video } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

const DashboardLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/dashboard" className="flex items-center gap-2">
                                <div className="bg-primary p-1.5 rounded-lg">
                                    <Video className="w-5 h-5 text-white" />
                                </div>
                                <AnimatedLogo className="text-lg font-bold text-primary tracking-tight" />
                            </Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/build" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">New Video</Link>
                            <Link to="/my-videos" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">My Projects</Link>
                            <div className="h-6 w-px bg-gray-200 mx-2"></div>
                            <Link to="/profile" className="flex items-center gap-3 group">
                                <div className="flex flex-col items-end hidden sm:flex">
                                    <span className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">John Doe</span>
                                    <span className="text-xs text-gray-500">Free Plan</span>
                                </div>
                                <div className="h-9 w-9 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold group-hover:bg-primary group-hover:text-white transition-colors">
                                    JD
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;

import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from 'lucide-react';

import AnimatedLogo from './AnimatedLogo';

const Navbar: React.FC = () => {
    return (
        <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-primary p-2 rounded-lg">
                                <Video className="w-6 h-6 text-white" />
                            </div>
                            <AnimatedLogo className="text-xl font-bold text-primary tracking-tight" />
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/login" className="text-gray-600 hover:text-primary font-medium transition-colors">
                            Log in
                        </Link>
                        <Link to="/signup" className="bg-primary text-white px-5 py-2.5 rounded-full font-medium hover:bg-secondary transition-colors shadow-lg shadow-primary/20">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

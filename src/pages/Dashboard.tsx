import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Video, Clock, MoreVertical, Play, Calendar } from 'lucide-react';

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, John! Here are your latest videos.</p>
                </div>
                <Link to="/build" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/20 hover:bg-secondary transition-all hover:scale-105">
                    <Plus className="w-5 h-5" />
                    Start to Build
                </Link>
            </div>

            {/* Stats / Recent */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Video className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Videos</p>
                            <h3 className="text-2xl font-bold text-gray-900">12</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Saved Minutes</p>
                            <h3 className="text-2xl font-bold text-gray-900">140</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Last Created</p>
                            <h3 className="text-2xl font-bold text-gray-900">2 days ago</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* My Videos Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">My Videos</h2>
                    <button className="text-primary text-sm font-medium hover:underline">View All</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-video bg-gray-100 relative group-hover:bg-gray-200 transition-colors">
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-3 bg-white/90 rounded-full shadow-sm text-primary hover:scale-110 transition-transform">
                                    <Play className="w-6 h-6 fill-current" />
                                </button>
                            </div>
                            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Thumbnail" className="w-full h-full object-cover mix-blend-overlay" />
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-gray-900 line-clamp-1">Marketing Strategy 2024</h3>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">marketing, business, strategy</p>
                            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                                <span>Oct 24, 2024</span>
                                <span>1:45</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-video bg-gray-100 relative group-hover:bg-gray-200 transition-colors">
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-3 bg-white/90 rounded-full shadow-sm text-primary hover:scale-110 transition-transform">
                                    <Play className="w-6 h-6 fill-current" />
                                </button>
                            </div>
                            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Thumbnail" className="w-full h-full object-cover mix-blend-overlay" />
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-gray-900 line-clamp-1">History of AI</h3>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">technology, history, education</p>
                            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                                <span>Oct 20, 2024</span>
                                <span>2:30</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 (Saved Project) */}
                    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow opacity-75">
                        <div className="aspect-video bg-gray-50 relative flex items-center justify-center">
                            <Clock className="w-8 h-8 text-gray-300" />
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-gray-900 line-clamp-1">Project Management Basics</h3>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">Draft • educational</p>
                            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                                <span>Updated 2 hours ago</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;

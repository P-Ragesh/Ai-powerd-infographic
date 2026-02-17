import React from 'react';
import { Play, MoreVertical, Search, Filter } from 'lucide-react';

const MyVideosPage: React.FC = () => {
    const videos = [
        { id: 1, title: 'Marketing Strategy 2024', date: 'Oct 24, 2024', duration: '1:45', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { id: 2, title: 'History of AI', date: 'Oct 20, 2024', duration: '2:30', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { id: 3, title: 'Project Management Basics', date: 'Oct 18, 2024', duration: '0:00', image: '', isDraft: true },
        { id: 4, title: 'Q4 Financial Report', date: 'Oct 15, 2024', duration: '3:12', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { id: 5, title: 'New Product Launch', date: 'Oct 10, 2024', duration: '1:15', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    ];

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-2xl font-bold text-gray-900">My Videos</h1>
                <div className="flex gap-4 w-full sm:w-auto">
                    <div className="relative flex-grow sm:flex-grow-0">
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search videos..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary w-full"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 bg-white">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {videos.map((video) => (
                    <div key={video.id} className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                        <div className={`aspect-video relative ${video.isDraft ? 'bg-gray-50 flex items-center justify-center' : 'bg-gray-900'}`}>
                            {video.image ? (
                                <>
                                    <img src={video.image} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-3 bg-white/90 rounded-full shadow-sm text-primary hover:scale-110 transition-transform">
                                            <Play className="w-6 h-6 fill-current" />
                                        </button>
                                    </div>
                                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md">{video.duration}</span>
                                </>
                            ) : (
                                <span className="text-gray-400 font-medium">Draft Project</span>
                            )}
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="font-semibold text-gray-900 line-clamp-1 truncate pr-2" title={video.title}>{video.title}</h3>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                                <span>{video.date}</span>
                                {video.isDraft && <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Draft</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyVideosPage;

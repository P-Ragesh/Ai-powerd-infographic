import React from 'react';
import { Download, Share2, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExportPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto text-center py-10">
            <div className="mb-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Video Ready!</h1>
                <p className="text-gray-500 mt-2">Your infographic video has been successfully rendered.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-10">
                <div className="aspect-video bg-gray-900 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Thumbnail placeholder */}
                        <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-50" />
                        <div className="absolute p-4 bg-white/20 backdrop-blur-md rounded-full">
                            <Download className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>
                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-secondary shadow-xl shadow-primary/20 transition-all">
                            <Download className="w-5 h-5" /> Download MP4
                        </button>
                        <button className="flex items-center justify-center gap-2 w-full py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
                            <Share2 className="w-5 h-5" /> Share Link
                        </button>
                    </div>

                    <div className="mt-6 flex justify-center gap-6 text-sm font-medium text-gray-500">
                        <button className="flex items-center gap-1 hover:text-primary"><LinkIcon className="w-4 h-4" /> Copy Embed Code</button>
                        <button className="flex items-center gap-1 hover:text-primary">Save to Dropbox</button>
                    </div>
                </div>
            </div>

            <Link to="/dashboard" className="text-gray-500 hover:text-primary font-medium">
                Back to Dashboard
            </Link>
        </div>
    );
};

export default ExportPage;

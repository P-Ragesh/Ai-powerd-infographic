import React, { useState } from 'react';
import { User, Lock, Bell, LogOut, Camera } from 'lucide-react';

const ProfilePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <nav className="flex flex-col p-2">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'profile' ? 'bg-primary/5 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                <User className="w-5 h-5" /> Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('security')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'security' ? 'bg-primary/5 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                <Lock className="w-5 h-5" /> Security
                            </button>
                            <button
                                onClick={() => setActiveTab('notifications')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'notifications' ? 'bg-primary/5 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                <Bell className="w-5 h-5" /> Notifications
                            </button>
                        </nav>
                        <div className="p-2 border-t border-gray-100 mt-2">
                            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 w-full transition-colors">
                                <LogOut className="w-5 h-5" /> Logout
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-gray-900">Profile Details</h2>

                                <div className="flex items-center gap-6">
                                    <div className="relative">
                                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">JD</div>
                                        <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow border border-gray-200 hover:bg-gray-50">
                                            <Camera className="w-4 h-4 text-gray-600" />
                                        </button>
                                    </div>
                                    <div>
                                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">Change Avatar</button>
                                        <div className="mt-2 text-xs text-gray-500">JPG, GIF or PNG. 1MB max.</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" defaultValue="John" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" defaultValue="Doe" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" defaultValue="john.doe@example.com" />
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <button className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-secondary">Save Changes</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-gray-900">Security</h2>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                                    <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                                        <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                                        <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                                    </div>
                                </div>
                                <div className="pt-4 flex justify-end">
                                    <button className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-secondary">Update Password</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-medium text-gray-900">Email Notifications</h3>
                                            <p className="text-sm text-gray-500">Receive emails about your account activity.</p>
                                        </div>
                                        <input type="checkbox" className="h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary" defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-medium text-gray-900">Video Rendered</h3>
                                            <p className="text-sm text-gray-500">Get notified when your video is ready.</p>
                                        </div>
                                        <input type="checkbox" className="h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary" defaultChecked />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

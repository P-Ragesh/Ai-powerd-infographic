import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface AuthProps {
    mode: 'login' | 'signup';
}

const Auth: React.FC<AuthProps> = ({ mode }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [activeTab, setActiveTab] = useState<'login' | 'register'>(mode === 'login' ? 'login' : 'register');

    const isLogin = activeTab === 'login';

    const containerRef = useRef<HTMLDivElement>(null);
    const bgImageRef = useRef<HTMLImageElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Background Animation: Subtle scale and movement
        gsap.to(bgImageRef.current, {
            scale: 1.1,
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Content Animation: Staggered reveal
        const tl = gsap.timeline();

        tl.from(logoRef.current, {
            y: -20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        })
            .from(contentRef.current?.children || [], {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            }, "-=0.4");

    }, { scope: containerRef });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden flex min-h-[700px]">

                {/* Left Side - Dark Geometric Design */}
                <div ref={containerRef} className="hidden lg:flex lg:w-1/2 bg-[#0a0a0a] relative flex-col justify-between p-12 overflow-hidden">
                    {/* Background Image / Pattern */}
                    <div className="absolute inset-0 z-0 opacity-40">
                        <img
                            ref={bgImageRef}
                            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
                            alt="Dark Abstract Background"
                            className="w-full h-full object-cover origin-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80"></div>
                    </div>

                    {/* Logo Area */}
                    <div ref={logoRef} className="relative z-10 flex items-center gap-3">
                        <div className="bg-white text-black p-1.5 rounded-lg">
                            <span className="font-bold text-xl">I</span>
                        </div>
                        <span className="text-white font-bold text-xl tracking-wide">Infovid</span>
                    </div>

                    {/* Content Area */}
                    <div ref={contentRef} className="relative z-10 mt-auto">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Edit Smarter. <br />
                            Export Faster. <br />
                            Create Anywhere.
                        </h1>
                        <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                            From quick social media clips to full-length videos, our powerful editor lets you work seamlessly across devices.
                        </p>

                        {/* Pagination/Carousel Indicators (Decorative) */}
                        <div className="flex gap-2 mt-8">
                            <div className="w-8 h-1.5 bg-white rounded-full"></div>
                            <div className="w-2 h-1.5 bg-gray-600 rounded-full"></div>
                            <div className="w-2 h-1.5 bg-gray-600 rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Clean Form */}
                <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white relative">
                    <Link to="/" className="absolute top-8 right-8 text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1 transition-colors">
                        Back to Website <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="max-w-md mx-auto w-full">
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                {isLogin ? 'Welcome Back!' : 'Create Account'}
                            </h2>
                            <p className="text-gray-500">
                                {isLogin ? 'Log in to start creating stunning videos with ease.' : 'Sign up to get started with your free account.'}
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-0 outline-none transition-all text-gray-900 placeholder-gray-400 bg-gray-50/50"
                                        placeholder="Input your email"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-0 outline-none transition-all text-gray-900 placeholder-gray-400 bg-gray-50/50"
                                            placeholder="Input your password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input type="checkbox" className="peer sr-only" />
                                        <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-black peer-checked:border-black transition-all"></div>
                                        <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100 transition-opacity" />
                                    </div>
                                    <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">Remember Me</span>
                                </label>
                                <a href="#" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                                    Forgot Password?
                                </a>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 px-4 bg-black hover:bg-gray-800 text-white font-medium rounded-xl shadow-lg shadow-black/5 transition-all transform active:scale-[0.98] text-sm tracking-wide"
                            >
                                {isLogin ? 'Login' : 'Sign Up'}
                            </button>
                        </form>

                        <div className="relative flex py-6 items-center">
                            <div className="flex-grow border-t border-gray-100"></div>
                            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">Or continue with</span>
                            <div className="flex-grow border-t border-gray-100"></div>
                        </div>

                        <button className="w-full flex items-center justify-center gap-3 py-3.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group bg-white">
                            <img className="h-5 w-5" src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
                            <span className="text-gray-700 font-medium group-hover:text-black">Continue with Google</span>
                        </button>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button
                                    onClick={() => setActiveTab(isLogin ? 'register' : 'login')}
                                    className="font-semibold text-black hover:underline ml-1"
                                >
                                    {isLogin ? 'Sign up here' : 'Log in here'}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;

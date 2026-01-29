import React from 'react';
import { Sparkles, Zap, TrendingUp, ShieldCheck } from 'lucide-react';
import Button from '../Ui/Button';
import { LandingPageProps } from '../types';

const LandingPage = ({ navigate, theme }: LandingPageProps) => (
    <div className="flex flex-col min-h-screen">
        {/* Hero */}
        <section className="relative pt-20 pb-32 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-500/20 dark:bg-violet-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-500/20 dark:bg-fuchsia-500/10 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2 space-y-8">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme === 'dark' ? 'bg-violet-900/30 text-violet-300' : 'bg-violet-100 text-violet-700'} text-xs font-bold uppercase tracking-wider`}>
                        <Sparkles className="w-3 h-3" />
                        <span>#1 Hiring Platform in India</span>
                    </div>

                    <h1 className={`text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
                        Future of Hiring <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 animate-gradient-x">
                            Is Here.
                        </span>
                    </h1>

                    <p className={`text-lg ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'} leading-relaxed max-w-lg mx-auto lg:mx-0`}>
                        Connect with top-tier companies and talent through our AI-driven, Gen-Z ready platform. No clutter, just careers.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button onClick={() => navigate('seeker-reg')} className="py-4 px-8 text-lg shadow-violet-500/25">
                            Start Applying
                        </Button>
                        <Button onClick={() => navigate('recruiter-reg')} variant="secondary" theme={theme} className="py-4 px-8 text-lg">
                            Post a Job
                        </Button>
                    </div>

                    <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Mock Logos */}
                        <div className={`font-bold text-xl ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-400'}`}>Google</div>
                        <div className={`font-bold text-xl ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-400'}`}>Microsoft</div>
                        <div className={`font-bold text-xl ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-400'}`}>Amazon</div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative">
                    <div className={`relative z-10 ${theme === 'dark' ? 'bg-black/40 border-white/10' : 'bg-white/10 border-white/20'} backdrop-blur-md rounded-3xl p-6 border shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500`}>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-xl">R</div>
                            <div>
                                <div className={`h-4 w-32 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-200'} rounded animate-pulse mb-2`}></div>
                                <div className={`h-3 w-20 ${theme === 'dark' ? 'bg-zinc-900' : 'bg-zinc-100'} rounded animate-pulse`}></div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className={`h-24 w-full ${theme === 'dark' ? 'bg-zinc-800/50 border-zinc-700' : 'bg-zinc-50 border-zinc-200'} rounded-xl border border-dashed`}></div>
                            <div className="flex gap-3">
                                <div className="h-10 flex-1 bg-violet-600/10 rounded-lg"></div>
                                <div className={`h-10 w-10 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'} rounded-lg`}></div>
                            </div>
                        </div>
                    </div>
                    {/* Decorative elements behind card */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-2xl opacity-60"></div>
                    <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-60"></div>
                </div>
            </div>
        </section>

        {/* How It Works */}
        <section className={`py-24 px-6 ${theme === 'dark' ? 'bg-black/20' : 'bg-zinc-50/50'}`}>
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className={`text-3xl md:text-5xl font-black mb-6 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Built for Speed</h2>
                    <p className={`${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'} max-w-2xl mx-auto`}>Traditional hiring is broken. We fixed it with a streamlined, transparent workflow designed for the modern web.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Zap, title: "Lightning Fast", desc: "Create your profile in under 2 minutes. No lengthy forms." },
                        { icon: TrendingUp, title: "Smart Matching", desc: "Our algorithms prioritize skills over keywords." },
                        { icon: ShieldCheck, title: "Verified Listings", desc: "Every recruiter is verified manually by our team." }
                    ].map((item, idx) => (
                        <div key={idx} className={`group ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-100'} p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-violet-500/10 border transition-all duration-300 hover:-translate-y-2`}>
                            <div className={`w-14 h-14 ${theme === 'dark' ? 'bg-violet-900/20 text-violet-400' : 'bg-violet-50 text-violet-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <item.icon className="w-7 h-7" />
                            </div>
                            <h3 className={`text-xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>{item.title}</h3>
                            <p className={`${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'} leading-relaxed`}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

export default LandingPage;
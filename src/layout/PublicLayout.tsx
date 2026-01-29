import React, { ReactNode } from 'react';
import { Briefcase, Menu, X, Sun, Moon } from 'lucide-react';
import Button from '../Ui/Button';

interface PublicLayoutProps {
    children: ReactNode;
    theme: 'light' | 'dark';
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
    setView: (view: string) => void;
    toggleTheme: () => void;
    setTheme: (theme: 'light' | 'dark') => void;
}

const PublicLayout = ({
    children,
    theme,
    mobileMenuOpen,
    setMobileMenuOpen,
    setView,
    toggleTheme,
    setTheme
}: PublicLayoutProps) => (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-zinc-50 text-zinc-900'}`}>
        {/* Navbar */}
        <nav className={`sticky top-0 z-50 transition-colors duration-300 ${theme === 'dark' ? 'bg-black/80 border-zinc-800' : 'bg-white/80 border-zinc-200'} border-b backdrop-blur-md`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center cursor-pointer group" onClick={() => setView('home')}>
                        <div className="w-10 h-10 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <span className={`font-black text-xl tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>WeHire<span className="text-violet-600">India</span></span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button onClick={() => setView('home')} className="text-sm font-bold text-zinc-500 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-white transition-colors">Home</button>
                        <button onClick={() => setView('seeker-status')} className="text-sm font-bold text-zinc-500 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-white transition-colors">Job Status</button>
                        <button onClick={() => setView('admin-login')} className="text-sm font-bold text-zinc-500 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-white transition-colors">Admin</button>

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        <Button onClick={() => setView('seeker-reg')} className="text-sm shadow-md">Apply Now</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-4 md:hidden">
                        <button onClick={toggleTheme} className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-zinc-600 dark:text-white hover:text-violet-600">
                            {mobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <div className={`md:hidden border-t ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-100'} shadow-2xl`}>
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        <button onClick={() => { setView('home'); setMobileMenuOpen(false); }} className={`block w-full text-left px-4 py-3 rounded-xl font-bold ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800' : 'text-zinc-600 hover:bg-zinc-50'}`}>Home</button>
                        <button onClick={() => { setView('seeker-reg'); setMobileMenuOpen(false); }} className={`block w-full text-left px-4 py-3 rounded-xl font-bold ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800' : 'text-zinc-600 hover:bg-zinc-50'}`}>For Seekers</button>
                        <button onClick={() => { setView('recruiter-reg'); setMobileMenuOpen(false); }} className={`block w-full text-left px-4 py-3 rounded-xl font-bold ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800' : 'text-zinc-600 hover:bg-zinc-50'}`}>For Recruiters</button>
                        <button onClick={() => { setView('seeker-status'); setMobileMenuOpen(false); }} className={`block w-full text-left px-4 py-3 rounded-xl font-bold ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800' : 'text-zinc-600 hover:bg-zinc-50'}`}>Check Status</button>
                        <div className={`border-t my-4 pt-4 ${theme === 'dark' ? 'border-zinc-800' : 'border-zinc-100'}`}>
                            <button onClick={() => { setView('admin-login'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 text-sm font-bold text-zinc-400 hover:text-violet-500">Admin Portal</button>
                        </div>
                    </div>
                </div>
            )}
        </nav>

        {/* Main Content */}
        <main className="relative">
            {children}
        </main>

        {/* Footer */}
        <footer className={`py-12 px-6 mt-auto border-t ${theme === 'dark' ? 'bg-black border-zinc-900 text-zinc-500' : 'bg-white border-zinc-200 text-zinc-400'}`}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-violet-600" />
                    <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>WeHireIndia</span>
                </div>
                <p className="text-sm">© 2024 WeHireIndia. Designed for the Future.</p>
                <div className="flex gap-6 text-sm font-medium">
                    <span className="hover:text-violet-600 cursor-pointer transition-colors">Privacy</span>
                    <span className="hover:text-violet-600 cursor-pointer transition-colors">Terms</span>
                    <span className="hover:text-violet-600 cursor-pointer transition-colors">Support</span>
                </div>
            </div>
        </footer>
    </div>
);

export default PublicLayout;
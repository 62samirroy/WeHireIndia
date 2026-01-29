import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import Button from '../Ui/Button';
import Input from '../Ui/Input';
import Card from '../Ui/Card';
import { AdminLoginProps } from '../types';

const AdminLogin = ({ onLogin, theme }: AdminLoginProps & { theme?: 'light' | 'dark' }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) onLogin();
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${theme === 'dark' ? 'bg-black' : 'bg-zinc-50'}`}>
            {/* Abstract Background */}
            <div className={`absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[120px] pointer-events-none ${theme === 'dark' ? 'bg-violet-500/10' : 'bg-violet-500/10'}`}></div>
            <div className={`absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[120px] pointer-events-none ${theme === 'dark' ? 'bg-fuchsia-500/10' : 'bg-fuchsia-500/10'}`}></div>

            <div className="max-w-md w-full relative z-10">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h2 className={`text-2xl font-black ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Command Center</h2>
                    <p className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}>Restricted access for authorized staff</p>
                </div>
                <Card title="Admin Login" theme={theme}>
                    <form onSubmit={handleSubmit}>
                        <Input
                            label="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter admin email"
                            required
                            theme={theme}
                        />
                        <Input
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            theme={theme}
                        />
                        <Button type="submit" fullWidth theme={theme}>Authenticate</Button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default AdminLogin;
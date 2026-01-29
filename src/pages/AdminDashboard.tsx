import React, { useState } from 'react';
import { Users, Building2, Clock, CheckCircle, XCircle, ShieldCheck, LogOut } from 'lucide-react';
import Badge from '../Ui/Badge';
import { AdminDashboardProps } from '../types';

const AdminDashboard = ({ seekers, recruiters, updateSeekerStatus, updateRecruiterStatus, logout }: AdminDashboardProps) => {
    const [activeTab, setActiveTab] = useState('seekers');

    const stats = [
        { label: "Total Seekers", val: seekers.length, icon: Users, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-900/20" },
        { label: "Recruiters", val: recruiters.length, icon: Building2, color: "text-fuchsia-600 dark:text-fuchsia-400", bg: "bg-fuchsia-50 dark:bg-fuchsia-900/20" },
        { label: "Pending", val: seekers.filter(s => s.status === 'Submitted').length, icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/20" },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black flex flex-col">
            {/* Admin Header */}
            <header className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-8 py-4 flex justify-between items-center sticky top-0 z-40">
                <div className="flex items-center gap-3">
                    <div className="bg-zinc-900 dark:bg-white text-white dark:text-black p-1.5 rounded-lg">
                        <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h1 className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">Admin<span className="text-zinc-400 font-normal">Panel</span></h1>
                </div>
                <button onClick={logout} className="flex items-center gap-2 text-zinc-500 hover:text-red-500 transition-colors text-sm font-medium">
                    <LogOut className="w-4 h-4" /> Sign Out
                </button>
            </header>

            {/* Admin Content */}
            <main className="flex-1 p-8 max-w-7xl mx-auto w-full">

                <div className="lg:hidden bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 mb-6 rounded-r-lg">
                    <p className="text-amber-700 dark:text-amber-300 font-medium text-sm">⚠️ Optimization Warning: Please use desktop for full admin features.</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 flex items-center gap-4 hover:shadow-md transition-shadow">
                            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white">{stat.val}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Management Area */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden min-h-[600px]">
                    <div className="border-b border-zinc-200 dark:border-zinc-800 flex">
                        <button
                            onClick={() => setActiveTab('seekers')}
                            className={`px-8 py-5 font-bold text-sm transition-all relative ${activeTab === 'seekers' ? 'text-violet-600 dark:text-violet-400 bg-violet-50/50 dark:bg-violet-900/10' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800'}`}
                        >
                            Seekers Database
                            {activeTab === 'seekers' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600 dark:bg-violet-400"></div>}
                        </button>
                        <button
                            onClick={() => setActiveTab('recruiters')}
                            className={`px-8 py-5 font-bold text-sm transition-all relative ${activeTab === 'recruiters' ? 'text-violet-600 dark:text-violet-400 bg-violet-50/50 dark:bg-violet-900/10' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800'}`}
                        >
                            Recruiter Database
                            {activeTab === 'recruiters' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600 dark:bg-violet-400"></div>}
                        </button>
                    </div>

                    <div className="p-0 overflow-x-auto">
                        {activeTab === 'seekers' ? (
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-zinc-50 dark:bg-zinc-800/50">
                                    <tr className="text-zinc-400 text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-6">Candidate</th>
                                        <th className="py-4 px-6">Role</th>
                                        <th className="py-4 px-6">Experience</th>
                                        <th className="py-4 px-6">Status</th>
                                        <th className="py-4 px-6 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {seekers.map((s) => (
                                        <tr key={s.id} className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="font-bold text-zinc-900 dark:text-white">{s.name}</div>
                                                <div className="text-zinc-400 text-xs">{s.email}</div>
                                            </td>
                                            <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300">{s.role}</td>
                                            <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300">{s.exp}</td>
                                            <td className="py-4 px-6"><Badge status={s.status} /></td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => updateSeekerStatus(s.id, 'Reviewed')} className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors" title="Mark Reviewed">
                                                        <CheckCircle className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => updateSeekerStatus(s.id, 'Rejected')} className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors" title="Reject">
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-zinc-50 dark:bg-zinc-800/50">
                                    <tr className="text-zinc-400 text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-6">Company</th>
                                        <th className="py-4 px-6">Recruiter</th>
                                        <th className="py-4 px-6">Looking For</th>
                                        <th className="py-4 px-6">Status</th>
                                        <th className="py-4 px-6 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {recruiters.map((r) => (
                                        <tr key={r.id} className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                                            <td className="py-4 px-6 font-bold text-zinc-900 dark:text-white">{r.company}</td>
                                            <td className="py-4 px-6">
                                                <div className="text-zinc-900 dark:text-zinc-200">{r.recruiter}</div>
                                                <div className="text-zinc-400 text-xs">{r.email}</div>
                                            </td>
                                            <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300">{r.role}</td>
                                            <td className="py-4 px-6"><Badge status={r.status} /></td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => updateRecruiterStatus(r.id, 'Approved')} className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-xs font-bold border border-emerald-200 dark:border-emerald-800 transition-colors">
                                                        Approve
                                                    </button>
                                                    <button onClick={() => updateRecruiterStatus(r.id, 'Blocked')} className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-bold border border-zinc-300 dark:border-zinc-700 transition-colors">
                                                        Block
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
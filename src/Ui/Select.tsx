import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SelectProps } from '../types';

const Select = ({ label, options, value, onChange, name, required = false, theme = 'light' }: SelectProps & { theme?: 'light' | 'dark' }) => (
    <div className="mb-5 group">
        <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 group-focus-within:text-violet-600 transition-colors ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {label} {required && <span className="text-fuchsia-500">*</span>}
        </label>
        <div className="relative">
            <select
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all outline-none appearance-none ${theme === 'dark' ? 'bg-zinc-900/50 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'}`}
            >
                <option value="" className={theme === 'dark' ? 'bg-zinc-900' : 'bg-white'}>Select an option</option>
                {options.map((opt: string) => (
                    <option key={opt} value={opt} className={theme === 'dark' ? 'bg-zinc-900' : 'bg-white'}>{opt}</option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-zinc-400">
                <ChevronRight className="w-4 h-4 rotate-90" />
            </div>
        </div>
    </div>
);

export default Select;
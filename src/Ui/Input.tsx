import React from 'react';
import { InputProps } from '../types';

const Input = ({ label, type = "text", placeholder, value, onChange, name, required = false, theme = 'light' }: InputProps & { theme?: 'light' | 'dark' }) => (
    <div className="mb-5 group">
        <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 group-focus-within:text-violet-600 transition-colors ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {label} {required && <span className="text-fuchsia-500">*</span>}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 placeholder-zinc-400 transition-all outline-none ${theme === 'dark' ? 'bg-zinc-900/50 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'}`}
        />
    </div>
);

export default Input;
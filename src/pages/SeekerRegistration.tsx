import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import Button from '../Ui/Button';
import Input from '../Ui/Input';
import Select from '../Ui/Select';
import Card from '../Ui/Card';
import { SeekerRegistrationProps, SeekerFormData } from '../types';

const SeekerRegistration = ({ onRegister, navigate, theme }: SeekerRegistrationProps) => {
    const [formData, setFormData] = useState<SeekerFormData>({
        name: '', email: '', phone: '', role: '', exp: '', location: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onRegister(formData);
    };

    return (
        <div className="max-w-2xl mx-auto py-5 px-6">
            <Button variant="text" onClick={() => navigate('home')} theme={theme} className="mb-4 pl-0">
                ← Back to Home
            </Button>
            <Card title="Create Profile" theme={theme}>
                <form onSubmit={handleSubmit} >
                    <div className="grid grid-cols-3 items-center gap-4">

                        <Input
                            label="Full Name"
                            name="name"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter your full name"
                            required
                            theme={theme}
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            placeholder="Enter your email"
                            required
                            theme={theme}
                        />
                        <Input
                            label="Phone Number"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="Enter your phone number"
                            required
                            theme={theme}
                        />

                        <Select
                            label="Job Role"
                            name="role"
                            value={formData.role}
                            onChange={e => setFormData({ ...formData, role: e.target.value })}
                            options={["Frontend Developer", "Backend Developer", "Full Stack Developer", "UX/UI Designer", "Product Manager", "Data Scientist"]}
                            required
                            theme={theme}
                        />

                        <Input
                            label="Experience (Yrs)"
                            type="number"
                            name="exp"
                            value={formData.exp}
                            onChange={e => setFormData({ ...formData, exp: e.target.value })}
                            placeholder="Years"
                            required
                            theme={theme}
                        />
                        <Input
                            label="Preferred Location"
                            name="location"
                            value={formData.location}
                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                            placeholder="City"
                            required
                            theme={theme}
                        />
                    </div>
                    <div className="mb-8">
                        <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>Resume Upload</label>
                        <div className={`border-2 border-dashed ${theme === 'dark' ? 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-violet-400 hover:text-violet-400' : 'border-zinc-200 bg-zinc-50 text-zinc-400 hover:border-violet-500 hover:text-violet-500'} rounded-xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer group`}>
                            <div className={`p-3 rounded-full mb-3 shadow-sm group-hover:scale-110 transition-transform ${theme === 'dark' ? 'bg-zinc-800' : 'bg-white'}`}>
                                <Upload className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium">Click to upload PDF/JPG</span>
                        </div>
                    </div>

                    <Button type="submit" fullWidth theme={theme}>Launch Profile</Button>
                </form>
            </Card>
        </div>
    );
};

export default SeekerRegistration;
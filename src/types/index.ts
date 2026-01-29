export interface Seeker {
    id: number;
    name: string;
    email: string;
    role: string;
    exp: string;
    location: string;
    status: 'Submitted' | 'Pending' | 'Reviewed' | 'Approved' | 'Rejected';
    phone: string;
}

export interface Recruiter {
    id: number;
    company: string;
    recruiter: string;
    email: string;
    role: string;
    status: 'Submitted' | 'Pending' | 'Reviewed' | 'Approved' | 'Rejected' | 'Blocked';
}

export interface SeekerFormData {
    name: string;
    email: string;
    phone: string;
    role: string;
    exp: string;
    location: string;
}

export interface RecruiterFormData {
    company: string;
    recruiter: string;
    email: string;
    role: string;
    skills: string;
    location: string;
}

export interface Notification {
    msg: string;
    type: 'success' | 'pending';
}

export interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'text';
    className?: string;
    type?: 'button' | 'submit' | 'reset';
    fullWidth?: boolean;
    theme?: 'light' | 'dark';
}

export interface InputProps {
    label: string;
    type?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name?: string;
    required?: boolean;
}

export interface SelectProps {
    label: string;
    options: string[];
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    name?: string;
    required?: boolean;
}

export interface BadgeProps {
    status: string;
}

export interface CardProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
    theme?: 'light' | 'dark';
}

export interface SeekerRegistrationProps {
    onRegister: (data: SeekerFormData) => void;
    navigate: (view: string) => void;
}

export interface SeekerStatusProps {
    seekers: Seeker[];
    navigate: (view: string) => void;
}

export interface RecruiterRegistrationProps {
    onRegister: (data: RecruiterFormData) => void;
    navigate: (view: string) => void;
}

export interface AdminLoginProps {
    onLogin: () => void;
    theme?: 'light' | 'dark';
}

export interface AdminDashboardProps {
    seekers: Seeker[];
    recruiters: Recruiter[];
    updateSeekerStatus: (id: number, status: string) => void;
    updateRecruiterStatus: (id: number, status: string) => void;
    logout: () => void;
}

// Add this to types/index.ts
export interface PublicLayoutProps {
    children: React.ReactNode;
    theme: 'light' | 'dark';
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
    setView: (view: string) => void;
    toggleTheme: () => void;
    setTheme: (theme: 'light' | 'dark') => void;
}

// Update LandingPageProps to include theme
export interface LandingPageProps {
    navigate: (view: string) => void;
    theme: 'light' | 'dark';
}

// Add theme to all page component props that need it
export interface SeekerStatusProps {
    seekers: Seeker[];
    navigate: (view: string) => void;
    theme: 'light' | 'dark';
}

export interface SeekerRegistrationProps {
    onRegister: (data: SeekerFormData) => void;
    navigate: (view: string) => void;
    theme: 'light' | 'dark';
}

export interface RecruiterRegistrationProps {
    onRegister: (data: RecruiterFormData) => void;
    navigate: (view: string) => void;
    theme: 'light' | 'dark';
}
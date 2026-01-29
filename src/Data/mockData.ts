import { Seeker, Recruiter } from '../types';

export const INITIAL_SEEKERS: Seeker[] = [
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", role: "Frontend Dev", exp: "3 Years", location: "Bangalore", status: "Reviewed", phone: "9876543210" },
    { id: 2, name: "Priya Patel", email: "priya@example.com", role: "UX Designer", exp: "5 Years", location: "Mumbai", status: "Submitted", phone: "9123456780" },
    { id: 3, name: "Amit Kumar", email: "amit@example.com", role: "Backend Dev", exp: "2 Years", location: "Delhi", status: "Rejected", phone: "9988776655" },
];

export const INITIAL_RECRUITERS: Recruiter[] = [
    { id: 1, company: "TechFlow India", recruiter: "Suresh Raina", email: "suresh@techflow.in", role: "Full Stack Dev", status: "Approved" },
    { id: 2, company: "Innovate Labs", recruiter: "Anjali Gupta", email: "anjali@innovate.com", role: "Product Manager", status: "Pending" },
];
import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
export const metadata: Metadata = { title:'Earn Money Scholarship — Find scholarships across India', description:'Discover scholarships with clear eligibility details and official sources.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><SiteHeader/><main className="min-h-[70vh]">{children}</main><footer className="border-t border-line mt-10 py-8 bg-[#f8fcff]"><div className="container flex flex-col sm:flex-row justify-between gap-3 text-sm muted"><span className="font-bold text-ink">© {new Date().getFullYear()} Earn Money Scholarship</span><span>Scholarship details are subject to the official provider's terms. Always verify before applying.</span></div></footer></body></html>; }

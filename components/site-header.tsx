'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
export function SiteHeader(){
 const [email,setEmail]=useState<string|null>(null); const [menu,setMenu]=useState(false);
 useEffect(()=>{try{const db=supabase();db.auth.getSession().then(({data})=>setEmail(data.session?.user.email??null));const{data:{subscription}}=db.auth.onAuthStateChange((_e,s)=>setEmail(s?.user.email??null));return()=>subscription.unsubscribe()}catch{return}},[]);
 const links=<><Link className="navlink" href="/">Home</Link><Link className="navlink" href="/scholarships">Scholarships</Link>{email&&<Link className="navlink" href="/dashboard">My dashboard</Link>}</>;
 return <header className="bg-white/95 border-b border-line sticky top-0 z-40 backdrop-blur-md"><div className="container h-[68px] flex items-center justify-between"><Link href="/" className="flex items-center gap-2.5"><span className="w-10 h-10 rounded-2xl bg-blue-600 text-white grid place-items-center shadow-sm"><GraduationCap size={23}/></span><span><span className="brand block font-extrabold text-[17px] leading-5 text-ink">Earn Money</span><span className="text-[10px] font-bold tracking-[.13em] text-blue-600 uppercase">SCHOLARSHIPS ACROSS INDIA</span></span></Link><nav className="hidden sm:flex items-center gap-7 text-sm">{links}{email?<button className="btn btn-light text-sm" onClick={async()=>{await supabase().auth.signOut();location.href='/'}}>Log out</button>:<Link className="btn btn-primary text-sm" href="/login">Login / Sign up</Link>}</nav><button aria-label="Toggle navigation" className="sm:hidden rounded-xl border border-line p-2" onClick={()=>setMenu(!menu)}>{menu?<X size={20}/>:<Menu size={20}/>}</button></div>{menu&&<nav className="sm:hidden border-t border-line bg-white px-5 py-4 flex flex-col gap-4 text-sm">{links}{email?<button className="btn btn-light" onClick={async()=>{await supabase().auth.signOut();location.href='/'}}>Log out</button>:<Link className="btn btn-primary" href="/login">Login / Sign up</Link>}</nav>}</header>
}

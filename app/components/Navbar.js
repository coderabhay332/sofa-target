'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Instagram, User, Crosshair } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const navLinks = [
    { title: 'Products', href: '/' },
    { title: 'About Us', href: '/about' },
    { title: 'Our Store', href: '/stores' },
    { title: 'Delivery', href: '/delivery' },
  ];

  return (
    <div className="w-full flex justify-center px-6 pt-8 pb-4 relative z-50">
      <nav className="w-full max-w-[1100px] flex items-center justify-between px-3 py-3 bg-[#f6f5f3] rounded-full">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 pl-2 group">
          <div className="bg-[#1c1a19] text-white p-1.5 rounded-full group-hover:rotate-90 transition-transform duration-500 shadow-sm flex items-center justify-center w-[30px] h-[30px]">
             {/* Note: I'm using Crosshair as an approximation for the target logo in the image */}
            <Crosshair className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="font-semibold text-[17px] tracking-tight text-stone-900 group-hover:text-black transition-colors">Modulive</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={`px-5 py-2 text-[14px] font-medium rounded-full transition-all duration-300 ${
                pathname === link.href
                  ? 'text-stone-900 bg-white shadow-sm' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-white/60'
              }`}
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 pr-2">
          <button aria-label="Search" className="w-[36px] h-[36px] flex items-center justify-center border border-stone-300/60 rounded-full hover:bg-white transition-colors group">
            <Search className="w-4 h-4 stroke-[2] text-stone-600 group-hover:text-stone-900" />
          </button>
          
          <button aria-label="Instagram" className="w-[36px] h-[36px] flex items-center justify-center border border-stone-300/60 rounded-full hover:bg-white transition-colors group">
            <Instagram className="w-4 h-4 stroke-[2] text-stone-600 group-hover:text-stone-900" />
          </button>
          
          <div className="w-[1px] h-4 bg-stone-300/80 mx-1"></div> {/* Vertical Divider */}
          
          <button aria-label="User" className="w-[36px] h-[36px] flex items-center justify-center bg-stone-100 border border-stone-200 rounded-full hover:bg-[#1c1a19] hover:text-white hover:border-[#1c1a19] transition-all group">
            <User className="w-[15px] h-[15px] stroke-[2.5] text-stone-700 group-hover:text-white" />
          </button>
        </div>
      </nav>
    </div>
  );
}

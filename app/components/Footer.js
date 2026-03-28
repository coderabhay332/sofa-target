import { Crosshair } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1c1a19] text-white pt-20 pb-10 px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-800 pb-16 gap-12 md:gap-0">
          
          <div className="flex gap-20">
            {/* Service */}
            <div className="flex flex-col gap-4 text-[13px] text-stone-400">
               <span className="text-white font-medium mb-2 text-[15px]">Service</span>
               <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
               <a href="#" className="hover:text-white transition-colors">Data Protection</a>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-4 text-[13px] text-stone-400">
               <span className="text-white font-medium mb-2 text-[15px]">Newsletter</span>
               <a href="#" className="hover:text-white transition-colors">Enter Email Address</a>
               <a href="#" className="hover:text-white transition-colors">Sign Up</a>
            </div>
          </div>

          {/* Logo Center */}
          <div className="flex items-center gap-3">
            <Crosshair className="w-8 h-8 stroke-[2.5]" />
            <span className="font-semibold text-2xl tracking-tight">Modulive</span>
          </div>

          <div className="flex gap-20">
            {/* Connect */}
            <div className="flex flex-col gap-4 text-[13px] text-stone-400">
               <span className="text-white font-medium mb-2 text-[15px]">Connect</span>
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4 text-[13px] text-stone-400">
               <span className="text-white font-medium mb-2 text-[15px]">Contact</span>
               <span>12 B Street, Esteem<br/>Alberta</span>
               <a href="mailto:Global@Modulive.com" className="hover:text-white transition-colors">Global@Modulive.com</a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="w-full pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-stone-500">
           <p>© Copyright 2024. Modulive All Rights Reserved.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-stone-300 transition-colors">Terms of service</a>
             <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
           </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Instagram, Linkedin, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-brand-lightOrange rounded flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-xl">+</span>
                 </div>
                 <span className="text-2xl font-bold">Propsoch</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Propsoch is the most advanced real estate research platform for homebuyers in India.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-all">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-all">
                <Linkedin size={20} />
              </Link>
               <Link href="#" className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-all">
                <Youtube size={20} />
              </Link>
               <Link href="#" className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-all">
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Developers */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Top Developers in Bengaluru</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Prestige Developers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Godrej Properties</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Brigade Developers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sobha Developers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Assetz Developers</Link></li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Top Areas in Bengaluru</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Whitefield</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sarjapur Road</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Bellandur</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Yelahanka</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">HSR Layout</Link></li>
            </ul>
          </div>

           {/* Filters */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Top Filters</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Luxury Homes</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Properties &lt;3Cr</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Properties &lt;2Cr</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Ready To Move In</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Townships</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="text-xs text-gray-500 space-x-6">
                <Link href="#" className="hover:text-white">Privacy Policy</Link>
                <Link href="#" className="hover:text-white">Terms & Conditions</Link>
             </div>
             <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Thinkr Proptech Pvt. Ltd.
          </p>
        </div>
        
        {/* Large Text Effect */}
        <div className="mt-16 select-none pointer-events-none">
           <h1 className="text-[12vw] font-bold text-center leading-none text-transparent bg-clip-text bg-gradient-to-b bg-orange-600 bg-o opacity-50">
             Propsoch
           </h1>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { MapPin, Mail, Phone, Leaf, Facebook, Linkedin, Twitter, Youtube, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#143d22] text-white pt-16 pb-8 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* TOP SECTION: Information Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10 items-center">
          
          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-[#d2f34c]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase block mb-1">Location</span>
              <p className="text-sm text-slate-200/80 leading-relaxed font-light">
                2323 Dancing Dove Lane, Long Island City, NY 11101
              </p>
            </div>
          </div>

          {/* Email Us */}
          <div className="flex items-start gap-4 md:border-l md:border-white/10 md:pl-8">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-[#d2f34c]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase block mb-1">Email Us</span>
              <a href="mailto:info@agrismart.com" className="text-sm text-slate-200/80 block hover:text-white transition-colors font-light">
                info@agrismart.com
              </a>
              <a href="mailto:support@agrismart.com" className="text-sm text-slate-200/80 block hover:text-white transition-colors font-light">
                support@agrismart.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4 md:border-l md:border-white/10 md:pl-8">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-[#d2f34c]">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase block mb-1">Phone</span>
              <p className="text-sm text-slate-200/80 font-light">(917) 339-6416</p>
              <p className="text-sm text-slate-200/80 font-light">(917) 923-4661</p>
            </div>
          </div>

          {/* Contact Us CTA Button */}
          <div className="flex justify-start md:justify-end md:border-l md:border-white/10 md:pl-8">
            <button className="bg-[#d2f34c] hover:bg-[#c1e23b] text-[#143d22] font-bold text-sm px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-lime-400/10">
              Contact Us
            </button>
          </div>
        </div>

        {/* MIDDLE SECTION: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">
          
          {/* Logo & Description */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#d2f34c]/30 flex items-center justify-center bg-[#1b512d] text-[#d2f34c]">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight">AgriSmart</span>
            </div>
            <p className="text-sm text-slate-300/80 leading-relaxed font-light">
              AgriSmart is your trusted partner in precision agriculture. Using advanced machine learning, we help you select the ideal crops for your soil, optimizing yields and promoting sustainable cultivation.
            </p>
            {/* Newsletter input */}
            <div className="relative flex items-center max-w-sm w-full bg-white/5 border border-white/10 rounded-[2rem] p-1.5 focus-within:border-[#d2f34c]/50 transition-colors">
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent text-sm text-white pl-4 outline-none placeholder:text-slate-400/80 font-light"
              />
              <button className="bg-[#d2f34c] hover:bg-[#c1e23b] text-[#143d22] font-bold text-xs px-6 py-2.5 rounded-[1.5rem] transition-colors flex-shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1"></div>

          {/* Column 2: Top Links */}
          <div className="md:col-span-2">
            <h4 className="text-base font-bold mb-6 tracking-wide">Top Links</h4>
            <ul className="space-y-3.5 text-sm font-light text-slate-300/80">
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Home Page</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">AI Prediction</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Our Service</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="md:col-span-2">
            <h4 className="text-base font-bold mb-6 tracking-wide">Our Services</h4>
            <ul className="space-y-3.5 text-sm font-light text-slate-300/80">
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Soil Analysis</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Crop Prediction</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Climate Insights</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Fertilizer Advice</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Yield Optimization</a></li>
              <li><a href="#" className="hover:text-[#d2f34c] transition-colors">Smart Reports</a></li>
            </ul>
          </div>

          {/* Column 4: Socials */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h4 className="text-base font-bold mb-6 tracking-wide">Connect With Us</h4>
              <p className="text-sm text-slate-300/80 leading-relaxed font-light mb-4">
                Stay updated with the latest in smart agriculture and crop management.
              </p>
            </div>

            {/* Social Media Row */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              {/* Highlighted/Active LinkedIn */}
              <a href="#" className="w-10 h-10 rounded-full bg-[#d2f34c] text-[#143d22] flex items-center justify-center transition-transform hover:scale-105">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Copyright & Footer Note */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-slate-400">
          <p>© AgriSmart 2026. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            <span>Built With Care</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            <span>Powered By Nature</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

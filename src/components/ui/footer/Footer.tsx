import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { addToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      addToast('Welcome to our private circle. Subscription confirmed.', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#121212] border-t border-white/5 pt-20 pb-12 mt-32 text-white">
      <div className="container">
        {/* Top: Newsletter Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          <div className="lg:col-span-6">
            <h3 className="font-serif text-3xl tracking-wide mb-3">JOIN THE CIRCLE</h3>
            <p className="text-white/50 text-[14px] leading-relaxed max-w-md">
              Receive private invitations to seasonal collections, exclusive designer releases, and editorial updates.
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-white/20 focus-within:border-[#D4AF37] transition-colors py-2">
              <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-transparent border-none text-[13px] text-white placeholder-white/30 tracking-widest outline-none pr-10"
                required
              />
              <button type="submit" className="absolute right-0 text-white/50 hover:text-[#D4AF37]">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Middle: Links columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16 text-[13px]">
          <div>
            <h4 className="font-serif text-[15px] tracking-wider mb-6 text-[#D4AF37]">CLIENT SERVICES</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#support" className="hover:text-white">Contact Us</a></li>
              <li><a href="#support" className="hover:text-white">Book an Appointment</a></li>
              <li><a href="#support" className="hover:text-white">FAQs & Assistance</a></li>
              <li><a href="#support" className="hover:text-white">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-[15px] tracking-wider mb-6 text-[#D4AF37]">SHIPPING & RETURNS</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#shipping" className="hover:text-white">Complimentary Delivery</a></li>
              <li><a href="#shipping" className="hover:text-white">Returns & Exchanges</a></li>
              <li><a href="#shipping" className="hover:text-white">Track Your Order</a></li>
              <li><a href="#shipping" className="hover:text-white">Store Locator</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-[15px] tracking-wider mb-6 text-[#D4AF37]">THE HOUSE</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#house" className="hover:text-white">Our Heritage</a></li>
              <li><a href="#house" className="hover:text-white">Sustainability Commitments</a></li>
              <li><a href="#house" className="hover:text-white">Careers</a></li>
              <li><a href="#house" className="hover:text-white">Press Room</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-[15px] tracking-wider mb-6 text-[#D4AF37]">CONNECT WITH US</h4>
            <div className="flex gap-4 mb-6">
              <a href="#social" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:text-[#D4AF37] hover:border-[#D4AF37]" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#social" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:text-[#D4AF37] hover:border-[#D4AF37]" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#social" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:text-[#D4AF37] hover:border-[#D4AF37]" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-[11px] border border-white/5 p-3 rounded-lg bg-white/[0.01]">
              <ShieldCheck size={16} className="text-[#D4AF37] flex-shrink-0" />
              <span>Certified Authentic Luxury Merchant</span>
            </div>
          </div>
        </div>

        {/* Bottom: Copyright & Legal */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/40 tracking-wider">
          <p>© 2026 MAISON LUXE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <a href="#terms" className="hover:text-white">Terms of Use</a>
            <a href="#shipping" className="hover:text-white">Shipping Information</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

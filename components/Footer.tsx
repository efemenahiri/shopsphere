
import React, { useState } from 'react';

interface FooterProps {
  onAction: (featured?: boolean) => void;
}

const Footer: React.FC<FooterProps> = ({ onAction }) => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const handleNav = (e: React.MouseEvent, featured = false) => {
    e.preventDefault();
    onAction(featured);
  };

  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8" id="footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="text-xl font-extrabold tracking-tight">ShopSphere</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Elevating your lifestyle with premium products curated from around the globe. Quality met with innovation.
            </p>
            <div className="flex items-center gap-4">
              {['twitter', 'instagram', 'facebook'].map(social => (
                <button key={social} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-90">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current opacity-70" style={{
                    maskImage: `url('https://api.iconify.design/mdi:${social}.svg')`,
                    WebkitMaskImage: `url('https://api.iconify.design/mdi:${social}.svg')`,
                    maskRepeat: 'no-repeat',
                    maskSize: 'contain'
                  }} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={(e) => handleNav(e, false)} className="text-slate-500 hover:text-indigo-600 transition-colors">New Arrivals</button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, true)} className="text-slate-500 hover:text-indigo-600 transition-colors font-semibold">Best Sellers</button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, false)} className="text-slate-500 hover:text-indigo-600 transition-colors">Special Offers</button>
              </li>
              <li>
                <button onClick={() => document.getElementById('home')?.scrollIntoView({behavior: 'smooth'})} className="text-slate-500 hover:text-indigo-600 transition-colors">Collection 2024</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Support</h4>
            <ul className="space-y-4">
              {['Order Tracking', 'Shipping Policy', 'Refunds & Returns', 'FAQ'].map(link => (
                <li key={link}>
                  <button className="text-slate-500 hover:text-indigo-600 transition-colors">{link}</button>
                </li>
              ))}
            </ul>
          </div>

          <div id="newsletter">
            <h4 className="font-bold text-slate-900 mb-6">Stay Connected</h4>
            <p className="text-slate-500 mb-4 text-sm font-medium">Join our newsletter for exclusive updates and early access.</p>
            <form onSubmit={handleSubscribe} className="relative group">
              <input 
                type="email" 
                required
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm font-medium group-hover:bg-white"
              />
              <button 
                type="submit"
                className={`absolute right-2 top-2 bottom-2 px-6 ${subscribed ? 'bg-emerald-500' : 'bg-indigo-600'} text-white font-bold text-sm rounded-xl transition-all active:scale-95 flex items-center justify-center min-w-[80px]`}
              >
                {subscribed ? (
                  <svg className="w-5 h-5 animate-in zoom-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : 'Join'}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-emerald-600 font-bold mt-2 ml-1 animate-in fade-in slide-in-from-top-1">Successfully subscribed! Check your inbox.</p>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2024 ShopSphere Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-400">
            <button className="hover:text-slate-600">Privacy Policy</button>
            <button className="hover:text-slate-600">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

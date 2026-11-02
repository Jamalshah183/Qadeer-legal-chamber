import { Facebook, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-neutral-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-neutral-900">
          {/* Col 1: Brand & Social (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/qadeer_logo_nobg.png"
                alt="Qadeer Legal Chambers"
                className="h-16 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-cinzel text-base font-bold tracking-wider text-white uppercase leading-tight">
                  Qadeer Legal Chambers
                </span>
                <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-medium">
                  Advocates &amp; Legal Consultants
                </span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xs bg-neutral-900 hover:bg-[#c27835] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Col 2: Other Pages (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#c27835]">
              Other Pages
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-300">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a href="#practice-areas" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Services</span>
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#c27835]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-300">
              <li>
                <a href="#contact" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Contact &amp; Location</span>
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Privacy Policy</span>
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Term of Service</span>
                </a>
              </li>
              <li>
                <a href="#disclaimer" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-neutral-500">&gt;</span>
                  <span>Disclaimer</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#c27835]">
              Contact Info
            </h4>
            <ul className="space-y-3.5 text-xs text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c27835] shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/5tTbdJ3DX2rig2DU7"
                  target="_blank"
                  rel="noreferrer"
                  className="leading-relaxed hover:text-[#c27835] transition-colors"
                >
                  <strong className="text-white">Sialkot Office:</strong> Office No 163.A, District
                  Courts, Sialkot, 51310, Pakistan
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c27835] shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=Sadiq%20Plaza%20The%20Mall%20Lahore"
                  target="_blank"
                  rel="noreferrer"
                  className="leading-relaxed hover:text-[#c27835] transition-colors"
                >
                  <strong className="text-white">Lahore Office:</strong> Suite No 13, Third Floor, Sadiq Plaza, The Mall, Lahore, Pakistan
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c27835] shrink-0" />
                <a
                  href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20an%20advocate."
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#c27835] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-neutral-400">Direct Line:</span>
                  <span className="font-semibold text-white">+92 300 6140042</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c27835] shrink-0" />
                <a
                  href="mailto:qadeerlegalchambers@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  qadeerlegalchambers@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-xs text-neutral-500">
          Copyright &copy; 2026 Qadeer Legal Chambers. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

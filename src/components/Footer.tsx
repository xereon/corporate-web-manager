import { Mail, Phone, MapPin, Landmark, ArrowUpRight } from 'lucide-react';
import { ContactPageContent } from '../types';

interface FooterProps {
  contactData: ContactPageContent;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ contactData, setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-350">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-14">
          
          {/* Column 1: Branding block */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-950 shadow-md">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">VANGUARD</span>
            </div>
            <p className="mt-4 font-sans text-xs leading-relaxed text-slate-400">
              Systemic architectures designed with absolute precision. Partnering with enterprise boards to secure technology and deliver strategic commercial growth.
            </p>
            <div className="mt-6 font-mono text-[9px] tracking-wider text-slate-500">
              EST. 2018 © SAN FRANCISCO
            </div>
          </div>

          {/* Column 2: Navigation Map */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-200">Corporate Rails</h3>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-xs">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                  <span>Home Portal</span>
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-50" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                  <span>Advisory & Services</span>
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-50" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('blog')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                  <span>Articles & Monographs</span>
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-50" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                  <span>Our Standard</span>
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-50" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Overview */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-200">Main Administrative Desk</h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans text-xs leading-relaxed text-slate-400">
              <div className="flex flex-col gap-3">
                <a href={`mailto:${contactData.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 shrink-0 text-slate-500" />
                  <span className="truncate">{contactData.email}</span>
                </a>
                <a href={`tel:${contactData.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>{contactData.phone}</span>
                </a>
                <div className="flex gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
                  <span>{contactData.address}</span>
                </div>
              </div>
              <div className="border-l border-slate-800 pl-4 flex flex-col gap-1 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300">Office Hours:</span>
                <span>{contactData.officeHours}</span>
                <span className="mt-2 text-[10px] leading-normal text-slate-500 italic">
                  {contactData.supportHelp}
                </span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
          <div>
            RELIABILITY RATING: <span className="text-emerald-500 font-bold">99.997%</span>
          </div>
          <div>
            © {currentYear} VANGUARD GROUP LLP. ALL INTELLECTUAL RIGHTS RETRIEVED.
          </div>
        </div>
      </div>
    </footer>
  );
}

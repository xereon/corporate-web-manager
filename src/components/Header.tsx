import { ShieldAlert, BookOpen, Layers, Info, Home, ShieldCheck, HelpCircle, Menu, X, Landmark } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
}

export default function Header({ activeTab, setActiveTab, isAdminLoggedIn }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Layers },
    { id: 'blog', label: 'Articles', icon: BookOpen },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Corporate branding */}
        <div 
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-90"
          onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow-md shadow-slate-900/10">
            <Landmark className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">VANGUARD</span>
            <span className="font-mono text-[9px] font-semibold tracking-widest text-slate-500 uppercase">SYSTEMS & STRATEGY</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-2 px-4 py-2 font-sans text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <IconComponent className="h-4 w-4 opacity-70" />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeHeaderTab"
                    className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-slate-950"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Button: Admin CMS Access */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 font-display text-sm font-semibold tracking-wide border transition-all duration-200 cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-slate-950 border-slate-950 text-white shadow-sm'
                : isAdminLoggedIn
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isAdminLoggedIn ? (
              <>
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>CMS Dashboard</span>
              </>
            ) : (
              <>
                <ShieldAlert className="h-4 w-4 text-slate-500" />
                <span>Admin Login</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setActiveTab('admin')}
            className={`p-2 rounded-lg border cursor-pointer ${
              activeTab === 'admin' 
                ? 'bg-slate-900 border-slate-900 text-white' 
                : isAdminLoggedIn 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
            title="Configure Portal"
          >
            <ShieldAlert className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-100 bg-white"
          >
            <div className="flex flex-col gap-1 p-4 shadow-inner">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 text-left font-sans text-sm font-medium transition-colors ${
                      isActive ? 'bg-slate-900 text-white font-semibold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="my-2 border-t border-slate-100" />
              <button
                onClick={() => {
                  setActiveTab('admin');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-left font-display text-sm font-semibold border ${
                  activeTab === 'admin'
                    ? 'bg-slate-950 text-white border-slate-950'
                    : isAdminLoggedIn
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Portal Administrator CMS</span>
                </span>
                {isAdminLoggedIn && <span className="rounded-full bg-emerald-500 h-2.5 w-2.5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

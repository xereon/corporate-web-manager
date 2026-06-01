import { CheckCircle2, Award, Users, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { AboutPageContent } from '../types';

interface AboutViewProps {
  content: AboutPageContent;
  setActiveTab: (tab: string) => void;
}

export default function AboutView({ content, setActiveTab }: AboutViewProps) {
  // Map value icons based on index
  const getValIcon = (idx: number) => {
    switch (idx) {
      case 0: return Award;
      case 1: return HeartHandshake;
      case 2: return Users;
      default: return CheckCircle2;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Editorial Header */}
      <section className="bg-white border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-4 font-sans text-lg text-slate-600 font-semibold leading-relaxed">
              {content.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative & Story Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            
            {/* Story text column */}
            <div className="lg:col-span-7">
              <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase mb-4">Our Narrative</h2>
              <div className="prose prose-slate max-w-none text-sm text-slate-600 leading-relaxed space-y-6">
                {content.ourStory.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Mission banner sidebar */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-8 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
              
              <div className="relative z-10">
                <span className="font-mono text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                  {content.missionTitle}
                </span>
                <p className="mt-4 font-display text-lg font-medium leading-relaxed text-slate-150">
                  "{content.missionText}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 relative z-10 flex items-center justify-between">
                <div className="text-xs text-slate-400 font-mono">
                  VERIFIED AUDIT CORE
                </div>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="font-display text-xs font-bold tracking-wide text-white hover:underline cursor-pointer"
                >
                  Connect with Eleanor →
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Value Pillars section */}
      <section className="bg-white py-16 sm:py-20 border-t border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="font-mono text-xs font-bold tracking-widest text-slate-400 uppercase">Operational Foundations</h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Professional Values
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {content.values.map((val, idx) => {
              const IconComp = getValIcon(idx);
              return (
                <div key={val.id} className="flex flex-col rounded-xl border border-slate-150 bg-slate-50 p-6 relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm mb-4">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {val.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-slate-600">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Executive Leadership gallery */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-left mb-16">
            <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase">Principal Partners</h2>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950">
              {content.leadershipTitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {content.leadershipTeam.map((member) => (
              <motion.div
                key={member.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
                
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950 leading-tight">
                      {member.name}
                    </h3>
                    <p className="font-mono text-[10px] font-bold text-indigo-900 tracking-wider uppercase mt-1">
                      {member.role}
                    </p>
                    <p className="mt-4 font-sans text-xs leading-relaxed text-slate-600">
                      {member.bio}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>SECURITY CLEARED</span>
                    <span>LEVEL 4</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { 
  Terminal, ShieldAlert, Layers, Workflow, Cpu, TrendingUp, CheckCircle, ArrowRight 
} from 'lucide-react';
import { ServicesPageContent } from '../types';

interface ServicesViewProps {
  content: ServicesPageContent;
  setActiveTab: (tab: string) => void;
}

export default function ServicesView({ content, setActiveTab }: ServicesViewProps) {
  
  // Safe icon resolver for services list
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return Terminal;
      case 'ShieldAlert': return ShieldAlert;
      case 'Layers': return Layers;
      case 'Workflow': return Workflow;
      case 'Cpu': return Cpu;
      case 'TrendingUp': return TrendingUp;
      default: return Layers;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Services Main Header */}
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

      {/* Intro & Capabilities Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl text-left mb-14">
            <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase">Strategic Capabilities</h2>
            <p className="mt-2 font-display text-base text-slate-600 leading-relaxed font-semibold">
              {content.introText}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {content.services.map((service) => {
              const IconComp = getIcon(service.icon);
              return (
                <div 
                  key={service.id}
                  className="flex gap-4 p-6 bg-white border border-slate-150 rounded-xl shadow-sm hover:border-slate-300 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {service.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Consultation Banner */}
      <section className="bg-white py-16 sm:py-20 border-t border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            
            <div className="relative z-10 max-w-3xl">
              <span className="font-mono text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                ENGAGEMENT PROTOCOL
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {content.consultationTitle}
              </h2>
              <p className="mt-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-300">
                {content.consultationText}
              </p>
              
              <div className="mt-8">
                <button
                  onClick={() => setActiveTab('contact')}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-display text-xs font-bold tracking-wide text-slate-950 shadow-md hover:bg-slate-50 hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <span>{content.consultationCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-950" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Framework Checklist */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            
            {/* Context */}
            <div>
              <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase">Active Engagements</h2>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950">
                Typical Engagement Timeline
              </h3>
              <p className="mt-4 font-sans text-xs leading-relaxed text-slate-600">
                Our consultancy runs on strict agile blocks. We provide comprehensive telemetry updates, code integrations, and deployment diagnostics directly to your board.
              </p>
              
              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-950 text-[10px] font-mono font-bold text-white">01</div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-950 leading-snug">Diagnostic Discovery (Week 1)</h4>
                    <p className="mt-1 font-sans text-xs text-slate-600">System baseline, load queries, dependencies audit, and codebase security scanner integration.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-300 text-[10px] font-mono font-bold text-slate-900">02</div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-950 leading-snug">Sprint Blueprint Iterations (Weeks 2-4)</h4>
                    <p className="mt-1 font-sans text-xs text-slate-600">Protyping refactoring routes, setting up local offline sync frameworks, and implementing container configurations.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-mono font-bold text-slate-900">03</div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-950 leading-snug">Delivery Shift & Handoff (Week 5)</h4>
                    <p className="mt-1 font-sans text-xs text-slate-600">Live migration checkpoints, comprehensive team briefings, and full client sovereignty handoff under key secrecy keys.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Methodology List card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h4 className="font-mono text-xs font-bold text-slate-900 tracking-wide uppercase">Vanguard Alignment Standard</h4>
              <p className="mt-1 font-sans text-xs text-slate-500">Every deliverable complies with our elite enterprise regulations:</p>
              
              <div className="mt-6 flex flex-col gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-3 text-xs leading-relaxed text-slate-700">
                  <CheckCircle className="h-5 w-5 text-slate-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-950 block">Complete Sovereign Control</span>
                    Your developers receive clean complete repositories with absolutely zero telemetry telemetry lines or third-party wrappers.
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-3 text-xs leading-relaxed text-slate-700">
                  <CheckCircle className="h-5 w-5 text-slate-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-950 block">Verified Offline Persistence</span>
                    Portals and dynamic dashboards operate flawlessly in remote networks with robust client sync processes.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

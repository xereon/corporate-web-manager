import { ArrowRight, Cpu, TrendingUp, Radio, CheckCircle2, ChevronRight, Landmark, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { HomePageContent, BlogPost } from '../types';

interface HomeViewProps {
  content: HomePageContent;
  latestPosts: BlogPost[];
  setActiveTab: (tab: string) => void;
  setSelectedPost: (post: BlogPost) => void;
}

export default function HomeView({ content, latestPosts, setActiveTab, setSelectedPost }: HomeViewProps) {
  // Map icons from string to safe components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return Cpu;
      case 'TrendingUp': return TrendingUp;
      case 'Radio': return Radio;
      default: return Cpu;
    }
  };

  return (
    <div className="bg-slate-50">
      {/* Editorial Hero Area */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24 border-b border-slate-200">
        <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Quick Admin Edit Guide Label */}
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 pr-3 pl-1.5 py-1 text-xs text-slate-800 border border-slate-200 mb-6 hover:bg-slate-200/80 transition-colors cursor-pointer" onClick={() => setActiveTab('admin')}>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white uppercase font-mono">CMS</span>
              <span className="font-sans font-medium">Fully customizable via the Admin Dashboard</span>
              <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" />
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
            >
              {content.heroTitle}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-slate-600 font-medium"
            >
              {content.heroSubtitle}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => setActiveTab('services')}
                className="flex items-center gap-2.5 rounded-lg bg-slate-950 px-6 py-3.5 font-display text-sm font-semibold tracking-wide text-white shadow-md hover:bg-slate-850 hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <span>{content.heroCtaText}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => setActiveTab('blog')}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3.5 font-sans text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950 hover:border-slate-300 transition-all duration-200 cursor-pointer"
              >
                Read Monographs
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Corp Ribbons */}
      <section className="bg-white py-8 border-b border-slate-200 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-mono text-[9px] font-bold tracking-widest text-slate-400 text-center uppercase">
            {content.trustedByTitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
            {content.trustedByLogos.map((logo, idx) => (
              <div key={idx} className="flex items-center gap-1.5 font-display text-xs font-black tracking-widest text-slate-800 uppercase">
                <Landmark className="h-3 w-3 opacity-60" />
                <span>{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Competencies Bento section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase">{content.featuresTitle}</h2>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {content.featuresSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feat, idx) => {
              const IconComp = getIcon(feat.icon);
              return (
                <motion.div
                  key={feat.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm relative group hover:border-slate-300 hover:shadow-md cursor-pointer"
                  onClick={() => setActiveTab('services')}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-900 group-hover:bg-slate-950 group-hover:text-white transition-colors duration-200">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950 group-hover:text-indigo-900 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="font-mono text-[9px] text-slate-400 font-semibold uppercase">VIEW →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Blog Posts (Corporate News) Segment */}
      <section className="bg-white py-16 sm:py-20 border-t border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="font-mono text-xs font-bold tracking-widest text-slate-400 uppercase">THE VANGUARD LOGS</h2>
              <p className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Recent Monographs & Advisories
              </p>
              <p className="mt-2 font-sans text-xs text-slate-500">
                Strategic research directly written by our principal consultants and senior architects.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('blog')}
              className="mt-4 md:mt-0 inline-flex items-center gap-1 font-display text-xs font-bold tracking-wide text-indigo-900 hover:text-indigo-750 underline decoration-2 underline-offset-4 cursor-pointer"
            >
              <span>Browse All Blogs</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.slice(0, 3).map((post) => (
              <article 
                key={post.id} 
                onClick={() => { setSelectedPost(post); setActiveTab('blog'); }}
                className="flex flex-col justify-between bg-slate-50/50 rounded-xl border border-slate-200/60 p-5 cursor-pointer hover:bg-slate-50 hover:border-slate-350 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-3.5">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-slate-950 hover:text-indigo-950 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  {/* Author badge */}
                  <div className="flex items-center gap-2">
                    <img src={post.author.avatar} alt={post.author.name} className="h-6 w-6 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
                    <div className="flex flex-col">
                      <span className="font-sans text-[10px] font-bold text-slate-800 leading-none">{post.author.name}</span>
                      <span className="font-mono text-[8px] text-slate-400 leading-none mt-0.5">{post.author.role}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-slate-400">{post.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Methodology segment */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase">Operational Discipline</h2>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-950">
                Guaranteed Architectural Resilience
              </p>
              <p className="mt-6 font-sans text-sm leading-relaxed text-slate-600">
                We design and oversee large enterprise platforms using strict verification protocols. We do not support code duplication, brittle integrations, or unmonitored operational points. Your safety and speed is guaranteed.
              </p>
              <ul className="mt-8 space-y-3 font-sans text-xs text-slate-700">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-slate-900 shrink-0" />
                  <span>Audit-ready documentation delivered with every refactoring turn.</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-slate-900 shrink-0" />
                  <span>Zero exposure to proprietary-locked third party databases.</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-slate-900 shrink-0" />
                  <span>Automated test coverage matrices matching 90% logic checkpoints.</span>
                </li>
              </ul>
            </div>
            
            {/* Visual Technical representation Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-inner overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-slate-400 uppercase tracking-widest bg-slate-50 border-b border-l border-slate-100 rounded-bl-xl font-bold">
                SYSTEM TELEMETRY
              </div>
              <p className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wide">Infrastructure Resiliency Matrix</p>
              
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-[11px] font-sans font-semibold text-slate-600 mb-1">
                    <span>Database Latency (Read/Write)</span>
                    <span className="font-mono text-emerald-600 font-bold">1.2ms / 0.9s</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-950 w-[95%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-sans font-semibold text-slate-600 mb-1">
                    <span>Average API Pipeline Throughput</span>
                    <span className="font-mono text-emerald-600 font-bold">4,120 tx/sec</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900 w-[88%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-sans font-semibold text-slate-600 mb-1">
                    <span>Cold Startup Time</span>
                    <span className="font-mono text-emerald-600 font-bold">24ms</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-850 w-[98%]" />
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6 flex justify-between items-center text-xs">
                <div className="flex items-center gap-1 text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>Vanguard Node US-West-1 Live</span>
                </div>
                <button onClick={() => setActiveTab('about')} className="text-[11px] font-display font-bold text-indigo-900 hover:underline">
                  Analyze Methodology →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

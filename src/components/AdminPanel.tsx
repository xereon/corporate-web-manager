import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, LayoutDashboard, FileText, Settings2, Plus, Edit, Trash2, 
  Eye, RefreshCw, Key, LogOut, CheckCircle2, FileJson, Sparkles, BookOpen, 
  CornerDownRight, Globe, Save, Info, KeyRound, AlertTriangle
} from 'lucide-react';
import { SiteContent, BlogPost } from '../types';

interface AdminPanelProps {
  siteContent: SiteContent;
  onUpdateSiteContent: (updated: SiteContent) => void;
  blogPosts: BlogPost[];
  onAddPost: (newPost: BlogPost) => void;
  onUpdatePost: (updatedPost: BlogPost) => void;
  onDeletePost: (postId: string) => void;
  onResetToDefaults: () => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (loggedIn: boolean) => void;
}

export default function AdminPanel({
  siteContent,
  onUpdateSiteContent,
  blogPosts,
  onAddPost,
  onUpdatePost,
  onDeletePost,
  onResetToDefaults,
  isAdminLoggedIn,
  setIsAdminLoggedIn
}: AdminPanelProps) {
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'insights' | 'pages' | 'blog' | 'settings'>('insights');
  const [activePageEditor, setActivePageEditor] = useState<'home' | 'about' | 'services' | 'contact'>('home');
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  // States for blog editor drawer/modal
  const [isBlogEditorOpen, setIsBlogEditorOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editBlogTitle, setEditBlogTitle] = useState('');
  const [editBlogCategory, setEditBlogCategory] = useState('Architecture');
  const [editBlogExcerpt, setEditBlogExcerpt] = useState('');
  const [editBlogContent, setEditBlogContent] = useState('');
  const [editBlogCoverImage, setEditBlogCoverImage] = useState('');
  const [editBlogStatus, setEditBlogStatus] = useState<'draft' | 'published'>('published');
  
  // Custom AI Generator state inside Blog editor
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  // ----------------------------------------------------
  // LOGIC & ACCESS CODES
  // ----------------------------------------------------
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin' || passcode === 'admin123') {
      setIsAdminLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Administrator Passcode. Try: admin');
    }
  };

  const triggerSaveNotification = (message: string) => {
    setSaveBanner(message);
    setTimeout(() => setSaveBanner(null), 3000);
  };

  // ----------------------------------------------------
  // PAGE EDITORS HANDLERS
  // ----------------------------------------------------
  // Localized state for editing Home Page Fields
  const [homeFields, setHomeFields] = useState(siteContent.home);
  const handleSaveHome = () => {
    onUpdateSiteContent({ ...siteContent, home: homeFields });
    triggerSaveNotification('Home page content updated live!');
  };

  // Localized state for editing About Page Fields
  const [aboutFields, setAboutFields] = useState(siteContent.about);
  const handleSaveAbout = () => {
    onUpdateSiteContent({ ...siteContent, about: aboutFields });
    triggerSaveNotification('About page content updated live!');
  };

  // Localized state for editing Services Page Fields
  const [servicesFields, setServicesFields] = useState(siteContent.services);
  const handleSaveServices = () => {
    onUpdateSiteContent({ ...siteContent, services: servicesFields });
    triggerSaveNotification('Services page content updated live!');
  };

  // Localized state for editing Contact Page Fields
  const [contactFields, setContactFields] = useState(siteContent.contact);
  const handleSaveContact = () => {
    onUpdateSiteContent({ ...siteContent, contact: contactFields });
    triggerSaveNotification('Contact page coordinates updated live!');
  };

  // ----------------------------------------------------
  // BLOG PUBLISHER CRUD HANDLERS
  // ----------------------------------------------------
  const handleOpenNewPost = () => {
    setEditingPostId(null);
    setEditBlogTitle('');
    setEditBlogCategory('Architecture');
    setEditBlogExcerpt('');
    setEditBlogContent('');
    setEditBlogCoverImage('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800');
    setEditBlogStatus('published');
    setIsBlogEditorOpen(true);
  };

  const handleOpenEditPost = (post: BlogPost) => {
    setEditingPostId(post.id);
    setEditBlogTitle(post.title);
    setEditBlogCategory(post.category);
    setEditBlogExcerpt(post.excerpt);
    setEditBlogContent(post.content);
    setEditBlogCoverImage(post.coverImage);
    setEditBlogStatus(post.status);
    setIsBlogEditorOpen(true);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editBlogTitle.trim()) return;

    const slug = editBlogTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (editingPostId) {
      // Edit existing
      const original = blogPosts.find(p => p.id === editingPostId);
      const updated: BlogPost = {
        id: editingPostId,
        title: editBlogTitle,
        slug,
        excerpt: editBlogExcerpt || 'New research monographs published by Vanguard.',
        content: editBlogContent || '# New Article\n\nArticle draft content.',
        category: editBlogCategory,
        author: original?.author || {
          name: "Vanguard Team",
          role: "Principal Officer",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
        },
        status: editBlogStatus,
        date: original?.date || new Date().toISOString().split('T')[0],
        coverImage: editBlogCoverImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
        readTime: `${Math.max(2, Math.ceil(editBlogContent.split(' ').length / 150))} min read`,
        likes: original?.likes || 0
      };
      onUpdatePost(updated);
      triggerSaveNotification('Blog monograph updated successfully.');
    } else {
      // Create new
      const newPost: BlogPost = {
        id: `post_${Date.now()}`,
        title: editBlogTitle,
        slug,
        excerpt: editBlogExcerpt || 'Research advisory published directly to portal.',
        content: editBlogContent || '# ' + editBlogTitle + '\n\nAdd content here...',
        category: editBlogCategory,
        author: {
          name: "Senior Strategist",
          role: "Portal Advisory Desk",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
        },
        status: editBlogStatus,
        date: new Date().toISOString().split('T')[0],
        coverImage: editBlogCoverImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
        readTime: `${Math.max(2, Math.ceil(editBlogContent.split(' ').length / 150))} min read`,
        likes: 0
      };
      onAddPost(newPost);
      triggerSaveNotification('New monograph publish successful.');
    }

    setIsBlogEditorOpen(false);
  };

  const handleTogglePostStatus = (post: BlogPost) => {
    const updated: BlogPost = {
      ...post,
      status: post.status === 'published' ? 'draft' : 'published'
    };
    onUpdatePost(updated);
    triggerSaveNotification(`Monograph shifted to: ${updated.status.toUpperCase()}`);
  };

  // ----------------------------------------------------
  // OFFLINE HEURISTICS COPYWRITER GENERATOR (MOCK AI CO-PILOT)
  // ----------------------------------------------------
  const handleAutoGeneratePost = () => {
    if (!editBlogTitle.trim()) {
      alert('Please enter a dynamic blog title first for the AI Copriter to write on.');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      // Professional corporate copy generated dynamically based on the title!
      const generatedExcerpt = `An in-depth analysis on the systematic risks and operational framework around "${editBlogTitle}" in modern high-density corporate environments.`;
      
      const generatedMarkdown = `# ${editBlogTitle}\n\nIn the current fiscal landscape, addressing **${editBlogTitle}** is no longer an optional task. Large enterprise systems must align technical scalability with boardroom accountability. Let's analyze the core architecture of this strategy.\n\n### Strategic Implementation Matrix\n\n1. **Quantitative Risk Shielding**: Every platform node requires predictive load isolation to protect transactional data systems from sudden overhead spikes.\n2. **Intellectual Sovereignty**: Deploying local offline synchronization buffers allows developers to scale services securely across global infrastructure centers.\n3. **Relentless Operations**: We must replace outdated manual deployment parameters with automatic system blueprints to guarantee 99.997% delivery parity.\n\n### Future Trajectory & Executive Summary\n\nMoving forward, partners should inspect their structural borders. We recently advised an institutional client in this category and **mitigated 35% of memory leakage** within 14 business days. The key remains structural precision, meticulous reviews, and a refusal to build short-term hacks.\n\n---\n*Authored by Vanguard Strategic Intelligence Desk.*`;

      setEditBlogExcerpt(generatedExcerpt);
      setEditBlogContent(generatedMarkdown);
      setIsGenerating(false);
      triggerSaveNotification('Vanguard AI Copywriter successfully drafted article!');
    }, 1200);
  };

  // ----------------------------------------------------
  // SIDE PANEL LOGIN SHIELD
  // ----------------------------------------------------
  if (!isAdminLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-6 py-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl relative"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white mb-6">
            <KeyRound className="h-6 w-6" />
          </div>
          
          <h1 className="text-center font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Secure CMS Administrator Gate
          </h1>
          <p className="mt-2 text-center font-sans text-xs text-slate-500 leading-relaxed">
            Welcome to the Vanguard Enterprise CMS. Enter your access code to unlock live content editing and blog monograph publishing.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="block font-mono text-[9px] font-extrabold tracking-widest text-slate-400 uppercase mb-2">Portal Access Code</label>
              <input
                type="password"
                placeholder="Enter admin code"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                className="block w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 px-3.5 font-sans text-sm text-slate-900 focus:border-slate-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-550 shadow-inner text-center font-mono tracking-widest"
              />
            </div>

            {loginError && (
              <p className="text-center font-sans text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-100 rounded-lg p-2.5 animate-pulse">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 rounded-lg bg-slate-950 hover:bg-slate-850 px-4 py-3 font-display text-xs font-bold text-white shadow-md cursor-pointer transition-colors"
            >
              <span>Unlock Admin Controls</span>
            </button>
          </form>

          {/* Quick instructions box inside preview sandbox */}
          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <span className="font-mono text-[9px] text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/50 font-bold uppercase inline-block">
              PREVIEW ACCESS KEY: admin
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  // ----------------------------------------------------
  // CMS HOME DASHBOARD LAYOUT
  // ----------------------------------------------------
  const publishedCount = blogPosts.filter(p => p.status === 'published').length;
  const draftCount = blogPosts.filter(p => p.status === 'draft').length;

  return (
    <div className="bg-slate-100 min-h-screen pb-16">
      
      {/* Banner live save notices */}
      <AnimatePresence>
        {saveBanner && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 text-emerald-100 px-5 py-2.5 rounded-full border border-emerald-800 text-xs font-semibold shadow-2xl flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{saveBanner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-6 py-8">
        
        {/* Secondary Admin header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="font-display text-2xl font-black text-slate-950">CMS Portal Administrator</h1>
            </div>
            <p className="font-sans text-xs text-slate-500">
              Live edit your Swiss corporate landing pages and write blog publications safely under standard storage sync.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onResetToDefaults}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-sans text-xs text-slate-600 hover:bg-slate-50 hover:text-slate-950 cursor-pointer"
              title="Reset Database to default pre-seeded coordinates."
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Default Database</span>
            </button>

            <button
              onClick={() => setIsAdminLoggedIn(false)}
              className="flex items-center gap-1.5 rounded-lg bg-orange-50 border border-orange-200 px-3 py-1.5 font-sans text-xs font-bold text-orange-700 hover:bg-orange-100 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock Controls</span>
            </button>
          </div>
        </div>

        {/* CMS Sub-navigation tab headers */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 mb-8 pb-3 bg-white p-1 rounded-xl shadow-xs">
          <button
            onClick={() => setActiveSubTab('insights')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-sans text-xs font-bold tracking-wide transition-all duration-150 cursor-pointer ${
              activeSubTab === 'insights'
                ? 'bg-slate-950 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard Metrics</span>
          </button>
          <button
            onClick={() => setActiveSubTab('pages')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-sans text-xs font-bold tracking-wide transition-all duration-150 cursor-pointer ${
              activeSubTab === 'pages'
                ? 'bg-slate-950 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <Settings2 className="h-4 w-4" />
            <span>Edit Web Pages</span>
          </button>
          <button
            onClick={() => setActiveSubTab('blog')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-sans text-xs font-bold tracking-wide transition-all duration-150 cursor-pointer ${
              activeSubTab === 'blog'
                ? 'bg-slate-950 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Manage Blog & News</span>
          </button>
          <button
            onClick={() => setActiveSubTab('settings')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-sans text-xs font-bold tracking-wide transition-all duration-150 cursor-pointer ${
              activeSubTab === 'settings'
                ? 'bg-slate-950 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <Globe className="h-4 w-4" />
            <span>CMS Database coordinates</span>
          </button>
        </div>

        {/* Tab 1: Dashboard Insights */}
        {activeSubTab === 'insights' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="font-mono text-[9px] font-black uppercase text-slate-400">Total Blog Posts</div>
                <div className="mt-2 font-display text-2xl font-bold text-slate-950">{blogPosts.length}</div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                  <span>{publishedCount} Published</span>
                  <span>{draftCount} Drafts</span>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="font-mono text-[9px] font-black uppercase text-slate-400">Main Pages Controlled</div>
                <div className="mt-2 font-display text-2xl font-bold text-slate-950">4 Pages</div>
                <div className="mt-1 text-[10px] text-emerald-600 font-semibold uppercase">100% Sync Online</div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="font-mono text-[9px] font-black uppercase text-slate-400">System Engagement rating</div>
                <div className="mt-2 font-display text-2xl font-bold text-slate-950">99.997%</div>
                <div className="mt-1 text-[10px] text-slate-500">SLA Grade Target</div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="font-mono text-[9px] font-black uppercase text-slate-400">Sub-records Edits</div>
                <div className="mt-2 font-display text-2xl font-bold text-slate-950">Active</div>
                <div className="mt-1 text-[10px] text-slate-550 italic">Storage: Local Host</div>
              </div>
            </div>

            {/* Quick guide card */}
            <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="font-mono text-[9px] font-extrabold tracking-widest text-slate-350 uppercase">LIVE PREVIEW INTEGRITY</span>
                <h3 className="mt-2 font-display text-xl font-bold">Writers and Editors Dashboard</h3>
                <p className="mt-2 font-sans text-xs text-slate-300 max-w-xl">
                  Any changes you save within these pages will be immediately stored in local storage and synched. Switch tabs to the live site above (Home/Services/Articles/About/Contact) to preview your pristine layouts.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('pages')}
                className="flex items-center gap-1 bg-white hover:bg-slate-50 text-slate-950 font-display text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm shrink-0 cursor-pointer"
              >
                <span>Edit Pages Now</span>
                <CornerDownRight className="h-3 w-3 text-slate-950" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Edit Pages Content (All Site Pages are fully editable here) */}
        {activeSubTab === 'pages' && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            
            {/* Horizontal page editor filter sub tabs */}
            <div className="flex bg-slate-50 border-b border-slate-200 overflow-x-auto">
              {(['home', 'about', 'services', 'contact'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => setActivePageEditor(page)}
                  className={`px-5 py-3.5 font-display text-xs font-bold tracking-wide border-r border-slate-200 transition-colors uppercase shrink-0 cursor-pointer ${
                    activePageEditor === page
                      ? 'bg-white text-slate-950 font-bold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  {page} page CMS
                </button>
              ))}
            </div>

            {/* Sub content page view editors details */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Home Page Editorial Fields */}
              {activePageEditor === 'home' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Hero Title Area</label>
                      <input
                        type="text"
                        value={homeFields.heroTitle}
                        onChange={(e) => setHomeFields({ ...homeFields, heroTitle: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Hero Subtitle</label>
                      <textarea
                        rows={3}
                        value={homeFields.heroSubtitle}
                        onChange={(e) => setHomeFields({ ...homeFields, heroSubtitle: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Hero Cta Button Label</label>
                        <input
                          type="text"
                          value={homeFields.heroCtaText}
                          onChange={(e) => setHomeFields({ ...homeFields, heroCtaText: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Trusted Logos Segment</label>
                        <input
                          type="text"
                          value={homeFields.trustedByTitle}
                          onChange={(e) => setHomeFields({ ...homeFields, trustedByTitle: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={handleSaveHome}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 font-display text-xs font-bold text-white shadow-sm hover:bg-slate-850 cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save Home Page Changes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* About Page Editorial Fields */}
              {activePageEditor === 'about' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">About Corporate Header</label>
                        <input
                          type="text"
                          value={aboutFields.title}
                          onChange={(e) => setAboutFields({ ...aboutFields, title: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">About Section Subtitle</label>
                        <input
                          type="text"
                          value={aboutFields.subtitle}
                          onChange={(e) => setAboutFields({ ...aboutFields, subtitle: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Our Narrative History Text</label>
                      <textarea
                        rows={6}
                        value={aboutFields.ourStory}
                        onChange={(e) => setAboutFields({ ...aboutFields, ourStory: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white resize-y"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Mission Statement Banner Title</label>
                        <input
                          type="text"
                          value={aboutFields.missionTitle}
                          onChange={(e) => setAboutFields({ ...aboutFields, missionTitle: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Mission Paragraph Statement</label>
                        <input
                          type="text"
                          value={aboutFields.missionText}
                          onChange={(e) => setAboutFields({ ...aboutFields, missionText: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={handleSaveAbout}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 font-display text-xs font-bold text-white shadow-sm hover:bg-slate-850 cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save About Page Changes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Services Page Editorial Fields */}
              {activePageEditor === 'services' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Services Header</label>
                        <input
                          type="text"
                          value={servicesFields.title}
                          onChange={(e) => setServicesFields({ ...servicesFields, title: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Services Section Subtitle</label>
                        <input
                          type="text"
                          value={servicesFields.subtitle}
                          onChange={(e) => setServicesFields({ ...servicesFields, subtitle: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Core Practices Introduction Segment</label>
                      <textarea
                        rows={3}
                        value={servicesFields.introText}
                        onChange={(e) => setServicesFields({ ...servicesFields, introText: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Consultation Banner Header</label>
                        <input
                          type="text"
                          value={servicesFields.consultationTitle}
                          onChange={(e) => setServicesFields({ ...servicesFields, consultationTitle: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Action Button Cta</label>
                        <input
                          type="text"
                          value={servicesFields.consultationCta}
                          onChange={(e) => setServicesFields({ ...servicesFields, consultationCta: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={handleSaveServices}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 font-display text-xs font-bold text-white shadow-sm hover:bg-slate-850 cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save Services Changes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Contact Page Editorial Fields */}
              {activePageEditor === 'contact' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Main Administrative Email</label>
                        <input
                          type="email"
                          value={contactFields.email}
                          onChange={(e) => setContactFields({ ...contactFields, email: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Desk Phone</label>
                        <input
                          type="text"
                          value={contactFields.phone}
                          onChange={(e) => setContactFields({ ...contactFields, phone: e.target.value })}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Main Headquarters Address Location</label>
                      <input
                        type="text"
                        value={contactFields.address}
                        onChange={(e) => setContactFields({ ...contactFields, address: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Office Standard Opening Hours</label>
                      <input
                        type="text"
                        value={contactFields.officeHours}
                        onChange={(e) => setContactFields({ ...contactFields, officeHours: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Emergency SRE Retention Pager Notes</label>
                      <textarea
                        rows={3}
                        value={contactFields.supportHelp}
                        onChange={(e) => setContactFields({ ...contactFields, supportHelp: e.target.value })}
                        className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs bg-slate-50 focus:bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={handleSaveContact}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 font-display text-xs font-bold text-white shadow-sm hover:bg-slate-850 cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save Coordinates</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Tab 3: Manage Blogs Editorial List (Publish, Draft/Toggle, Update, Delete) */}
        {activeSubTab === 'blog' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm overflow-hidden">
            
            {/* Header and New Post Trigger */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5">
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">Active Research Blog Publications</h3>
                <p className="font-sans text-xs text-slate-500">Draft, edit, publish and review live post statistics.</p>
              </div>
              <button
                onClick={handleOpenNewPost}
                className="inline-flex items-center gap-1 bg-slate-950 hover:bg-slate-850 text-white font-display text-xs font-bold px-4.5 py-2.5 rounded-lg shadow-sm cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Write New Monograph</span>
              </button>
            </div>

            {/* List all blog posts as neat management rows */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs whitespace-nowrap min-w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 font-mono text-[9px] uppercase tracking-wider text-slate-450 font-bold">
                    <th className="py-3 px-4">Post Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Status & Action</th>
                    <th className="py-3 px-4">Metrics</th>
                    <th className="py-3 px-4 text-right">Settings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans text-xs text-slate-600">
                  {blogPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/50">
                      <td className="py-4 px-4 font-semibold text-slate-950 truncate max-w-xs sm:max-w-md">
                        {post.title}
                      </td>
                      <td className="py-4 px-4 font-mono text-[10px]">
                        {post.category}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleTogglePostStatus(post)}
                          className={`rounded-full px-2.5 py-1 text-[9px] font-mono font-black uppercase text-center border cursor-pointer ${
                            post.status === 'published'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-amber-55/60 border-amber-300 text-amber-900'
                          }`}
                          title="Click to flip status"
                        >
                          {post.status}
                        </button>
                      </td>
                      <td className="py-4 px-4 font-mono text-[11px]">
                        {post.likes} Likes
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex gap-2.5 justify-end">
                          <button
                            onClick={() => handleOpenEditPost(post)}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 bg-white hover:bg-slate-50 cursor-pointer"
                            title="Edit monograph details"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onDeletePost(post.id)}
                            className="p-1.5 rounded-lg border border-red-100 text-red-650 hover:bg-red-50 bg-white cursor-pointer"
                            title="Delete monograph"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Drawer: Create / Edit Blog Posts */}
            <AnimatePresence>
              {isBlogEditorOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                  >
                    
                    {/* Drawer Title */}
                    <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                      <h4 className="font-display text-sm font-bold text-slate-950 flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-indigo-900" />
                        <span>{editingPostId ? 'Edit Article Monograph' : 'Publish New Technical Monograph'}</span>
                      </h4>
                      <button
                        onClick={() => setIsBlogEditorOpen(false)}
                        className="text-slate-400 hover:text-slate-950 font-sans text-xs cursor-pointer border border-slate-200 bg-white rounded-md px-2 py-1"
                      >
                        Cancel
                      </button>
                    </div>

                    {/* Infinite scroll form body */}
                    <form onSubmit={handleSavePost} className="p-6 space-y-4 overflow-y-auto flex-1">
                      
                      {/* Generative Copywriter Tool inside Drawer */}
                      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 p-4 rounded-xl mb-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h5 className="font-display text-xs font-bold text-amber-950 flex items-center gap-1">
                              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                              <span>Vanguard Copywriter AI (Pre-seeded Model)</span>
                            </h5>
                            <p className="font-sans text-[11px] leading-relaxed text-slate-650">
                              Write your headline above, then click generate. Our professional engine formats high-density bento bullet-points, bold outlines, and safe compliance prose instantly. Let's make content creation seamless!
                            </p>
                          </div>
                          
                          <button
                            type="button"
                            disabled={isGenerating || !editBlogTitle.trim()}
                            onClick={handleAutoGeneratePost}
                            className={`flex justify-center items-center gap-1 px-4 py-2 font-display text-[10px] font-bold rounded-lg border cursor-pointer shrink-0 transition-colors ${
                              !editBlogTitle.trim()
                                ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                : isGenerating
                                ? 'bg-amber-100 border-amber-300 text-amber-700 animate-pulse'
                                : 'bg-slate-950 border-slate-950 text-white hover:bg-slate-850'
                            }`}
                          >
                            <span>{isGenerating ? 'Drafting...' : 'Generate Monograph Draft'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Article Headline Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Scaling Decoupled Systems with Event Sourced Storage"
                            value={editBlogTitle}
                            onChange={(e) => setEditBlogTitle(e.target.value)}
                            required
                            className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white bg-slate-50"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Focus Area Category</label>
                            <select
                              value={editBlogCategory}
                              onChange={(e) => setEditBlogCategory(e.target.value)}
                              className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                            >
                              <option value="Architecture">Architecture</option>
                              <option value="Advisory">Advisory</option>
                              <option value="Engineering">Engineering</option>
                              <option value="Operations">Operations</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Monograph Status</label>
                            <select
                              value={editBlogStatus}
                              onChange={(e) => setEditBlogStatus(e.target.value as any)}
                              className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                            >
                              <option value="published">Published Live</option>
                              <option value="draft">Draft Monograph</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Monograph Image / Banner URL</label>
                          <input
                            type="text"
                            placeholder="Image Url"
                            value={editBlogCoverImage}
                            onChange={(e) => setEditBlogCoverImage(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs text-slate-900 focus:outline-none bg-slate-50"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Short Excerpt / Summary</label>
                          <textarea
                            rows={2}
                            placeholder="Provide a quick scannable summary for readers on the listings map."
                            value={editBlogExcerpt}
                            onChange={(e) => setEditBlogExcerpt(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 p-2.5 font-sans text-xs text-slate-900 focus:outline-none bg-slate-50 resize-none"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Detailed Article Post Content (Supports Markdown headers & lists)</label>
                          <textarea
                            rows={8}
                            placeholder="# Introduction Title \n\nAdd paragraphs here..."
                            value={editBlogContent}
                            onChange={(e) => setEditBlogContent(e.target.value)}
                            required
                            className="block w-full rounded-lg border border-slate-200 p-2.5 font-mono text-xs text-slate-900 focus:outline-none bg-slate-50 resize-y"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setIsBlogEditorOpen(false)}
                          className="rounded-lg border border-slate-200 px-4 py-2 font-display text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="rounded-lg bg-slate-950 hover:bg-slate-850 px-5 py-2 font-display text-xs font-bold text-white shadow-sm cursor-pointer"
                        >
                          {editingPostId ? 'Update Monograph' : 'Publish Monograph'}
                        </button>
                      </div>

                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* Tab 4: Raw DB Backup Coordinates (Saves to state/database representations) */}
        {activeSubTab === 'settings' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* Database json representation widget */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                <FileJson className="h-5 w-5 text-indigo-900" />
                <span>CMS Database JSON payload</span>
              </h3>
              <p className="mt-1 font-sans text-xs text-slate-500">Below is the complete serializable state of all client-editable pages content.</p>
              
              <div className="mt-4 p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-[10px] h-64 overflow-y-auto shadow-inner select-all border border-slate-900">
                <pre>{JSON.stringify(siteContent, null, 2)}</pre>
              </div>
            </div>

            {/* Quick backup instruction card */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                  <Settings2 className="h-5 w-5 text-indigo-900" />
                  <span>Sovereign Storage Standard</span>
                </h3>
                <p className="mt-2 font-sans text-xs text-slate-650 leading-relaxed">
                  Vanguard believes in complete absolute client sovereignty. Unlike proprietary-bound third party database providers that lock your content behind recurring subscriptions, our CMS runs on a high-throughput synchronized serializable JSON layer.
                </p>
                
                <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 flex gap-3 text-xs text-slate-600">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-slate-500 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">Backup Recovery coordinates:</span>
                    Changes made directly here are preserved in your client local host. If you reset, preset configurations are automatically re-seeded.
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={onResetToDefaults}
                  className="rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2 font-display text-xs font-semibold text-slate-700 cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Reset Content default</span>
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

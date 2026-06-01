/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Sparkles, CornerDownRight } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import AdminPanel from './components/AdminPanel';

import { DEFAULT_SITE_CONTENT, DEFAULT_BLOG_POSTS } from './data';
import { SiteContent, BlogPost } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // Login standard
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Database states
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(DEFAULT_BLOG_POSTS);

  // Load from local storage
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('vanguard_site_content');
      if (storedTheme) {
        setSiteContent(JSON.parse(storedTheme));
      }
      const storedPosts = localStorage.getItem('vanguard_blog_posts');
      if (storedPosts) {
        setBlogPosts(JSON.parse(storedPosts));
      }
      const loggedInStatus = localStorage.getItem('vanguard_admin_logged');
      if (loggedInStatus === 'true') {
        setIsAdminLoggedIn(true);
      }
    } catch (e) {
      console.error('Error hydrating storage data database:', e);
    }
  }, []);

  // Sync back to local storage
  const handleUpdateSiteContent = (updated: SiteContent) => {
    setSiteContent(updated);
    localStorage.setItem('vanguard_site_content', JSON.stringify(updated));
  };

  const handleUpdateBlogPosts = (updatedPosts: BlogPost[]) => {
    setBlogPosts(updatedPosts);
    localStorage.setItem('vanguard_blog_posts', JSON.stringify(updatedPosts));
  };

  // Safe tracking of login state
  useEffect(() => {
    localStorage.setItem('vanguard_admin_logged', String(isAdminLoggedIn));
  }, [isAdminLoggedIn]);

  // Handle addition, editing, or deleting posts
  const handleAddBlogPost = (newPost: BlogPost) => {
    const updated = [newPost, ...blogPosts];
    handleUpdateBlogPosts(updated);
  };

  const handleUpdateBlogPost = (updatedPost: BlogPost) => {
    const updated = blogPosts.map(p => p.id === updatedPost.id ? updatedPost : p);
    handleUpdateBlogPosts(updated);
    
    // Also update selected post view live
    if (selectedPost && selectedPost.id === updatedPost.id) {
      setSelectedPost(updatedPost);
    }
  };

  const handleDeleteBlogPost = (postId: string) => {
    const updated = blogPosts.filter(p => p.id !== postId);
    handleUpdateBlogPosts(updated);
    
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(null);
    }
  };

  const handleLikePost = (postId: string) => {
    const updated = blogPosts.map(p => {
      if (p.id === postId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    handleUpdateBlogPosts(updated);

    // Also sync selected post state
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost({ ...selectedPost, likes: selectedPost.likes + 1 });
    }
  };

  const handleResetToDefaults = () => {
    if (confirm('Are you sure you want to revert all custom page updates and published blogs to standard defaults?')) {
      setSiteContent(DEFAULT_SITE_CONTENT);
      setBlogPosts(DEFAULT_BLOG_POSTS);
      setSelectedPost(null);
      localStorage.removeItem('vanguard_site_content');
      localStorage.removeItem('vanguard_blog_posts');
      alert('Vanguard portal restored to pristine defaults!');
    }
  };

  // View Router Switcher
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            content={siteContent.home}
            latestPosts={blogPosts}
            setActiveTab={setActiveTab}
            setSelectedPost={setSelectedPost}
          />
        );
      case 'services':
        return (
          <ServicesView
            content={siteContent.services}
            setActiveTab={setActiveTab}
          />
        );
      case 'blog':
        return (
          <BlogView
            posts={blogPosts}
            selectedPost={selectedPost}
            setSelectedPost={setSelectedPost}
            onLikePost={handleLikePost}
          />
        );
      case 'about':
        return (
          <AboutView
            content={siteContent.about}
            setActiveTab={setActiveTab}
          />
        );
      case 'contact':
        return (
          <ContactView
            content={siteContent.contact}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            siteContent={siteContent}
            onUpdateSiteContent={handleUpdateSiteContent}
            blogPosts={blogPosts}
            onAddPost={handleAddBlogPost}
            onUpdatePost={handleUpdateBlogPost}
            onDeletePost={handleDeleteBlogPost}
            onResetToDefaults={handleResetToDefaults}
            isAdminLoggedIn={isAdminLoggedIn}
            setIsAdminLoggedIn={setIsAdminLoggedIn}
          />
        );
      default:
        return (
          <HomeView
            content={siteContent.home}
            latestPosts={blogPosts}
            setActiveTab={setActiveTab}
            setSelectedPost={setSelectedPost}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-800 selection:bg-slate-900 selection:text-white">
      {/* Sticky, Glass Navigation */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // Auto-collapse monograph readers when changing tabs
          if (tab !== 'blog') setSelectedPost(null);
        }} 
        isAdminLoggedIn={isAdminLoggedIn} 
      />

      {/* Main Container Core with transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate footer details */}
      <Footer contactData={siteContent.contact} setActiveTab={setActiveTab} />

      {/* Sandbox Administrator Quick Assistant Floating Helper Bar */}
      {!isAdminLoggedIn && activeTab !== 'admin' && (
        <div className="fixed bottom-4 right-4 z-50">
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/95 backdrop-blur-md p-3.5 pr-5 shadow-xl shadow-slate-900/10 cursor-pointer group"
            onClick={() => setActiveTab('admin')}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white font-semibold">
              <ShieldCheck className="h-4.5 w-4.5 text-amber-400" />
            </div>
            <div>
              <div className="font-display text-[11px] font-bold text-slate-900 leading-tight flex items-center gap-1">
                <span>Enterprise Content CMS Sandbox</span>
                <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" />
              </div>
              <p className="font-sans text-[10px] text-slate-500 leading-tight mt-0.5">
                Click here or go to <strong className="font-semibold text-slate-700">Admin Login</strong> (Passcode: <code className="font-mono text-amber-700 bg-amber-100/50 px-1 rounded font-bold">admin</code>) to edit pages dynamic texts & write monographs!
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

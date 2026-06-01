import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Calendar, Clock, Heart, ArrowLeft, ArrowUpRight, Share2, CornerDownRight, 
  MessageSquare, User, Send, ThumbsUp 
} from 'lucide-react';
import { BlogPost } from '../types';

interface BlogViewProps {
  posts: BlogPost[];
  selectedPost: BlogPost | null;
  setSelectedPost: (post: BlogPost | null) => void;
  onLikePost: (postId: string) => void;
}

export default function BlogView({ posts, selectedPost, setSelectedPost, onLikePost }: BlogViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [comments, setComments] = useState<Record<string, Array<{ author: string; text: string; date: string }>>>({
    post_1: [
      { author: "Gerald Vance", text: "Outstanding system blueprint. We implemented event-sourced ledgers last quarter and decreased our AWS drift substantially.", date: "2026-05-26" }
    ],
    post_2: [
      { author: "Arthur Pendelton", text: "Evaluating the Technical Debt Margin before purchase has saved us from several catastrophic investments. Essential guide.", date: "2026-05-20" }
    ]
  });
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(posts.filter(p => p.status === 'published').map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, [posts]);

  // Filter posts based on query, category, and status=published
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const isPublished = post.status === 'published';
      return matchesSearch && matchesCategory && isPublished;
    });
  }, [posts, searchTerm, selectedCategory]);

  // Clean custom markdown-like renderer to handle titles, headers, bullet lists, bold text, and blockquotes perfectly on React 19
  const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith('# ')) {
        return <h1 key={idx} className="font-display text-2xl sm:text-3.5xl font-extrabold tracking-tight text-slate-950 mt-8 mb-4">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mt-6 mb-3">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="font-display text-base sm:text-lg font-bold text-slate-900 mt-5 mb-2">{line.replace('### ', '')}</h3>;
      }
      // Blockquotes
      if (line.startsWith('> ')) {
        return <blockquote key={idx} className="border-l-4 border-slate-900 pl-4 py-1 italic text-slate-650 my-4 bg-slate-50 font-sans text-xs sm:text-sm">{line.replace('> ', '')}</blockquote>;
      }
      // Unordered list
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const cleanContent = line.replace(/^[-*]\s+/, '');
        return (
          <ul key={idx} className="list-disc pl-5 my-1.5 font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
            <li>{cleanContent}</li>
          </ul>
        );
      }
      // Numbered list
      if (/^\d+\.\s+/.test(line)) {
        const cleanContent = line.replace(/^\d+\.\s+/, '');
        return (
          <ol key={idx} className="list-decimal pl-5 my-1.5 font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
            <li>{cleanContent}</li>
          </ol>
        );
      }
      // Empty line
      if (line.trim() === '') {
        return <div key={idx} className="h-3" />;
      }

      // Handle bold formatting `**text**` and code formatting `code`
      // A quick custom formatter that replaces **xxx** with <strong class="font-bold">xxx</strong>
      let elementContent: React.ReactNode = line;
      if (line.includes('**')) {
        const parts = line.split('**');
        elementContent = parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-extrabold text-slate-950">{part}</strong> : part);
      }

      return (
        <p key={idx} className="font-sans text-xs sm:text-sm leading-relaxed text-slate-600 mb-2">
          {elementContent}
        </p>
      );
    });
  };

  const currentComments = useMemo(() => {
    if (!selectedPost) return [];
    return comments[selectedPost.id] || [];
  }, [comments, selectedPost]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPost || !newCommentText.trim()) return;

    const author = newCommentAuthor.trim() || 'Anonymous Reader';
    const newComment = {
      author,
      text: newCommentText,
      date: new Date().toISOString().split('T')[0]
    };

    setComments(prev => ({
      ...prev,
      [selectedPost.id]: [...(prev[selectedPost.id] || []), newComment]
    }));

    setNewCommentAuthor('');
    setNewCommentText('');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          /* BLOG LIST VIEW */
          <motion.div
            key="blog-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-auto max-w-7xl px-6 py-12 lg:px-8"
          >
            {/* Header section */}
            <div className="max-w-3xl mb-12">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Publications & Monographs
              </h1>
              <p className="mt-3 font-sans text-base text-slate-600">
                Peer-reviewed research and diagnostic field guides from Vanguard strategy directors and system engineers.
              </p>
            </div>

            {/* Filter and Search Bar row */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-8 mb-10">
              {/* Category selector capsules */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 font-display text-xs font-semibold border transition-all duration-155 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-slate-950 border-slate-950 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350 hover:text-slate-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search pill */}
              <div className="relative max-w-md w-full">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Search className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search architecture logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 font-sans text-xs text-slate-900 placeholder-slate-400 focus:border-slate-400 focus:bg-white focus:ring-1 focus:ring-slate-400 focus:outline-none shadow-inner"
                />
              </div>
            </div>

            {/* Articles Grid */}
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    layoutId={`container_${post.id}`}
                    whileHover={{ y: -3 }}
                    onClick={() => setSelectedPost(post)}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md cursor-pointer transition-all duration-200"
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={post.coverImage} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-103" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-4 left-4 rounded-md bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 text-[10px] font-mono tracking-wider font-extrabold text-white uppercase">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </div>
                        <h2 className="font-display text-base font-extrabold text-slate-950 hover:text-indigo-900 transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="mt-2.5 font-sans text-xs leading-relaxed text-slate-600 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img 
                            src={post.author.avatar} 
                            alt={post.author.name} 
                            className="h-6 w-6 rounded-full object-cover border border-slate-250"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col">
                            <span className="font-sans text-[10px] font-bold text-slate-800 leading-none">{post.author.name}</span>
                            <span className="font-mono text-[8px] text-slate-400 leading-none mt-0.5">{post.author.role}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-450 hover:text-rose-600 transition-colors" onClick={(e) => { e.stopPropagation(); onLikePost(post.id); }}>
                          <Heart className={`h-3.5 w-3.5 ${post.likes > 42 ? 'fill-rose-500 text-rose-500' : ''}`} />
                          <span className="font-mono text-xs font-semibold">{post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-slate-150 rounded-2xl p-8">
                <p className="font-display text-base font-semibold text-slate-900">No matching search criteria found</p>
                <p className="mt-1 font-sans text-xs text-slate-500">Try adjusting your keywords or selecting another tactical category.</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                  className="mt-6 font-display text-xs font-semibold bg-slate-900 text-white rounded-lg px-4 py-2 hover:bg-slate-850 cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* SINGLE BLOG FULL-SCREEN MONOGRAPH READER */
          <motion.div
            key="blog-reader"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto max-w-4xl px-6 py-12 lg:px-8"
          >
            {/* Nav Back Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-sans text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950 hover:border-slate-350 transition-colors cursor-pointer mb-8 shadow-xs"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Publications</span>
            </button>

            {/* Main Article Wrap Container */}
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
              {/* Cover Banner */}
              <div className="h-72 sm:h-96 w-full overflow-hidden relative">
                <img 
                  src={selectedPost.coverImage} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 rounded-md bg-white text-slate-950 font-mono text-[10px] tracking-wider font-black px-3 py-1 uppercase shadow-sm">
                  {selectedPost.category}
                </span>
                
                {/* Visual Like Button Badge */}
                <button
                  onClick={() => onLikePost(selectedPost.id)}
                  className="absolute bottom-5 right-6 flex items-center gap-2 rounded-xl bg-slate-950/80 backdrop-blur-md px-4 py-2 hover:bg-slate-900 border border-white/20 text-white cursor-pointer active:scale-95 transition-transform"
                >
                  <ThumbsUp className="h-3.5 w-3.5 text-rose-450 fill-rose-500" />
                  <span className="font-mono text-xs font-bold">{selectedPost.likes} Likes</span>
                </button>
              </div>

              {/* Headings */}
              <div className="p-6 sm:p-10 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-4 text-slate-400 font-mono text-xs mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    {selectedPost.date}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {selectedPost.readTime}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4.5xl font-extrabold tracking-tight text-slate-950">
                  {selectedPost.title}
                </h1>

                {/* Main Author badge line */}
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <img 
                      src={selectedPost.author.avatar} 
                      alt={selectedPost.author.name} 
                      className="h-10 w-10 rounded-full object-cover border border-slate-205"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-sans text-xs font-bold text-slate-900">{selectedPost.author.name}</div>
                      <div className="font-mono text-[9px] font-bold tracking-wide uppercase text-slate-400">{selectedPost.author.role}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-450 font-mono">
                    <span>SECURITY CLASSIFICATION: CONFIDENTIAL</span>
                  </div>
                </div>
              </div>

              {/* Parsed Custom Markdown Body */}
              <div className="p-6 sm:p-10 prose prose-slate max-w-none">
                {renderMarkdown(selectedPost.content)}
              </div>

            </article>

            {/* Rich Interactive Comment Segment */}
            <div className="mt-10 rounded-2xl border border-slate-250/80 bg-white p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-base font-extrabold text-slate-950 mb-6 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-slate-400" />
                <span>Discussion & Client Clarifications ({currentComments.length})</span>
              </h3>

              {/* Rendered lists */}
              <div className="space-y-4 mb-8">
                {currentComments.length > 0 ? (
                  currentComments.map((com, cIdx) => (
                    <div key={cIdx} className="p-4 bg-slate-50/70 border border-slate-100 rounded-xl">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-2">
                        <span className="flex items-center gap-1 font-bold text-slate-800">
                          <User className="h-3 w-3 text-slate-500" />
                          {com.author}
                        </span>
                        <span>{com.date}</span>
                      </div>
                      <p className="font-sans text-xs text-slate-600 leading-relaxed">
                        {com.text}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-center font-sans text-xs py-4 text-slate-400 italic">No formal comments published yet. Be the first to start the board review.</p>
                )}
              </div>

              {/* New Comment Form */}
              <form onSubmit={handleAddComment} className="border-t border-slate-100 pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Your Name / Title</label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe, Lead Architect"
                      value={newCommentAuthor}
                      onChange={(e) => setNewCommentAuthor(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-sans text-xs text-slate-900 focus:border-slate-400 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Contribution / Question</label>
                  <textarea
                    rows={3}
                    placeholder="Provide professional notes or request further structural audits..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    required
                    className="block w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-sans text-xs text-slate-900 focus:border-slate-400 focus:outline-none resize-none"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 hover:bg-slate-850 text-white font-display text-xs font-bold tracking-wide px-4 py-2 shadow-sm cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Post Clarification Notice</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

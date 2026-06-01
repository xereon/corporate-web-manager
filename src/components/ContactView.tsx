import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Mail, Phone, Clock, FileCheck, Send, ShieldCheck, 
  HelpCircle, ChevronRight, CornerDownRight 
} from 'lucide-react';
import { ContactPageContent } from '../types';

interface ContactViewProps {
  content: ContactPageContent;
}

export default function ContactView({ content }: ContactViewProps) {
  const [name, setName] = useState('');
  const [corpName, setCorpName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('tech-audit');
  const [message, setMessage] = useState('');
  
  // Submission successes State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;

    // Generate simulated Ticket Number for elite feel
    const randomTicket = `VNG-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketNumber(randomTicket);
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setCorpName('');
    setEmail('');
    setInquiryType('tech-audit');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Contact Banner Header */}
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

      {/* Main Form & details map */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            
            {/* Left side details block */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <h3 className="font-mono text-[9px] font-bold tracking-widest text-slate-450 uppercase mb-4">HEADQUARTERS</h3>
                <div className="space-y-4 font-sans text-xs text-slate-600 leading-relaxed">
                  <div className="flex gap-3">
                    <Building2 className="h-5 w-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-950 block">San Francisco Main Office</span>
                      {content.address}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Mail className="h-5 w-5 text-slate-900 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-950 block">Desk Email</span>
                      <a href={`mailto:${content.email}`} className="hover:underline text-indigo-900 font-semibold">{content.email}</a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="h-5 w-5 text-slate-900 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-950 block">Admin Direct</span>
                      <a href={`tel:${content.phone}`} className="hover:underline">{content.phone}</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="font-mono text-[9px] font-bold tracking-widest text-slate-400 uppercase mb-3">ADMINISTRATIVE HOURS</h3>
                <div className="flex gap-3 font-sans text-xs text-slate-600">
                  <Clock className="h-5 w-5 text-slate-400 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block">General Desk Open</span>
                    {content.officeHours}
                  </div>
                </div>
                <p className="mt-4 font-sans text-[11px] leading-relaxed text-slate-550 italic">
                  {content.supportHelp}
                </p>
              </div>
            </div>

            {/* Right side contact submission panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  /* THE MAIN INQUIRY FORM */
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 sm:p-10 bg-white border border-slate-200 rounded-2xl shadow-sm"
                  >
                    <h3 className="font-display text-lg font-bold text-slate-950 mb-2">Initiate Technical Audit</h3>
                    <p className="font-sans text-xs text-slate-500 mb-8 border-b border-slate-100 pb-4">
                      Fill out the form below to initiate an executive consultation. A principal strategy strategist will review your technical profiles under complete secrecy.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Your Full Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Eleanor Vance"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Corporate Corporation Domain</label>
                          <input
                            type="text"
                            placeholder="e.g. Zenith Corp"
                            value={corpName}
                            onChange={(e) => setCorpName(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Direct Work Email</label>
                        <input
                          type="email"
                          placeholder="vance@zenith-corp.io"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Target Engagement Rail</label>
                        <select
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50"
                        >
                          <option value="tech-audit">Complimentary Architecture Security Audit (Week 0)</option>
                          <option value="pe-diligence">Private Equity Tech Acquistion Diligence Assessment</option>
                          <option value="legacy-refactor">Full Platform/Legacy Refactoring Scope Proposal</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-[9px] font-bold text-slate-500 uppercase mb-1.5">Primary Systems Challenge Description</label>
                        <textarea
                          rows={4}
                          placeholder="Detail your primary scaling difficulties, bottlenecks, or cloud drift matters..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="block w-full rounded-lg border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-slate-400 bg-slate-50 resize-none font-sans text-xs"
                        />
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="submit"
                          className="inline-flex justify-center items-center gap-2 rounded-lg bg-slate-950 hover:bg-slate-850 px-5 py-3 font-display text-xs font-bold text-white shadow-md cursor-pointer transition-colors"
                        >
                          <Send className="h-4 w-4" />
                          <span>Submit Request Coordinates</span>
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  /* SUBMISSION SUCCESS TICKETING CARD */
                  <motion.div
                    key="success-receipt"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 sm:p-12 bg-white rounded-2xl border border-emerald-200 shadow-md text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 mb-6 border border-emerald-200">
                      <ShieldCheck className="h-7 w-7" />
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-black text-slate-950">Inquiry Filed Securely</h3>
                    <p className="mt-2 font-sans text-xs text-slate-500 max-w-lg mx-auto">
                      Thank you. Your strategic inquiry was accepted by our secure database dispatch. Eleanor Thorne's chief administrator team will review your systems and initiate connection shortly.
                    </p>

                    {/* Receipt Ticket block */}
                    <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-200 max-w-sm mx-auto flex flex-col items-center gap-2 shadow-inner">
                      <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">VANGUARD DISPATCH TICKET</span>
                      <span className="font-mono text-base font-black text-slate-900 tracking-wider leading-none mt-1">{ticketNumber}</span>
                      <span className="font-sans text-[10px] text-emerald-600 font-bold uppercase mt-2 select-all flex items-center gap-1">
                        <FileCheck className="h-3 w-3" />
                        <span>Status: Logged (Level 4 Audit Queue)</span>
                      </span>
                    </div>

                    <div className="mt-10 pt-6 border-t border-slate-100 flex justify-center gap-4">
                      <button
                        onClick={handleResetForm}
                        className="rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 font-sans text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        Submit New Request
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

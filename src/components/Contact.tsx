/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check, AlertCircle } from 'lucide-react';
import { ClientInquiry } from '../types';

interface ContactProps {
  onInquirySubmitted: () => void;
}

export default function Contact({ onInquirySubmitted }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Geographic offices
  const offices = [
    {
      id: 'sf',
      city: 'NOIDA',
      address: 'SUPERNOVA ASTRALIS ',
      phone: '+91 8292829282',
      email: 'sf@rockersinnovations.com',
      coords: { x: '25%', y: '45%' },
      schedule: '08:00 - 18:00 PST'
    },
    // {
    //   id: 'detroit',
    //   city: 'Detroit Embedded Labs',
    //   address: '440 Burroughs St, Detroit, MI 48202',
    //   phone: '+1 (313) 744-0250',
    //   email: 'labs@ROCKERStech.studio',
    //   coords: { x: '75%', y: '40%' },
    //   schedule: '09:00 - 17:00 EST'
    // }
  ];

  const [activeOffice, setActiveOffice] = useState(offices[0]);

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    const generalInquiry: ClientInquiry = {
      id: `gen_${Math.random().toString(36).substring(2, 11)}`,
      clientName: name,
      companyName: company,
      email,
      projectType: 'Other',
      budgetRange: 'TBD',
      timeline: 'Flexible',
      description: `[General Inquiry] ${message}`,
      status: 'New',
      submittedAt: new Date().toISOString()
    };

    // Save to local storage list
    try {
      const existingInquiries = localStorage.getItem('ROCKERS_inquiries');
      const list = existingInquiries ? JSON.parse(existingInquiries) : [];
      list.unshift(generalInquiry);
      localStorage.setItem('ROCKERS_inquiries', JSON.stringify(list));
    } catch (err) {
      console.error("Inquiry persistence failed: ", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onInquirySubmitted();
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight mb-4">
            Connect with Our Engineering Hub
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Ready to integrate advanced data networks, cloud deployments, or custom agentic models? Drop us a line below, or click on our physical hubs to view coordinates.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Geographic Map */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Location Selector Map Block */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 relative overflow-hidden h-[240px] flex flex-col justify-between shadow-sm">
              {/* Abstract USA Grid Vector representation */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg viewBox="0 0 400 200" className="w-full h-full text-blue-500" stroke="currentColor" strokeWidth="0.5" fill="none">
                  <path d="M50,10 L350,10 M50,40 L350,40 M50,70 L350,70 M50,100 L350,100 M50,130 L350,130 M50,160 L350,160" strokeDasharray="3,3" />
                  <path d="M80,20 L80,180 M140,20 L140,180 M200,20 L200,180 M260,20 L260,180 M320,20 L320,180" strokeDasharray="3,3" />
                  <path d="M30,50 Q100,20 200,60 T370,30" strokeWidth="1" />
                </svg>
              </div>

              <div className="relative z-10">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Office Locations Map</span>
                <h4 className="font-display font-extrabold text-base text-slate-900 mt-1">Geographic Engineering Hubs</h4>
              </div>

              {/* Pin nodes on vector coordinates */}
              <div className="relative w-full h-[100px] bg-slate-50 rounded-lg border border-slate-200 overflow-hidden shadow-inner">
                {offices.map((off) => {
                  const isActive = activeOffice.id === off.id;
                  return (
                    <button
                      key={off.id}
                      onClick={() => setActiveOffice(off)}
                      id={`btn-map-pin-${off.id}`}
                      className="absolute group focus:outline-none -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer"
                      style={{ left: off.coords.x, top: off.coords.y }}
                    >
                      {/* Glow ring */}
                      <span className={`absolute -inset-2 rounded-full filter blur-[4px] transition-opacity duration-300 ${
                        isActive ? 'bg-blue-500/40 animate-ping' : 'bg-transparent'
                      }`} />
                      
                      {/* Central Core pin */}
                      <div className={`relative w-4.5 h-4.5 rounded-full flex items-center justify-center border transition-all ${
                        isActive 
                          ? 'bg-blue-600 border-blue-400 shadow-md text-white scale-110 animate-pulse-subtle'
                          : 'bg-white border-slate-300 text-slate-400 group-hover:border-slate-400'
                      }`}>
                        <MapPin className="w-2.5 h-2.5" />
                      </div>

                      {/* Micro Label */}
                      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-950 text-[8px] font-mono font-bold text-white transition-all whitespace-nowrap">
                        {off.city.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Working office footer coordinates info */}
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 font-bold mt-2">
                <span>ACTIVE: {activeOffice.city.toUpperCase()}</span>
                <span>COORD SYNC ONLINE</span>
              </div>
            </div>

            {/* Selected Office Details card */}
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4 shadow-xs" id="office-details-card">
              <div className="flex items-center space-x-2.5 text-blue-600">
                <MapPin className="w-5 h-5 shrink-0" />
                <span className="font-display font-extrabold text-base text-slate-900">{activeOffice.city}</span>
              </div>
              <p className="text-sm text-slate-650 font-medium leading-normal pl-7.5">
                {activeOffice.address}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-7.5 pt-2 text-xs font-mono text-slate-500 font-semibold">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{activeOffice.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{activeOffice.email}</span>
                </div>
                <div className="flex items-center space-x-2 col-span-2">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Hours: {activeOffice.schedule}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: General inquiry submission form */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 relative shadow-sm">
            <h3 className="font-display font-extrabold text-xl text-slate-950 tracking-tight mb-6">
              Send a General Message
            </h3>

            {isSuccess ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-900">Message Transmitted</h4>
                  <p className="text-slate-600 text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Your message has been logged in the local communications stack. An engineer will coordinate a follow-up shortly.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  id="btn-contact-success-reset"
                  className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all cursor-pointer shadow-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleGeneralSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      id="input-contact-name"
                      className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Company Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Enterprise Labs"
                      id="input-contact-company"
                      className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@enterprise.com"
                    id="input-contact-email"
                    className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Message Brief *</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="Type your question or support request here. Be as detailed as possible..."
                    id="input-contact-message"
                    className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-450 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10 resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-slate-400 font-bold">
                    <AlertCircle className="w-3.5 h-3.5 text-slate-350" />
                    <span>Fields marked * are mandatory</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || !name || !email || !message}
                    id="btn-contact-submit"
                    className="flex items-center space-x-1.5 px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                  >
                    <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

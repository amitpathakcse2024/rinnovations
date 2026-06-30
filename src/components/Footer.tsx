/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, Github, Linkedin, Settings } from 'lucide-react';

interface FooterProps {
  onOpenAdminPortal: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onOpenAdminPortal, onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-slate-50 border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Left: Brand info */}
        <div className="space-y-3.5 max-w-sm">
          <button 
            onClick={() => handleLinkClick('home')}
            className="flex items-center space-x-2 text-left focus:outline-none cursor-pointer"
            id="btn-footer-logo"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="block font-display font-extrabold text-base tracking-tight text-slate-950 leading-none">ROCKERS</span>
              <span className="block text-[8px] font-mono tracking-widest text-blue-600 font-bold mt-0.5">INNOVATIONS</span>
            </div>
          </button>
          <p className="text-xs text-slate-500 leading-normal font-medium">
            Elite custom software, high-performance data architectures, low-latency HMI panels, and autonomous agentic AI workflows engineered with pride in California, Michigan and India.
          </p>
        </div>

        {/* Middle: Menu Navigation */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-slate-500">
          <button onClick={() => handleLinkClick('home')} id="link-footer-home" className="hover:text-slate-900 transition-colors cursor-pointer">Overview</button>
          <button onClick={() => handleLinkClick('services')} id="link-footer-services" className="hover:text-slate-900 transition-colors cursor-pointer">Services</button>
          <button onClick={() => handleLinkClick('demos')} id="link-footer-demos" className="hover:text-slate-900 transition-colors cursor-pointer">Interactive Labs</button>
          <button onClick={() => handleLinkClick('estimator')} id="link-footer-estimator" className="hover:text-slate-900 transition-colors cursor-pointer">Project Estimator</button>
          <button onClick={() => handleLinkClick('careers')} id="link-footer-careers" className="hover:text-slate-900 transition-colors cursor-pointer">Careers</button>
          <button onClick={() => handleLinkClick('contact')} id="link-footer-contact" className="hover:text-slate-900 transition-colors cursor-pointer">Contact</button>
        </div>

        {/* Right: Socials & Secure Admin link */}
        <div className="flex items-center space-x-3">
          <a href="https://github.com" target="_blank" rel="noreferrer" id="link-footer-github" className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-all">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" id="link-footer-linkedin" className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-all">
            <Linkedin className="w-4 h-4" />
          </a>
          <button 
            onClick={onOpenAdminPortal} 
            id="btn-footer-admin"
            title="Rockers hub Admin Portal"
            className="p-2 rounded-lg border border-blue-200 bg-blue-50/50 hover:bg-blue-50 text-blue-600 hover:text-blue-700 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Bottom Copyright bar */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-450 font-bold">
        <span>© {currentYear} ROCKERS INNOVATIONS LLC. ALL RIGHTS RESERVED.</span>
        <span className="hover:text-slate-600 transition-all cursor-default">CRAFTED FOR DURABLE SYSTEMS PERFORMANCE</span>
      </div>
    </footer>
  );
}

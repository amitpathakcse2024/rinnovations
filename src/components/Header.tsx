/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, ChevronRight, Settings } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenProjectPlanner: () => void;
  onOpenAdminPortal: () => void;
  adminLeadsCount: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  onOpenProjectPlanner,
  onOpenAdminPortal,
  adminLeadsCount
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Overview' },
    { id: 'services', label: 'Services' },
    { id: 'demos', label: 'Interactive Labs' },
    { id: 'estimator', label: 'Project Planner' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="nexus-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3'
          : 'bg-slate-50/90 backdrop-blur-sm border-b border-slate-200/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2.5 group focus:outline-none"
          id="btn-logo"
        >
          <div className="relative w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors duration-300">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <span className="block font-display font-extrabold text-lg tracking-tight text-slate-800 leading-none">
              ROCKERS INNOVATIONS
            </span>
            <span className="block text-[8px] font-mono tracking-widest text-blue-600 uppercase leading-none mt-1">
              ENGINEERING LABS
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 bg-slate-200/50 border border-slate-200 rounded-full px-1.5 py-1" id="desktop-nav">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                id={`nav-${item.id}`}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'text-blue-700 bg-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/30'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={onOpenAdminPortal}
            id="btn-admin-portal"
            title="Nexus Hub Admin Portal"
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-200/60 transition-colors relative"
          >
            <Settings className="w-4.5 h-4.5" />
            {adminLeadsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white shadow-sm">
                {adminLeadsCount}
              </span>
            )}
          </button>
          <button
            onClick={onOpenProjectPlanner}
            id="btn-planner-cta"
            className="group px-4.5 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all duration-200 flex items-center space-x-1.5 shadow-sm"
          >
            <span>Start Project</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            onClick={onOpenAdminPortal}
            id="btn-admin-portal-mobile"
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-200/50 transition-colors relative"
          >
            <Settings className="w-4.5 h-4.5" />
            {adminLeadsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-600 text-[8px] font-bold text-white">
                {adminLeadsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="btn-mobile-menu"
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200/50 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-slate-200 shadow-lg py-4 px-4 space-y-2 animate-in fade-in slide-in-from-top-5 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              id={`nav-mobile-${item.id}`}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === item.id
                  ? 'text-blue-700 bg-blue-50 border-l-4 border-blue-600 pl-3'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenProjectPlanner();
              }}
              id="btn-planner-cta-mobile"
              className="w-full text-center py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700"
            >
              Start Project Inquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

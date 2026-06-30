/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import AgenticSimulator from './components/AgenticSimulator';
import HMISimulator from './components/HMISimulator';
import ProjectPlanner from './components/ProjectPlanner';
import Careers from './components/Careers';
import Contact from './components/Contact';
import AdminPortal from './components/AdminPortal';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminCounter, setAdminCounter] = useState(0);

  // Reload local storage counters to update notification badges
  const updateAdminCounters = () => {
    try {
      const leadsStr = localStorage.getItem('nexus_inquiries');
      const appsStr = localStorage.getItem('nexus_applications');
      const leads = leadsStr ? JSON.parse(leadsStr) : [];
      const apps = appsStr ? JSON.parse(appsStr) : [];
      setAdminCounter(leads.length + apps.length);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    updateAdminCounters();
  }, []);

  // Set up active tab highlighted synchronization on scroll
  useEffect(() => {
    const sections = ['home', 'services', 'demos', 'estimator', 'careers', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header trigger

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigateToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden select-none font-sans">
      
      {/* Premium Ambient Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProjectPlanner={() => handleNavigateToSection('estimator')}
        onOpenAdminPortal={() => setIsAdminOpen(true)}
        adminLeadsCount={adminCounter}
      />

      {/* Main Content Sections */}
      <main>
        
        {/* HERO HEADER */}
        <Hero 
          onExploreServices={() => handleNavigateToSection('services')}
          onOpenProjectPlanner={() => handleNavigateToSection('estimator')}
        />

        {/* DETAILED CAPABILITY SERVICES */}
        <Services />

        {/* INTERACTIVE DEMOS / SYSTEMS LAB */}
        <section id="demos" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Labs Intro Header */}
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">INTERACTIVE SYSTEMS LABS</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight mt-1 mb-3">
                Experience Our Technology Labs
              </h2>
              <p className="text-slate-600 text-sm">
                Interact with our mock real-time models. Review how we architecture low-latency telemetry feeds and trigger automated multi-agent AI execution runs.
              </p>
            </div>

            {/* Demos grid */}
            <div className="space-y-12">
              <AgenticSimulator />
              <HMISimulator />
            </div>

          </div>
        </section>

        {/* SCOPE ESTIMATOR & PROJECT PLANNER */}
        <ProjectPlanner onInquirySubmitted={updateAdminCounters} />

        {/* CAREER CENTER */}
        <Careers onApplicationSubmitted={updateAdminCounters} />

        {/* GENERAL CONTACT & ADDRESSES */}
        <Contact onInquirySubmitted={updateAdminCounters} />

      </main>

      {/* FOOTER BAR */}
      <Footer 
        onOpenAdminPortal={() => setIsAdminOpen(true)}
        onNavigate={handleNavigateToSection}
      />

      {/* SECURE ADMIN LEADS PANEL */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onDataChanged={updateAdminCounters}
      />

    </div>
  );
}

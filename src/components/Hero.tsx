/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Terminal, BarChart3, Cloud, Layers, Cpu, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreServices: () => void;
  onOpenProjectPlanner: () => void;
}

export default function Hero({ onExploreServices, onOpenProjectPlanner }: HeroProps) {
  const stats = [
    { value: '99.99%', label: 'Cloud Resilience', icon: Cloud, color: 'text-blue-600', bg: 'bg-blue-50' },
    { value: '250ms', label: 'Average Query Time', icon: BarChart3, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { value: '45+', label: 'SaaS Platforms Live', icon: Layers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { value: '120+', label: 'Active AI Workflows', icon: Cpu, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const badges = [
    'Agentic AI', 'HMI Systems', 'Big Data Analytics', 
    'SaaS Engineering', 'Cloud Native Architecture', 'iOS & Android'
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-36 pb-20 flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 bg-slate-50"
    >
      {/* Gentle Ambient Background Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-100/40 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-100/30 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Corporate Grid Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" 
      />

      {/* Content Layout */}
      <div className="relative max-w-5xl mx-auto text-center z-10">
        
        {/* Upper Badge */}
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200/60 px-4 py-1.5 rounded-full text-blue-700 text-xs font-bold mb-8 hover:bg-blue-100 transition-all cursor-default shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
          <span className="font-mono tracking-wider">ENTERPRISE TECH PARTNER</span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7.5xl tracking-tight text-slate-900 leading-[1.1] mb-6">
          Engineering the <span className="text-blue-600">Intelligence</span> Economy.
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-slate-600 text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-10">
          Rockers Innovations is an elite digital engineering studio. We turn custom intelligence runs, real-time analytics, and low-latency HMI panels into high-performance business leverage.
        </p>

        {/* Dynamic Tag Marquee */}
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mb-12">
          {badges.map((badge, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-semibold rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-blue-400 transition-colors"
            >
              #{badge}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <button
            onClick={onOpenProjectPlanner}
            id="hero-planner-btn"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <span>Start Project Estimator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onExploreServices}
            id="hero-explore-btn"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-lg font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm transition-all cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-slate-500" />
            <span>Explore Capabilities</span>
          </button>
        </div>

        {/* Quick Tech Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-xl border border-slate-200 bg-white/70 backdrop-blur-sm max-w-4xl mx-auto shadow-sm">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={i} 
                className="text-center p-4 rounded-lg bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-center mb-2">
                  <div className={`p-2 rounded-lg ${stat.bg}`}>
                    <IconComponent className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </div>
                <div className="font-display font-extrabold text-2xl text-slate-900 tracking-tight mb-0.5">
                  {stat.value}
                </div>
                <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-200" />
    </section>
  );
}

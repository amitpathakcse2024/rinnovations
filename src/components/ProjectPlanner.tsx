/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Sparkles, 
  Calculator, 
  BarChart3, 
  Layers, 
  Cloud, 
  Cpu, 
  Sliders, 
  Smartphone, 
  Briefcase 
} from 'lucide-react';
import { ClientInquiry } from '../types';

interface ProjectPlannerProps {
  onInquirySubmitted: () => void;
}

export default function ProjectPlanner({ onInquirySubmitted }: ProjectPlannerProps) {
  const [step, setStep] = useState(1);
  const [domain, setDomain] = useState<ClientInquiry['projectType']>('SaaS Development');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [budget, setBudget] = useState('$25,000 - $50,000');
  const [timeline, setTimeline] = useState('2 - 3 Months');
  
  // Lead details
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const domainOptions = [
    { type: 'Data Analytics' as const, label: 'Data Analytics', icon: BarChart3, desc: 'Databricks, pipelines, custom BI' },
    { type: 'SaaS Development' as const, label: 'SaaS Platform', icon: Layers, desc: 'Multi-tenant apps, Stripe engines' },
    { type: 'Cloud Architecture' as const, label: 'Cloud Architecture', icon: Cloud, desc: 'Kubernetes orchestration, serverless' },
    { type: 'Agentic AI' as const, label: 'Agentic AI Workflow', icon: Cpu, desc: 'Autonomous LLM agent networks' },
    { type: 'HMI Interface' as const, label: 'HMI Systems', icon: Sliders, desc: 'Embedded hardware consoles' },
    { type: 'Web/Mobile App' as const, label: 'Mobile Engineering', icon: Smartphone, desc: 'iOS & Android cross-platform' },
  ];

  const featureOptions: Record<ClientInquiry['projectType'], string[]> = {
    'Data Analytics': ['Real-time Streaming', 'Data Lakehouse', 'PowerBI Integration', 'Python Forecasting Models', 'Custom D3.js Charts', 'ETL Automation'],
    'SaaS Development': ['Stripe/Billing Engine', 'Multi-tenant Auth', 'Collaborative Boards', 'PDF/Report Generation', 'Custom Email Templating', 'Role-Based Access'],
    'Cloud Architecture': ['Terraform Setup', 'Kubernetes Cluster', 'Zero-Downtime CI/CD', 'Automated Penetration Tests', 'Multi-Region Failover', 'Serverless APIs'],
    'Agentic AI': ['RAG Vector Search', 'Self-Correcting Agents', 'Fine-tuned Models', 'Natural Language SQL Querying', 'Autonomous Web Agents', 'Human-in-the-loop Gateways'],
    'HMI Interface': ['Low-latency Telemetry', 'Embedded CAN Bus', 'Mechanical Toggle Simulator', 'Diagnostics Alarms', 'Offline Backup Cache', 'C++ Wrapper Module'],
    'Web/Mobile App': ['Bluetooth BLE Sync', 'SQLite Local Cache', 'Native Push Logs', 'App Store Submission', 'Offline-First Syncland', 'Social Sign-On'],
    'Other': ['Custom APIs', 'Legacy Migrations', 'Security Hardening', 'Database Tuning']
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature) 
        : [...prev, feature]
    );
  };

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email || !description) return;

    setIsSubmitting(true);

    // Build the Inquiry model
    const newInquiry: ClientInquiry = {
      id: `inq_${Math.random().toString(36).substring(2, 11)}`,
      clientName,
      companyName,
      email,
      phone,
      projectType: domain,
      budgetRange: budget,
      timeline,
      description: `Features requested: [${selectedFeatures.join(', ')}]. Project description: ${description}`,
      status: 'New',
      submittedAt: new Date().toISOString()
    };

    // Save to localStorage
    try {
      const existingInquiries = localStorage.getItem('nexus_inquiries');
      const list = existingInquiries ? JSON.parse(existingInquiries) : [];
      list.unshift(newInquiry);
      localStorage.setItem('nexus_inquiries', JSON.stringify(list));
    } catch (e) {
      console.error("Local storage submission failed: ", e);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onInquirySubmitted();
    }, 1200);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedFeatures([]);
    setClientName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setDescription('');
    setIsSuccess(false);
  };

  // Generate recommendation estimation engine
  const calculateEstimate = () => {
    let priceBase = 15000;
    let weeksBase = 4;

    if (domain === 'Agentic AI') { priceBase = 35000; weeksBase = 8; }
    else if (domain === 'HMI Interface') { priceBase = 20000; weeksBase = 10; }
    else if (domain === 'Cloud Architecture') { priceBase = 20000; weeksBase = 6; }

    const additionalCost = selectedFeatures.length * 4000;
    const additionalWeeks = Math.ceil(selectedFeatures.length * 0.7);

    const estCost = priceBase + additionalCost;
    const estWeeks = weeksBase + additionalWeeks;

    return { estCost, estWeeks };
  };

  const { estCost, estWeeks } = calculateEstimate();

  return (
    <section id="estimator" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-blue-700 text-xs font-bold mb-3 shadow-xs">
            <Calculator className="w-3.5 h-3.5" />
            <span>INTERACTIVE SCOPE CALCULATOR</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight mb-3">
            Scope & Price Estimator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Design your stack, select custom integrations, and review estimated timelines. Submit your brief to connect directly with an engineering lead.
          </p>
        </div>

        {/* Wizard Panel */}
        <div className="border border-slate-200 bg-white rounded-xl p-6 sm:p-10 relative overflow-hidden shadow-md min-h-[450px] flex flex-col justify-between">
          
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-200 text-xs font-mono">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center space-x-2">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border text-xs font-bold transition-all ${
                  step === num
                    ? 'bg-blue-600 border-blue-400 text-white shadow-md'
                    : step > num
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                      : 'bg-slate-100 border-slate-200 text-slate-450'
                }`}>
                  {step > num ? <Check className="w-3.5 h-3.5" /> : num}
                </div>
                <span className={`hidden sm:inline font-bold ${step === num ? 'text-slate-900' : 'text-slate-400'}`}>
                  {num === 1 ? 'Capability' : num === 2 ? 'Features' : num === 3 ? 'Budget & Time' : 'Brief'}
                </span>
              </div>
            ))}
          </div>

          {/* Success screen */}
          {isSuccess ? (
            <div className="text-center py-12 space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Scope Draft Submitted!</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto mt-2 leading-relaxed">
                  Thank you, <span className="font-bold text-slate-900">{clientName}</span>. Our engineering lead has received your project parameters and is reviewing your suggested stack. Expect a custom scope document within 24 business hours.
                </p>
              </div>
              <button
                onClick={resetForm}
                id="btn-planner-reset"
                className="px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-xs"
              >
                Draft Another Project Scope
              </button>
            </div>
          ) : (
            /* Active Step Display */
            <div className="flex-1">
              
              {/* Step 1: Select Domain */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
                    Select your primary project domain
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {domainOptions.map((opt) => {
                      const Icon = opt.icon;
                      const isSelected = domain === opt.type;
                      return (
                        <button
                          key={opt.type}
                          onClick={() => {
                            setDomain(opt.type);
                            setSelectedFeatures([]); // Clear feature list on change
                          }}
                          id={`btn-planner-domain-${opt.type}`}
                          className={`flex items-start text-left p-4 rounded-lg border transition-all ${
                            isSelected
                              ? 'bg-blue-50 border-blue-400 text-blue-700 shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
                          }`}
                        >
                          <div className={`p-2 rounded-lg mr-3 transition-colors ${
                            isSelected ? 'bg-blue-600 text-white animate-pulse-subtle' : 'bg-slate-200/60 text-slate-500'
                          }`}>
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <span className="block text-sm font-bold text-slate-900">{opt.label}</span>
                            <span className="block text-xs text-slate-500 mt-1 font-medium">{opt.desc}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Pick Features */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
                      Pick desired integrations & features
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Recommended features for <span className="text-blue-600 font-bold">{domain}</span></p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {featureOptions[domain]?.map((feat) => {
                      const isSelected = selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          onClick={() => toggleFeature(feat)}
                          id={`btn-planner-feature-${feat.replace(/\s+/g, '-').toLowerCase()}`}
                          className={`flex items-center justify-between text-left p-3 rounded-lg border transition-all ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-700 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs font-semibold">{feat}</span>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            isSelected ? 'bg-emerald-600 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Budget and Timelines */}
              {step === 3 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
                    Budget & Timeline expectations
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Budget Options */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Select Budget Range</label>
                      {['$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', '$100,000+'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setBudget(opt)}
                          id={`btn-planner-budget-${opt.replace(/[^0-9+]/g, '')}`}
                          className={`w-full text-left p-3.5 rounded-lg border text-xs font-bold transition-all ${
                            budget === opt
                              ? 'bg-blue-50 border-blue-400 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {/* Timeline Options */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Desired Timeline</label>
                      {['Sub-1 Month', '2 - 3 Months', '4 - 6 Months', 'Ongoing support'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setTimeline(opt)}
                          id={`btn-planner-timeline-${opt.replace(/\s+/g, '-').toLowerCase()}`}
                          className={`w-full text-left p-3.5 rounded-lg border text-xs font-bold transition-all ${
                            timeline === opt
                              ? 'bg-blue-50 border-blue-400 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Submission contact form */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-300">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
                    Tell us about your team and goals
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="John Doe"
                        id="input-planner-name"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Company Name</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Inc."
                        id="input-planner-company"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@company.com"
                        id="input-planner-email"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Phone Number</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        id="input-planner-phone"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Project Brief & Integration Goals *</label>
                    <textarea
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      placeholder="Briefly describe what you're trying to build and what problem you'd like our elite team to solve..."
                      id="input-planner-brief"
                      className="w-full bg-white border border-slate-250 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10 resize-none"
                    />
                  </div>
                </form>
              )}

              {/* Technical Scope Estimate Card - Sidebar summary inside steps 1-3 */}
              {step < 4 && (
                <div className="mt-8 p-4.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center space-x-3 text-slate-800">
                    <Briefcase className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold leading-none">Draft Engineering Recommendation</span>
                      <span className="block text-xs text-slate-700 font-semibold mt-1.5">
                        Estimated Budget: <span className="text-blue-600 font-extrabold text-sm">${estCost.toLocaleString()}</span> // <span className="text-slate-900 font-bold">{estWeeks} weeks</span> implementation timeline.
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">CALCULATED LIVE</span>
                </div>
              )}

            </div>
          )}

          {/* Bottom Action Keys */}
          {!isSuccess && (
            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={handlePrev}
                  id="btn-planner-prev"
                  className="flex items-center space-x-1 px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  onClick={handleNext}
                  id="btn-planner-next"
                  className="flex items-center space-x-1 px-5 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all cursor-pointer shadow-sm"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !clientName || !email || !description}
                  id="btn-planner-submit"
                  className="flex items-center space-x-1.5 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                >
                  <span>{isSubmitting ? 'Registering Draft...' : 'Submit Draft Scope'}</span>
                  <Check className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

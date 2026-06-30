/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Trash2, 
  TrendingUp, 
  UserCheck, 
  Inbox, 
  RefreshCw, 
  FileSpreadsheet, 
  Database,
  ExternalLink,
  DollarSign
} from 'lucide-react';
import { ClientInquiry, CareerApplication } from '../types';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataChanged: () => void;
}

export default function AdminPortal({ isOpen, onClose, onDataChanged }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<'leads' | 'applications'>('leads');
  const [leads, setLeads] = useState<ClientInquiry[]>([]);
  const [apps, setApps] = useState<CareerApplication[]>([]);

  // Reload lists on change or open
  const loadLocalData = () => {
    try {
      const storedLeads = localStorage.getItem('ROCKERS_inquiries');
      const storedApps = localStorage.getItem('ROCKERS_applications');
      setLeads(storedLeads ? JSON.parse(storedLeads) : []);
      setApps(storedApps ? JSON.parse(storedApps) : []);
    } catch (e) {
      console.error("Failed to load admin data: ", e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadLocalData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Status Change handlers
  const handleInquiryStatusChange = (id: string, newStatus: ClientInquiry['status']) => {
    const updated = leads.map((item) => item.id === id ? { ...item, status: newStatus } : item);
    setLeads(updated);
    localStorage.setItem('ROCKERS_inquiries', JSON.stringify(updated));
    onDataChanged();
  };

  const handleApplicationStatusChange = (id: string, newStatus: CareerApplication['status']) => {
    const updated = apps.map((item) => item.id === id ? { ...item, status: newStatus } : item);
    setApps(updated);
    localStorage.setItem('ROCKERS_applications', JSON.stringify(updated));
    onDataChanged();
  };

  // Deletion handlers
  const handleDeleteInquiry = (id: string) => {
    const filtered = leads.filter((item) => item.id !== id);
    setLeads(filtered);
    localStorage.setItem('ROCKERS_inquiries', JSON.stringify(filtered));
    onDataChanged();
  };

  const handleDeleteApplication = (id: string) => {
    const filtered = apps.filter((item) => item.id !== id);
    setApps(filtered);
    localStorage.setItem('ROCKERS_applications', JSON.stringify(filtered));
    onDataChanged();
  };

  // Seed sample mock leads so the user can test immediately
  const handleSeedData = () => {
    const mockLeads: ClientInquiry[] = [
      {
        id: 'inq_seed_1',
        clientName: 'Marcus Aurelius',
        companyName: 'Stoic Logistics LLC',
        email: 'marcus@stoiclogistics.com',
        phone: '+1 (512) 555-8022',
        projectType: 'Agentic AI',
        budgetRange: '$50,000 - $100,000',
        timeline: '2 - 3 Months',
        description: 'Features requested: [Self-Correcting Agents, RAG Vector Search]. Need an autonomous invoice matcher agentic chain that parses PDFs, matches ledger IDs, and flags anomalies on slack.',
        status: 'New',
        submittedAt: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: 'inq_seed_2',
        clientName: 'Elsa Johnson',
        companyName: 'Borealis Turbine Labs',
        email: 'elsa@borealis-power.io',
        phone: '+1 (206) 744-1290',
        projectType: 'HMI Interface',
        budgetRange: '$100,000+',
        timeline: '4 - 6 Months',
        description: 'Features requested: [Low-latency Telemetry, Diagnostics Alarms, Embedded CAN Bus]. Industrial control console dashboard for cold-weather hydrogen generator telemetry.',
        status: 'Contacted',
        submittedAt: new Date(Date.now() - 3600000 * 24).toISOString()
      }
    ];

    const mockApps: CareerApplication[] = [
      {
        id: 'app_seed_1',
        jobId: 'job_agentic_ai',
        jobTitle: 'Senior Agentic AI Engineer',
        fullName: 'Devon Carter',
        email: 'devon.carter@ai-craft.dev',
        phone: '+1 (310) 909-0211',
        linkedin: 'https://linkedin.com/in/devoncarter',
        portfolio: 'https://github.com/devoncarter',
        skills: ['Python', 'LangGraph', 'Gemini API', 'Docker', 'PostgreSQL'],
        coverLetter: 'Hello ROCKERS Team, I build autonomous multi-agent pipelines and have active contributions to LangChain frameworks. Looking for a high-intensity research focus.',
        resumeFileName: 'Devon_Carter_Dossier.pdf',
        status: 'Reviewing',
        appliedAt: new Date(Date.now() - 3600000 * 5).toISOString()
      }
    ];

    localStorage.setItem('ROCKERS_inquiries', JSON.stringify(mockLeads));
    localStorage.setItem('ROCKERS_applications', JSON.stringify(mockApps));
    setLeads(mockLeads);
    setApps(mockApps);
    onDataChanged();
  };

  const handleClearAll = () => {
    localStorage.removeItem('ROCKERS_inquiries');
    localStorage.removeItem('ROCKERS_applications');
    setLeads([]);
    setApps([]);
    onDataChanged();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        id="admin-portal-panel"
        className="w-full max-w-5xl h-[85vh] bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
      >
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-600">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-blue-600 tracking-widest uppercase font-bold">ROCKERS INTEGRATED CORES</span>
              <h3 className="font-display font-extrabold text-lg text-slate-900 leading-tight">ROCKERS Hub Lead & Talent Desk</h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSeedData}
              id="btn-admin-seed"
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all flex items-center space-x-1 cursor-pointer shadow-xs"
              title="Populate test data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Seed Demo Entries</span>
            </button>
            <button
              onClick={handleClearAll}
              id="btn-admin-clear"
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
              title="Purge local storage database"
            >
              Clear DB
            </button>
            <button 
              onClick={onClose}
              id="btn-admin-close"
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-900 transition-all ml-4 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dashboard Cards Stats row */}
        <div className="p-6 bg-slate-50/50 border-b border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Client Pipeline</span>
              <span className="block font-display font-black text-2xl text-slate-900 tracking-tight mt-1">{leads.length}</span>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500/10" />
          </div>
          <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Talent Pool</span>
              <span className="block font-display font-black text-2xl text-slate-900 tracking-tight mt-1">{apps.length}</span>
            </div>
            <UserCheck className="w-8 h-8 text-emerald-500/10" />
          </div>
          <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Active Bids</span>
              <span className="block font-display font-black text-2xl text-emerald-600 tracking-tight mt-1">
                ${leads.filter(l => l.budgetRange !== 'TBD').length * 45000}
              </span>
            </div>
            <DollarSign className="w-8 h-8 text-emerald-500/10" />
          </div>
          <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">System Status</span>
              <span className="block text-[10px] font-mono font-bold text-emerald-600 mt-2">● PERSISTENT</span>
            </div>
            <Database className="w-8 h-8 text-blue-500/10" />
          </div>
        </div>

        {/* Main tabs bar */}
        <div className="px-6 py-2 bg-white border-b border-slate-200 flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('leads')}
            id="tab-admin-leads"
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'leads'
                ? 'bg-blue-50 border border-blue-200 text-blue-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/50'
            }`}
          >
            Project Inquiries ({leads.length})
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            id="tab-admin-apps"
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'applications'
                ? 'bg-blue-50 border border-blue-200 text-blue-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100/50'
            }`}
          >
            Careers Talent Pool ({apps.length})
          </button>
        </div>

        {/* Data list panels */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          {activeTab === 'leads' ? (
            /* INQUIRIES LIST */
            <div className="space-y-4" id="admin-leads-list">
              {leads.length === 0 ? (
                <div className="text-center py-20 text-slate-450 italic bg-white rounded-lg border border-slate-200 flex flex-col items-center justify-center font-medium shadow-xs">
                  <Inbox className="w-8 h-8 text-slate-300 mb-2" />
                  <span>No client inquiries detected. Submit form requests on the site or click "Seed Demo Entries" above!</span>
                </div>
              ) : (
                leads.map((lead) => (
                  <div 
                    key={lead.id}
                    className="p-5 rounded-lg border border-slate-200 bg-white space-y-4 hover:border-slate-300 transition-all shadow-xs animate-in fade-in duration-250"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div>
                        <span className="text-xs font-bold font-mono text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200 mr-2.5">
                          {lead.projectType}
                        </span>
                        <span className="font-display font-black text-base text-slate-900">{lead.clientName}</span>
                        {lead.companyName && (
                          <span className="text-xs text-slate-500 font-mono font-bold ml-2">@ {lead.companyName}</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {/* Status Select Tag */}
                        <select
                          value={lead.status}
                          onChange={(e) => handleInquiryStatusChange(lead.id, e.target.value as any)}
                          id={`select-status-lead-${lead.id}`}
                          className="bg-white border border-slate-250 rounded-lg text-xs font-bold px-2.5 py-1 text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Proposal">Proposal</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <button
                          onClick={() => handleDeleteInquiry(lead.id)}
                          id={`btn-delete-lead-${lead.id}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent cursor-pointer"
                          title="Purge Entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200 font-medium">
                      {lead.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-mono text-slate-400 font-bold pt-1">
                      <span>EMAIL: <span className="text-slate-800">{lead.email}</span></span>
                      {lead.phone && <span>PHONE: <span className="text-slate-800">{lead.phone}</span></span>}
                      <span>BUDGET: <span className="text-blue-600 font-extrabold">{lead.budgetRange}</span></span>
                      <span>TIME: <span className="text-indigo-600">{lead.timeline}</span></span>
                      <span>SUBMITTED: <span className="text-slate-500">{new Date(lead.submittedAt).toLocaleString()}</span></span>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            /* CAREERS TALENT LIST */
            <div className="space-y-4" id="admin-apps-list">
              {apps.length === 0 ? (
                <div className="text-center py-20 text-slate-450 italic bg-white rounded-lg border border-slate-200 flex flex-col items-center justify-center font-medium shadow-xs">
                  <Inbox className="w-8 h-8 text-slate-300 mb-2" />
                  <span>No talent application dossiers logged. Trigger application submissions on the careers grid!</span>
                </div>
              ) : (
                apps.map((app) => (
                  <div 
                    key={app.id}
                    className="p-5 rounded-lg border border-slate-200 bg-white space-y-4 hover:border-slate-300 transition-all shadow-xs animate-in fade-in duration-250"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div>
                        <span className="text-xs font-bold font-mono text-emerald-750 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 mr-2.5">
                          {app.jobTitle}
                        </span>
                        <span className="font-display font-black text-base text-slate-900">{app.fullName}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {/* Status Select Tag */}
                        <select
                          value={app.status}
                          onChange={(e) => handleApplicationStatusChange(app.id, e.target.value as any)}
                          id={`select-status-app-${app.id}`}
                          className="bg-white border border-slate-250 rounded-lg text-xs font-bold px-2.5 py-1 text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer"
                        >
                          <option value="Received">Received</option>
                          <option value="Reviewing">Reviewing</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <button
                          onClick={() => handleDeleteApplication(app.id)}
                          id={`btn-delete-app-${app.id}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent cursor-pointer"
                          title="Purge Application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: Pitch info */}
                      <div className="space-y-1.5 text-xs">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Cover Pitch</span>
                        <p className="text-slate-650 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200 font-medium italic">
                          "{app.coverLetter || 'No cover letter supplied.'}"
                        </p>
                      </div>
                      {/* Right: Technical dossier details */}
                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1">Uploaded Resume</span>
                          <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 w-full overflow-hidden font-bold">
                            <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span className="text-xs text-slate-800 truncate">{app.resumeFileName}</span>
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Primary Skill Tokens</span>
                          <div className="flex flex-wrap gap-1">
                            {app.skills.length === 0 ? (
                               <span className="text-slate-400 italic font-mono text-[10px] font-bold">None selected</span>
                            ) : (
                              app.skills.map((s) => (
                                <span key={s} className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[9px] font-bold border border-blue-200">
                                  {s}
                                </span>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-mono text-slate-400 font-bold pt-1">
                      <span>EMAIL: <span className="text-slate-800">{app.email}</span></span>
                      {app.phone && <span>PHONE: <span className="text-slate-800">{app.phone}</span></span>}
                      {app.linkedin && (
                        <a href={app.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center space-x-0.5">
                          <span>LINKEDIN</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {app.portfolio && (
                        <a href={app.portfolio} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center space-x-0.5">
                          <span>PORTFOLIO</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      <span>APPLIED: <span className="text-slate-500">{new Date(app.appliedAt).toLocaleString()}</span></span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs font-mono text-slate-400 font-bold">
          <span>SECURE DATA LOG (LOCAL CACHE)</span>
          <span>ADMIN DESK ACTIVE</span>
        </div>

      </div>
    </div>
  );
}

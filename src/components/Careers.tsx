/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  X, 
  Upload, 
  FileText, 
  Plus, 
  Check, 
  Search,
  Users,
  Building
} from 'lucide-react';
import { JobOpening, CareerApplication } from '../types';

interface CareersProps {
  onApplicationSubmitted: () => void;
}

export default function Careers({ onApplicationSubmitted }: CareersProps) {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeJobApply, setActiveJobApply] = useState<JobOpening | null>(null);

  // Application Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const departments = ['All', 'AI & Machine Learning', 'Software Engineering', 'Data Engineering', 'Design & HMI', 'Cloud & DevOps'];

  const jobs: JobOpening[] = [
    {
      id: 'job_agentic_ai',
      title: 'Senior Agentic AI Engineer',
      department: 'AI & Machine Learning',
      location: 'San Francisco, CA / Remote',
      type: 'Full-time',
      experience: 'Senior',
      salaryRange: '$160,000 - $210,000',
      description: 'We are seeking an expert to design and deploy complex autonomous multi-agent networks using Gemini 2.5 and LangGraph. You will build self-correcting pipelines that integrate RAG, tooling APIs, and real-time environment compilation loops.',
      requirements: [
        '3+ years experience deploying production LLM architectures (RAG, Fine-tuning)',
        'Extensive coding proficiency in Python and Node.js/TypeScript',
        'Familiarity with vector storage databases (Pinecone, Chroma, pgvector)',
        'Demonstrated understanding of Agentic flow charts and planning algorithms'
      ],
      benefits: [
        'Top-tier medical, dental, and vision insurance with 100% premiums paid',
        'Home office setup allowance ($2,500 budget)',
        '401(k) matching up to 5%',
        'Annual professional development stipend ($3,000)'
      ]
    },
    {
      id: 'job_hmi_dev',
      title: 'Embedded HMI Developer (React/QML)',
      department: 'Design & HMI',
      location: 'Detroit, MI / Hybrid',
      type: 'Full-time',
      experience: 'Senior',
      salaryRange: '$130,000 - $165,000',
      description: 'Join our physical systems team to construct state-of-the-art instrument clusters, automotive control panels, and medical UI telemetry grids. You will translate designer vector layers into highly performant hardware-wrapped components.',
      requirements: [
        'Expertise in low-latency rendering on embedded WebOS or Qt platforms',
        'Strong fluency in React, TypeScript, QML, and native SVG graphics manipulation',
        'Familiarity with CAN Bus protocols and low-level serial bindings is a strong plus',
        'Commitment to pixel-perfect visual styling and micro-animation fidelity'
      ],
      benefits: [
        'Relocation assistance if needed',
        'Generous paid parental leave (16 weeks fully paid)',
        'On-site laboratory sandbox playgrounds',
        'Flexible hours & comp-time adjustments'
      ]
    },
    {
      id: 'job_saas_lead',
      title: 'Lead Fullstack SaaS Architect',
      department: 'Software Engineering',
      location: 'Remote (US/Canada)',
      type: 'Full-time',
      experience: 'Lead',
      salaryRange: '$170,000 - $220,000',
      description: 'Drive code standards and system design for our client-facing SaaS products. You will oversee secure multi-tenant structures, custom billing pipelines, real-time sync systems, and maintain sub-100ms client bundle metrics.',
      requirements: [
        '5+ years leading full-stack Node/React engineers',
        'Expert database design (PostgreSQL, Redis, schema versioning frameworks)',
        'Deep understanding of secure session tokens, OAuth standard models, and CORS sandboxing',
        'Experience integrating Stripe Billing, Webhooks, and Ledger accounting engines'
      ],
      benefits: [
        'Unlimited paid time off (minimum 3 weeks actively enforced)',
        'Stock options and performance-based project profit bonuses',
        'Comprehensive health insurance package',
        'Bi-annual company retreats (international destinations)'
      ]
    },
    {
      id: 'job_cloud_devops',
      title: 'Cloud Infrastructure & Kubernetes Engineer',
      department: 'Cloud & DevOps',
      location: 'San Francisco, CA / Hybrid',
      type: 'Full-time',
      experience: 'Mid-level',
      salaryRange: '$120,000 - $150,000',
      description: 'Maintain and scale client multi-cloud deployments. You will write Terraform definitions, optimize container footprints, establish high-availability database cluster backups, and secure serverless API bridges.',
      requirements: [
        '2+ years working with GCP or AWS cloud platforms',
        'Familiarity with Docker, Kubernetes cluster pods, and ingress routing',
        'Experience with Infrastructure-as-Code (Terraform, CloudFormation)',
        'Proficiency in Bash and basic Python scripting for automation'
      ],
      benefits: [
        'Comprehensive health benefits and wellness allowance',
        'Transit subvention and commuter benefits',
        'Flexible work-from-home schedule (3 days remote)',
        'Weekly catered lunches and fully stocked physical pantry'
      ]
    }
  ];

  // Filters and Queries
  const filteredJobs = jobs.filter((job) => {
    const matchesDept = selectedDept === 'All' || job.department === selectedDept;
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.requirements.some(req => req.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  // Handle CV files drag & drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || file.type === "text/plain") {
        setResumeFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleAddSkill = () => {
    if (customSkillInput.trim() && !selectedSkills.includes(customSkillInput.trim())) {
      setSelectedSkills(prev => [...prev, customSkillInput.trim()]);
      setCustomSkillInput('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSelectedSkills(prev => prev.filter(s => s !== skill));
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !resumeFile || !activeJobApply) return;

    setIsSubmitting(true);

    const newApplication: CareerApplication = {
      id: `app_${Math.random().toString(36).substring(2, 11)}`,
      jobId: activeJobApply.id,
      jobTitle: activeJobApply.title,
      fullName,
      email,
      phone,
      linkedin,
      portfolio,
      skills: selectedSkills,
      coverLetter,
      resumeFileName: resumeFile.name,
      status: 'Received',
      appliedAt: new Date().toISOString()
    };

    // Save to local storage list
    try {
      const existingApps = localStorage.getItem('nexus_applications');
      const list = existingApps ? JSON.parse(existingApps) : [];
      list.unshift(newApplication);
      localStorage.setItem('nexus_applications', JSON.stringify(list));
    } catch (err) {
      console.error("Local storage application submission failed: ", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onApplicationSubmitted();
    }, 1200);
  };

  const closeApplyModal = () => {
    setActiveJobApply(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setLinkedin('');
    setPortfolio('');
    setCoverLetter('');
    setSelectedSkills([]);
    setResumeFile(null);
    setIsSuccess(false);
  };

  return (
    <section id="careers" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
      
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-blue-700 text-xs font-bold mb-3 shadow-xs">
            <Users className="w-3.5 h-3.5" />
            <span>JOIN OUR TEAM OF ARTISANS</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight mb-4">
            Build the Future with Us
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            We reject the typical agency churn. At Nexus, we prioritize high engineering standards, creative autonomy, deep focus times, and durable software quality.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          
          {/* Department pills */}
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                id={`btn-careers-dept-${dept.replace(/\s+/g, '-').toLowerCase()}`}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
                  selectedDept === dept
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-650 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-80 order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search roles or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="input-careers-search"
              className="w-full bg-white border border-slate-250 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10 placeholder-slate-400 font-medium"
            />
          </div>

        </div>

        {/* Roles Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="job-listing-grid">
          {filteredJobs.length === 0 ? (
            <div className="col-span-2 text-center py-16 text-slate-500 italic bg-slate-50 rounded-xl border border-slate-200 font-medium">
              No open roles match your filters. Please try searching for another term.
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div 
                key={job.id}
                className="group border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-355 rounded-xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 text-[10px] font-bold font-mono bg-blue-50 border border-blue-200 text-blue-700 rounded-md">
                      {job.department}
                    </span>
                    <span className="text-xs text-slate-650 flex items-center space-x-1 font-mono font-bold">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{job.salaryRange}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                      {job.title}
                    </h3>
                    <p className="text-slate-550 text-xs mt-2 line-clamp-3 leading-relaxed font-medium">
                      {job.description}
                    </p>
                  </div>

                  {/* Badges row */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    <span className="px-2 py-0.5 text-[10px] font-mono border border-slate-200 text-slate-500 bg-white rounded-md flex items-center font-semibold">
                      <MapPin className="w-3 h-3 mr-1 text-slate-400" /> {job.location}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono border border-slate-200 text-slate-500 bg-white rounded-md flex items-center font-semibold">
                      <Clock className="w-3 h-3 mr-1 text-slate-400" /> {job.type}
                    </span>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">{job.experience} TIER</span>
                  <button
                    onClick={() => setActiveJobApply(job)}
                    id={`btn-apply-job-${job.id}`}
                    className="flex items-center space-x-0.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-all cursor-pointer group/btn"
                  >
                    <span>Apply for Role</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Benefits Accordion Box */}
        <div className="mt-16 p-8 rounded-xl border border-slate-200 bg-slate-50 shadow-xs">
          <h4 className="font-display font-extrabold text-lg text-slate-950 mb-6 flex items-center space-x-2">
            <Building className="w-5 h-5 text-blue-600" />
            <span>Why our developers love working here</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1.5">
              <span className="block font-bold text-sm text-blue-700">100% Covered Premiums</span>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">Full medical, dental, and vision insurance with no out-of-pocket payroll cuts.</p>
            </div>
            <div className="space-y-1.5">
              <span className="block font-bold text-sm text-emerald-700">Remote Flexibility</span>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">We work across global time zones, with async routines that respect deep code focus blocks.</p>
            </div>
            <div className="space-y-1.5">
              <span className="block font-bold text-sm text-indigo-700">Latest M4 Macbooks</span>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">Every engineer receives an upgraded work rig, 4K screen, and premium accessories.</p>
            </div>
            <div className="space-y-1.5">
              <span className="block font-bold text-sm text-purple-700">Professional Stipend</span>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">$3,000 annually for certification classes, technical literature, or software tools.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Career Application Modal */}
      {activeJobApply && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            id="apply-modal-panel"
            className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-blue-600 tracking-widest uppercase font-bold">CAREERS // SUBMISSION PORTAL</span>
                <h3 className="font-display font-extrabold text-xl text-slate-950 mt-1 leading-tight">
                  Apply: {activeJobApply.title}
                </h3>
              </div>
              <button 
                onClick={closeApplyModal}
                id="btn-close-modal"
                className="p-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6">
              
              {isSuccess ? (
                <div className="text-center py-10 space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                    <Check className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-slate-900">Application Received!</h4>
                    <p className="text-slate-600 text-xs mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-slate-900">{fullName}</span>. Your dossier and CV have been loaded successfully. Our technical screening team will contact you via <span className="font-bold text-slate-900">{email}</span> shortly.
                    </p>
                  </div>
                  <button
                    onClick={closeApplyModal}
                    id="btn-apply-success-close"
                    className="px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 cursor-pointer shadow-xs"
                  >
                    Return to Open Roles
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-5">
                  
                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Sarah Connor"
                        id="apply-input-name"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@example.com"
                        id="apply-input-email"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        id="apply-input-phone"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">LinkedIn Profile URL</label>
                      <input
                        type="url"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        placeholder="https://linkedin.com/in/username"
                        id="apply-input-linkedin"
                        className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Portfolio / Github URL</label>
                    <input
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://github.com/username"
                      id="apply-input-portfolio"
                      className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/10"
                    />
                  </div>

                  {/* Skills tags selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500">Primary Technical Skills</label>
                    <div className="flex flex-wrap gap-1.5 p-3 rounded-lg bg-slate-50 border border-slate-200 min-h-[46px]">
                      {selectedSkills.length === 0 ? (
                        <span className="text-xs text-slate-400 italic">No skills added yet...</span>
                      ) : (
                        selectedSkills.map((sk) => (
                          <span key={sk} className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-mono font-bold">
                            <span>{sk}</span>
                            <button type="button" onClick={() => handleRemoveSkill(sk)} className="hover:text-red-500 cursor-pointer">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Add skill (e.g. Docker, Gemini, React)"
                        value={customSkillInput}
                        onChange={(e) => setCustomSkillInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                        id="apply-input-skill-add"
                        className="flex-1 bg-white border border-slate-250 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        id="btn-apply-skill-add-click"
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* File Upload Zone - Supports Drag & Drop + Click Selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Resume / CV Document (PDF, DOCX) *</label>
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={triggerFileSelect}
                      id="resume-dropzone"
                      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
                        isDragActive
                          ? 'border-blue-500 bg-blue-50/50'
                          : resumeFile
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                            : 'border-slate-250 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.docx,.doc,.txt"
                        className="hidden"
                        id="apply-file-input"
                      />
                      {resumeFile ? (
                        <div className="flex flex-col items-center space-y-2 text-emerald-600 animate-in fade-in">
                          <FileText className="w-8 h-8" />
                          <span className="text-xs font-bold text-slate-900">{resumeFile.name}</span>
                          <span className="text-[10px] font-mono text-slate-500">
                            {(resumeFile.size / 1024).toFixed(1)} KB // Click or drag to replace.
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center space-y-2 text-slate-400">
                          <Upload className="w-8 h-8 text-slate-300 animate-bounce" />
                          <span className="text-xs font-bold text-slate-700">Drag and drop your CV file here</span>
                          <span className="text-[10px] font-mono text-slate-500 font-medium">or click to browse local folders (PDF/DOCX up to 5MB)</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Short cover letter field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Short Pitch / Cover Letter</label>
                    <textarea
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      rows={3}
                      placeholder="Why do you want to collaborate with Nexus? What's your core focus?"
                      id="apply-input-letter"
                      className="w-full bg-white border border-slate-250 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-450 focus:outline-none focus:border-blue-600 resize-none"
                    />
                  </div>

                  {/* Form Actions footer */}
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={closeApplyModal}
                      id="btn-apply-form-cancel"
                      className="px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !fullName || !email || !resumeFile}
                      id="btn-apply-form-submit"
                      className="px-5 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                    >
                      {isSubmitting ? 'Submitting Dossier...' : 'Submit Application'}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>
        </div>
      )}

    </section>
  );
}

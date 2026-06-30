/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  Layers, 
  Cloud, 
  Cpu, 
  Smartphone, 
  Sliders, 
  Code2, 
  CheckCircle2, 
  Users, 
  Zap, 
  Terminal 
} from 'lucide-react';

export default function Services() {
  const [activeService, setActiveService] = useState(0);

  const servicesData = [
    {
      id: 'agentic-ai',
      title: 'Agentic & ML Workflows',
      icon: Cpu,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 border-indigo-200',
      iconBg: 'bg-indigo-100',
      description: 'We design and optimize autonomous multi-agent task-planning systems, custom enterprise retrieval-augmented generation pipelines (RAG), and natural language databases with zero data leaks.',
      bullets: [
        'Self-correcting multi-agent task-planning loops',
        'Retrieval Augmented Generation (RAG) with vector search',
        'Autonomous model fine-tuning & local model deployment',
        'Natural Language interfaces to legacy relational systems'
      ],
      techStack: ['Google GenAI SDK', 'Gemini 2.5 Flash', 'Pinecone', 'LangChain', 'Python'],
      timeline: '5 - 10 weeks'
    },
    {
      id: 'cloud-development',
      title: 'Cloud Development & DevOps',
      icon: Cloud,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 border-cyan-200',
      iconBg: 'bg-cyan-100',
      description: 'Engineering highly scalable SaaS cloud infrastructure on AWS and Google Cloud. Redundant, containerized, and auto-scaling to absorb peak enterprise traffic seamlessly.',
      bullets: [
        'Kubernetes orchestration & container automation (Docker)',
        'Infrastructure as Code (IaC) via clean Terraform scripts',
        'Automated CI/CD security scanning & testing gates',
        'High-redundancy global multi-region database replication'
      ],
      techStack: ['GCP', 'AWS', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions'],
      timeline: '3 - 6 weeks'
    },
    {
      id: 'mobile-development',
      title: 'iOS & Android Apps',
      icon: Smartphone,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-200',
      iconBg: 'bg-emerald-100',
      description: 'Delivering native-first performance and cross-platform flexibility for high-performance consumer applications and internal enterprise inventory management pipelines.',
      bullets: [
        'Offline-first architecture with background cloud sync',
        'Bluetooth BLE and smart peripheral hardware integration',
        'Real-time location mapping & push notifications',
        'Fast native compilation pipelines'
      ],
      techStack: ['React Native', 'Flutter', 'SwiftUI', 'Kotlin', 'SQLite', 'Firebase'],
      timeline: '6 - 10 weeks'
    },
    {
      id: 'hmi-development',
      title: 'HMI & IoT Interfaces',
      icon: Sliders,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      iconBg: 'bg-orange-100',
      description: 'Specialized low-latency control software and human-machine panels engineered for industrial automation, automotive diagnostic streams, and medical device consoles.',
      bullets: [
        'Sub-millisecond data binding for sensors',
        'Highly tactile responsive dials, toggles, and buttons',
        'Safe-state emergency fallback alerts & system flags',
        'Cross-platform embedded engine compatibility'
      ],
      techStack: ['Qt/QML', 'WebOS', 'React Native', 'TypeScript', 'WebSockets', 'C++'],
      timeline: '8 - 16 weeks'
    },
    {
      id: 'data-analytics',
      title: 'Data Analytics Engines',
      icon: BarChart3,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50 border-rose-200',
      iconBg: 'bg-rose-100',
      description: 'Orchestrating real-time streaming engines, ELT/ETL pipelines, and beautiful dashboard charts to synthesize massive log streams into actionable decisions.',
      bullets: [
        'Real-time streaming ingestion (Kafka, Flink)',
        'Data lakehouse implementation & clean ETL scripting',
        'High-performance custom D3.js reporting dashboards',
        'Predictive modeling for executive decisions'
      ],
      techStack: ['Spark', 'Databricks', 'PostgreSQL', 'Python', 'D3.js', 'PowerBI'],
      timeline: '4 - 8 weeks'
    },
    {
      id: 'saas-development',
      title: 'Web & Frontend Development',
      icon: Layers,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 border-amber-200',
      iconBg: 'bg-amber-100',
      description: 'Next-gen corporate websites and administrative portals focusing on optimal layouts, web vitals compliance, sub-second load times, and fluid React UI states.',
      bullets: [
        'Secure multi-tenant authentication with custom permissions',
        'Subscription tiering, billing engines & checkout portals',
        'Ultra-clean responsive layout states with motion transitions',
        'Optimized client-side rendering & accessibility standards'
      ],
      techStack: ['React', 'Next.js', 'Node.js', 'Stripe', 'Drizzle ORM', 'Tailwind'],
      timeline: '6 - 12 weeks'
    }
  ];

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-100 border-t border-slate-200">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">Expertise Matrix</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight mt-1 mb-4">
            Elite Full-Spectrum Engineering
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            We operate across the entire hardware and software stack. Explore our core capability matrices designed to scale your organizational capabilities.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              const isSelected = activeService === index;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(index)}
                  id={`service-nav-${service.id}`}
                  className={`flex items-center text-left p-4 rounded-xl border transition-all duration-200 group focus:outline-none ${
                    isSelected
                      ? `bg-white border-slate-200 shadow-md`
                      : 'border-transparent bg-white/40 hover:bg-white hover:border-slate-200 hover:shadow-sm'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg mr-4 transition-transform group-hover:scale-105 duration-300 ${
                    isSelected ? service.bgColor : 'bg-slate-200/50'
                  }`}>
                    <Icon className={`w-5 h-5 ${isSelected ? service.color : 'text-slate-500'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-display font-bold text-sm tracking-tight ${
                      isSelected ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'
                    }`}>
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1 font-medium">
                      {service.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Detail Display */}
          <div className="lg:col-span-7" id="service-detail-container">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md animate-in fade-in slide-in-from-right-4 duration-300">
              
              {/* Top Accent Icon/Badge Row */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-3 rounded-lg ${servicesData[activeService].bgColor} border border-slate-200`}>
                  {React.createElement(servicesData[activeService].icon, {
                    className: `w-7 h-7 ${servicesData[activeService].color}`
                  })}
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold">CAPABILITY MATRIX CODE</span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-none mt-1">
                    {servicesData[activeService].title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                {servicesData[activeService].description}
              </p>

              {/* Core Deliverables List */}
              <div className="mb-8">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 font-bold">Core Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {servicesData[activeService].bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5">
                      <CheckCircle2 className={`w-4.5 h-4.5 ${servicesData[activeService].color} shrink-0 mt-0.5`} />
                      <span className="text-xs sm:text-sm text-slate-600 font-medium leading-snug">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tech/Timeline Ribbon */}
              <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-6">
                <div>
                  <h5 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 font-bold">Technology Stack</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {servicesData[activeService].techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200 font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2 font-bold">Avg. Implementation</h5>
                  <div className="text-base font-display font-bold text-slate-900 flex items-center space-x-1.5 mt-1">
                    <Zap className="w-4 h-4 text-orange-500" />
                    <span>{servicesData[activeService].timeline}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Dynamic Methodology Subsection */}
        <div className="mt-16 p-6.5 rounded-xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5 text-blue-600">
              <Users className="w-4.5 h-4.5" />
              <span className="font-display font-bold text-base text-slate-900">Elite Engineering Only</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              No generic outsourcing. Your projects are designed and built in-house by dedicated staff with PhDs, MS degrees, and decades of cumulative systems experience.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5 text-indigo-600">
              <Code2 className="w-4.5 h-4.5" />
              <span className="font-display font-bold text-base text-slate-900">Clean & Open Codebases</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              You own your software. We deliver fully documented, lint-compliant, git-tracked TypeScript and Go repos that pass rigorous corporate security audits easily.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5 text-emerald-600">
              <Terminal className="w-4.5 h-4.5" />
              <span className="font-display font-bold text-base text-slate-900">Data-Driven Sizing</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              We model performance bounds and cloud cost budgets prior to writing line one of code, guaranteeing zero hidden scaling fees or architectural dead-ends.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

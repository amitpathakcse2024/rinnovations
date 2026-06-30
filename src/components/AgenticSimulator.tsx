/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Cpu, Check, Terminal } from 'lucide-react';

interface LogLine {
  timestamp: string;
  agent: string;
  message: string;
  type: 'info' | 'success' | 'warn' | 'system';
}

export default function AgenticSimulator() {
  const [activeTask, setActiveTask] = useState<'marketing' | 'deploy' | 'hmi_test'>('marketing');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  const tasks = {
    marketing: {
      name: 'Competitor Intelligence Analysis',
      nodes: ['Planner Agent', 'Research Agent', 'Synthesis Agent', 'Report Generator'],
      steps: [
        { agent: 'Planner Agent', msg: 'Breaking down goal: Crawl top 5 competitor sites, identify SaaS features, summarize pricing models.', type: 'info' },
        { agent: 'Research Agent', msg: 'Initiating search scraping across domain directories. Crawled 14 endpoints successfully.', type: 'info' },
        { agent: 'Research Agent', msg: 'Detected key feature gaps in Competitor B: lacking native offline SQL synchronization.', type: 'success' },
        { agent: 'Synthesis Agent', msg: 'Comparing scraped models. Found subscription bounds at $19/mo - $149/mo.', type: 'info' },
        { agent: 'Report Generator', msg: 'Compiling structured database table and auto-generating Markdown summary doc.', type: 'success' },
        { agent: 'System', msg: 'Workflow execution succeeded. Analytical report sent to Client workspace.', type: 'system' }
      ]
    },
    deploy: {
      name: 'Autonomic Cloud Provisioning & DB Migration',
      nodes: ['Architect Agent', 'Terraform Copilot', 'Code Compiler', 'Migration Agent'],
      steps: [
        { agent: 'Architect Agent', msg: 'Reading microservice blueprint. Determining optimal load balanced configuration on Cloud Run.', type: 'info' },
        { agent: 'Terraform Copilot', msg: 'Writing main.tf file. Injecting auto-scaling thresholds and ingress limits.', type: 'info' },
        { agent: 'Code Compiler', msg: 'Bundling TypeScript server using esbuild... 0 compilation warnings found.', type: 'success' },
        { agent: 'Migration Agent', msg: 'Applying database schemas to PostgreSQL Cloud SQL instance. Seed successfully completed.', type: 'info' },
        { agent: 'Migration Agent', msg: 'Routing DNS records through security CDN with DDoS shield active.', type: 'success' },
        { agent: 'System', msg: 'Microservice successfully deployed. Ingress listening on port 443 with TLS active.', type: 'system' }
      ]
    },
    hmi_test: {
      name: 'Tactile HMI Automotive Console Rig Diagnostics',
      nodes: ['Rig Evaluator', 'Diagnostic Agent', 'Signal Synthesizer', 'Firmware Sync'],
      steps: [
        { agent: 'Rig Evaluator', msg: 'Connecting to virtual CAN bus interface... listening to sensor frequency 50Hz.', type: 'info' },
        { agent: 'Diagnostic Agent', msg: 'Checking speedometer and hydraulic temperature ranges. Overload warning triggered on line 4B!', type: 'warn' },
        { agent: 'Signal Synthesizer', msg: 'Emitting simulated coolant bypass pressure adjustment. Reading sensor response.', type: 'info' },
        { agent: 'Diagnostic Agent', msg: 'Pressure lowered to 3.2 bar (Safe threshold). Diagnostic error cleared.', type: 'success' },
        { agent: 'Firmware Sync', msg: 'Writing debug report logs to secure local state cache directory.', type: 'success' },
        { agent: 'System', msg: 'HMI Rig sweep completed. Status green. No firmware anomalies detected.', type: 'system' }
      ]
    }
  };

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  useEffect(() => {
    let timer: any;
    if (isRunning) {
      const taskSteps = tasks[activeTask].steps;
      if (currentStep < taskSteps.length - 1) {
        timer = setTimeout(() => {
          const nextStep = currentStep + 1;
          setCurrentStep(nextStep);
          setProgress(Math.round(((nextStep + 1) / taskSteps.length) * 100));

          const stepData = taskSteps[nextStep];
          const timestamp = new Date().toLocaleTimeString();
          setLogs(prev => [
            ...prev,
            {
              timestamp,
              agent: stepData.agent,
              message: stepData.msg,
              type: stepData.type as any
            }
          ]);
        }, 1500);
      } else {
        setIsRunning(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isRunning, currentStep, activeTask]);

  const startWorkflow = () => {
    if (currentStep === tasks[activeTask].steps.length - 1) {
      resetWorkflow();
    }
    setIsRunning(true);
  };

  const pauseWorkflow = () => {
    setIsRunning(false);
  };

  const resetWorkflow = () => {
    setIsRunning(false);
    setCurrentStep(-1);
    setProgress(0);
    setLogs([]);
  };

  const selectTask = (taskKey: 'marketing' | 'deploy' | 'hmi_test') => {
    setActiveTask(taskKey);
    setIsRunning(false);
    setCurrentStep(-1);
    setProgress(0);
    setLogs([]);
  };

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 sm:p-8 overflow-hidden relative shadow-sm">
      
      {/* Selector and Controls Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-mono text-blue-600 tracking-widest uppercase font-bold">LAB 01 // MULTI-AGENT STATE ENGINE</span>
          <h4 className="font-display font-extrabold text-2xl text-slate-950 tracking-tight mt-0.5">
            Agentic AI Workflow Runner
          </h4>
        </div>

        {/* Task Choice Tabs */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(tasks) as Array<keyof typeof tasks>).map((key) => (
            <button
              key={key}
              onClick={() => selectTask(key)}
              id={`btn-task-select-${key}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono border transition-all ${
                activeTask === key
                  ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                  : 'bg-slate-100 text-slate-500 border-transparent hover:bg-slate-200/50 hover:text-slate-800'
              }`}
            >
              {key === 'marketing' ? 'Market Intelligence' : key === 'deploy' ? 'DevOps Orchestrator' : 'HMI Rig Sweeper'}
            </button>
          ))}
        </div>
      </div>

      {/* Target Definition Dashboard */}
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
          <div className="text-xs sm:text-sm">
            <span className="text-slate-500 font-mono font-medium">Autonomous Target: </span>
            <span className="text-slate-900 font-bold">{tasks[activeTask].name}</span>
          </div>
        </div>
        <div className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider">
          Nodes online: {tasks[activeTask].nodes.length}
        </div>
      </div>

      {/* Grid: Nodes Visual Map & Real-time Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Interactive Node Map */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-xl bg-slate-50 border border-slate-200 relative">
          
          <h5 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-6 font-bold">Pipeline Topology Map</h5>

          {/* Node Flow Representation */}
          <div className="flex flex-col space-y-5 relative z-10">
            {tasks[activeTask].nodes.map((nodeName, index) => {
              const isNodeActive = currentStep >= 0 && tasks[activeTask].steps[currentStep].agent === nodeName;
              const isNodeFinished = currentStep > 0 && tasks[activeTask].steps.findIndex(s => s.agent === nodeName) < currentStep && tasks[activeTask].steps.findIndex(s => s.agent === nodeName) !== -1;
              
              return (
                <div key={nodeName} className="flex items-center relative">
                  {/* Connecting Line */}
                  {index < tasks[activeTask].nodes.length - 1 && (
                    <div className="absolute left-4.5 top-10 w-0.5 h-6 bg-slate-200" />
                  )}

                  {/* Node Badge Indicator */}
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                    isNodeActive 
                      ? 'bg-blue-600 border-blue-400 text-white shadow-md shadow-blue-500/20 scale-105'
                      : isNodeFinished 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                        : 'bg-white border-slate-200 text-slate-400'
                  }`}>
                    {isNodeFinished ? <Check className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                  </div>

                  {/* Node Title */}
                  <div className="ml-3.5">
                    <span className="block text-[9px] font-mono text-slate-400 font-semibold uppercase">NODE 0{index + 1}</span>
                    <span className={`text-xs font-bold transition-colors duration-200 ${
                      isNodeActive ? 'text-blue-600' : isNodeFinished ? 'text-emerald-600' : 'text-slate-600'
                    }`}>
                      {nodeName}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls Bar */}
          <div className="mt-8 pt-5 border-t border-slate-200 flex items-center space-x-2.5">
            {isRunning ? (
              <button
                onClick={pauseWorkflow}
                id="btn-agent-pause"
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 transition-all"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </button>
            ) : (
              <button
                onClick={startWorkflow}
                id="btn-agent-start"
                className="flex items-center space-x-1.5 px-4.5 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{currentStep === -1 ? 'Launch Run' : 'Resume Run'}</span>
              </button>
            )}

            <button
              onClick={resetWorkflow}
              id="btn-agent-reset"
              className="p-2 rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all"
              title="Reset Run"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Progress Bar */}
            <div className="flex-1 ml-2 bg-slate-200 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-slate-500 font-bold">{progress}%</span>
          </div>

        </div>

        {/* Right Column: Console Terminal Logs */}
        <div className="lg:col-span-7 flex flex-col rounded-xl border border-slate-200 bg-slate-950 font-mono shadow-md min-h-[350px]">
          {/* Top Bar */}
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-900 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="text-[10px] text-slate-400 ml-2">ROCKERS-agent-engine:~ console</span>
            </div>
            <div className="text-[9px] text-slate-500 font-bold">SYSTEM ACTIVE</div>
          </div>

          {/* Terminal Console */}
          <div className="flex-1 p-4 overflow-y-auto max-h-[340px] space-y-2.5 text-xs text-slate-300 leading-normal">
            {logs.length === 0 && (
              <div className="text-slate-600 italic py-12 text-center flex flex-col items-center justify-center">
                <Terminal className="w-7 h-7 mb-2 text-slate-800" />
                <span>Console ready. Click "Launch Run" to inspect telemetry...</span>
              </div>
            )}
            
            {logs.map((log, index) => {
              let tagColor = 'text-blue-400 bg-blue-950/60 border-blue-900/60';
              let textColor = 'text-slate-300';
              
              if (log.type === 'success') {
                tagColor = 'text-emerald-400 bg-emerald-950/60 border-emerald-900/60';
              } else if (log.type === 'warn') {
                tagColor = 'text-amber-400 bg-amber-950/60 border-amber-900/60';
                textColor = 'text-amber-200/90';
              } else if (log.type === 'system') {
                tagColor = 'text-cyan-400 bg-cyan-950/60 border-cyan-900/60';
                textColor = 'text-white font-semibold';
              }

              return (
                <div key={index} className="space-y-1 animate-in fade-in slide-in-from-bottom-1 duration-150">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-600">[{log.timestamp}]</span>
                    <span className={`px-1.5 py-0.5 rounded border text-[9px] font-semibold tracking-wider uppercase ${tagColor}`}>
                      {log.agent}
                    </span>
                  </div>
                  <p className="pl-12 text-slate-300">{log.message}</p>
                </div>
              );
            })}
            <div ref={logEndRef} />
          </div>

          {/* Prompt Preview */}
          <div className="p-3 bg-slate-900 border-t border-slate-900 flex items-center space-x-2">
            <span className="text-blue-500 text-sm font-bold">$</span>
            <input 
              disabled
              placeholder={isRunning ? `Compiling autonomic cloud microservices...` : "Choose topology and trigger state engine..."}
              className="bg-transparent border-none text-slate-400 text-[11px] w-full focus:outline-none placeholder-slate-700"
            />
          </div>

        </div>

      </div>
    </div>
  );
}

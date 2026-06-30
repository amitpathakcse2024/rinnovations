/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Power, RotateCcw, Activity } from 'lucide-react';

export default function HMISimulator() {
  const [rpm, setRpm] = useState(3400);
  const [temp, setTemp] = useState(65);
  const [pressure, setPressure] = useState(4.2);
  const [alarmActive, setAlarmActive] = useState(false);
  const [status, setStatus] = useState<'nominal' | 'alert' | 'tripped'>('nominal');
  const [history, setHistory] = useState<number[]>(Array(24).fill(65));

  // Auto-ticking simulation for sparklines
  useEffect(() => {
    const interval = setInterval(() => {
      // Add slight jitter to values based on state
      if (status !== 'tripped') {
        const jitter = (Math.random() - 0.5) * 4;
        const baseline = temp;
        setHistory((prev) => {
          const next = [...prev.slice(1), Math.max(20, Math.min(180, Math.round(baseline + jitter)))];
          return next;
        });
      } else {
        setHistory((prev) => [...prev.slice(1), 22]); // cool down
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [temp, status]);

  // Handle thermal safety trip loops
  useEffect(() => {
    if (alarmActive) {
      setStatus('tripped');
    } else if (temp > 120 || pressure > 8.0 || rpm > 7000) {
      setStatus('alert');
    } else {
      setStatus('nominal');
    }
  }, [temp, pressure, rpm, alarmActive]);

  const triggerTrip = () => {
    setAlarmActive(true);
    setRpm(0);
    setPressure(0);
    setTemp(22);
  };

  const resetRig = () => {
    setAlarmActive(false);
    setRpm(3400);
    setTemp(65);
    setPressure(4.2);
    setStatus('nominal');
  };

  // Convert history array to SVG polyline coordinates
  const svgWidth = 240;
  const svgHeight = 60;
  const points = history
    .map((val, idx) => {
      const x = (idx / (history.length - 1)) * svgWidth;
      // scale 0-180 temp to height
      const y = svgHeight - ((val - 20) / 160) * svgHeight;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 sm:p-8 overflow-hidden relative shadow-sm">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-mono text-blue-600 tracking-widest uppercase font-bold">LAB 02 // EMBEDDED DASHBOARDS</span>
          <h4 className="font-display font-extrabold text-2xl text-slate-950 tracking-tight mt-0.5">
            Tactile HMI Console Rig
          </h4>
        </div>

        {/* Console Health Card */}
        <div className={`px-4 py-1.5 rounded-lg border text-xs font-mono font-bold flex items-center space-x-2 transition-all ${
          status === 'nominal'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : status === 'alert'
              ? 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
              : 'bg-rose-50 text-rose-750 border-rose-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full ${
            status === 'nominal' ? 'bg-emerald-500' : status === 'alert' ? 'bg-amber-500' : 'bg-rose-600'
          }`} />
          <span className="uppercase tracking-wider">
            CONSOLE: {status === 'nominal' ? 'NOMINAL' : status === 'alert' ? 'THERMAL OVERLOAD' : 'TRIP INTRUSION'}
          </span>
        </div>
      </div>

      {/* Grid: Tactile Knobs & Digital Readouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        {/* RPM Regulator Card */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Speed Governor</span>
            <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
              RPM
            </span>
          </div>

          <div className="text-center py-4">
            <span className="font-display font-black text-4xl text-slate-900 leading-none tracking-tight">
              {status === 'tripped' ? '0000' : rpm.toLocaleString()}
            </span>
            <span className="block text-[10px] font-mono text-slate-450 uppercase tracking-wider font-semibold mt-1">TURBINE FREQUENCY</span>
          </div>

          <div className="space-y-2 mt-4">
            <input
              type="range"
              min="0"
              max="9000"
              step="100"
              value={status === 'tripped' ? 0 : rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              disabled={status === 'tripped'}
              id="slider-rpm-governor"
              className="w-full accent-emerald-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-400 font-bold">
              <span>0 RPM</span>
              <span>4.5K RPM</span>
              <span>9K RPM</span>
            </div>
          </div>
        </div>

        {/* Temperature Controller Card */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Calorific Core</span>
            <span className="text-xs font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-bold">
              °C
            </span>
          </div>

          <div className="text-center py-4">
            <span className={`font-display font-black text-4xl leading-none tracking-tight transition-colors ${
              temp > 120 ? 'text-amber-600' : 'text-slate-900'
            }`}>
              {status === 'tripped' ? '22.0' : temp.toFixed(1)}
            </span>
            <span className="block text-[10px] font-mono text-slate-450 uppercase tracking-wider font-semibold mt-1">CORE HEAT INDUCTOR</span>
          </div>

          <div className="space-y-2 mt-4">
            <input
              type="range"
              min="20"
              max="180"
              step="1"
              value={status === 'tripped' ? 22 : temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              disabled={status === 'tripped'}
              id="slider-temp-core"
              className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-400 font-bold">
              <span>20°C</span>
              <span>100°C</span>
              <span>180°C</span>
            </div>
          </div>
        </div>

        {/* Pressure Regulator Card */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Hydraulic Inflow</span>
            <span className="text-xs font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-bold">
              BAR
            </span>
          </div>

          <div className="text-center py-4">
            <span className="font-display font-black text-4xl text-slate-900 leading-none tracking-tight">
              {status === 'tripped' ? '0.00' : pressure.toFixed(2)}
            </span>
            <span className="block text-[10px] font-mono text-slate-450 uppercase tracking-wider font-semibold mt-1">RESERVOIR HYDRAULICS</span>
          </div>

          <div className="space-y-2 mt-4">
            <input
              type="range"
              min="0"
              max="12"
              step="0.1"
              value={status === 'tripped' ? 0 : pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
              disabled={status === 'tripped'}
              id="slider-hydraulic-pressure"
              className="w-full accent-indigo-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-400 font-bold">
              <span>0.0 BAR</span>
              <span>6.0 BAR</span>
              <span>12.0 BAR</span>
            </div>
          </div>
        </div>

      </div>

      {/* Live Graph & Emergency Actions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Sparkline Canvas / SVG */}
        <div className="md:col-span-8 p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span className="text-xs font-mono text-slate-600 font-semibold">Core Heat Sensor Logs</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400 font-bold">1S INTERVAL TELEMETRY</span>
          </div>

          {/* Clean pure-SVG sparkline chart */}
          <div className="h-20 bg-slate-950 rounded-lg border border-slate-250 relative flex items-center justify-center p-1.5 overflow-hidden shadow-inner">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="15" x2={svgWidth} y2="15" stroke="#1e293b" strokeDasharray="3,3" />
              <line x1="0" y1="30" x2={svgWidth} y2="30" stroke="#1e293b" strokeDasharray="3,3" />
              <line x1="0" y1="45" x2={svgWidth} y2="45" stroke="#1e293b" strokeDasharray="3,3" />
              
              {/* Dynamic Path */}
              <polyline
                fill="none"
                stroke={status === 'tripped' ? '#f43f5e' : status === 'alert' ? '#f59e0b' : '#10b981'}
                strokeWidth="2.5"
                points={points}
                className="transition-all duration-300"
              />
            </svg>
            {status === 'alert' && (
              <div className="absolute inset-0 bg-amber-500/5 animate-pulse pointer-events-none" />
            )}
          </div>
        </div>

        {/* Safety Actions Block */}
        <div className="md:col-span-4 flex flex-col space-y-3.5">
          {status !== 'tripped' ? (
            <button
              onClick={triggerTrip}
              id="btn-hmi-trip"
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-all cursor-pointer shadow-sm"
            >
              <Power className="w-4 h-4" />
              <span>TRIGGER EMERGENCY TRIP</span>
            </button>
          ) : (
            <button
              onClick={resetRig}
              id="btn-hmi-reset"
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all cursor-pointer shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RESET RIG & CALIBRATE</span>
            </button>
          )}

          <div className="p-3.5 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-500 flex items-start space-x-2">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>
              This active simulator mirrors embedded diagnostics written in modern TypeScript running cross-compiled React components on WebOS consoles.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

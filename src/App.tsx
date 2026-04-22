/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  TreePine, 
  MapPin, 
  Leaf, 
  Wind, 
  CloudRain, 
  Sun,
  Navigation,
  ChevronRight,
  Bell,
  Settings,
  Plus
} from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const stats = [
    { label: 'Oxygen Level', value: '98%', icon: Wind, color: 'text-elegant-accent' },
    { label: 'Cloud Cover', value: '64%', icon: CloudRain, color: 'text-sky-400' },
    { label: 'Solar Output', value: '4.2kW', icon: Sun, color: 'text-amber-400' },
  ];

  const locations = [
    { id: 1, name: 'Whispering Woods', distance: '1.2 km', temp: '22°C' },
    { id: 2, name: 'Emerald Glen', distance: '3.5 km', temp: '19°C' },
    { id: 3, name: 'Ancient Grove', distance: '5.8 km', temp: '21°C' },
  ];

  return (
    <div className="h-screen w-screen bg-elegant-bg text-elegant-text flex flex-col font-sans overflow-hidden">
      {/* Top System Header */}
      <header className="h-10 bg-elegant-header flex items-center justify-between px-6 opacity-90 text-[13px] font-medium shrink-0">
        <span>10:24 AM</span>
        <div className="flex gap-3 items-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-70"><path d="M12 21L1 9a15 15 0 0 1 22 0L12 21z"/></svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-70"><path d="M2 22h20V2L2 22z"/></svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-70"><path d="M17 4h-3V2h-4v2H7c-.6 0-1 .4-1 1v16c0 .6.4 1 1 1h10c.6 0 1-.4 1-1V5c0-.6-.4-1-1-1z"/></svg>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Nav */}
        <aside className="w-[88px] bg-elegant-sidebar border-r border-elegant-border flex flex-col items-center py-8 gap-8 shrink-0">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${activeTab === 'home' ? 'bg-elegant-border text-elegant-accent shadow-inner' : 'text-elegant-accent/40 bg-transparent hover:text-elegant-accent'}`}
          >
            <TreePine size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          </button>
          <button 
            onClick={() => setActiveTab('map')}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${activeTab === 'map' ? 'bg-elegant-border text-elegant-accent shadow-inner' : 'text-elegant-accent/40 bg-transparent hover:text-elegant-accent'}`}
          >
            <MapPin size={24} strokeWidth={activeTab === 'map' ? 2.5 : 2} />
          </button>
          <button 
            onClick={() => setActiveTab('discover')}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${activeTab === 'discover' ? 'bg-elegant-border text-elegant-accent shadow-inner' : 'text-elegant-accent/40 bg-transparent hover:text-elegant-accent'}`}
          >
            <Leaf size={24} strokeWidth={activeTab === 'discover' ? 2.5 : 2} />
          </button>
          <div className="mt-auto pb-4">
             <button className="w-10 h-10 rounded-full flex items-center justify-center text-elegant-accent/20 hover:text-elegant-accent transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 flex flex-col gap-10 overflow-hidden relative">
          <div className="flex justify-between items-end shrink-0">
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-display font-extralight text-[#f0fdf4]"
              >
                Welcome, Guardian
              </motion.h1>
              <p className="text-elegant-text/60 text-lg mt-2 font-light tracking-wide">Forest Sanctuary System: Online</p>
            </div>
            <button className="bg-elegant-border/80 border border-emerald-950 px-6 py-3 rounded-full text-sm font-medium hover:bg-elegant-border transition-colors">
              Refresh Diagnostics
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 flex-1 overflow-y-auto pr-4 scrollbar-hide pb-20">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-elegant-card rounded-[28px] p-6 border border-elegant-border flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12px] uppercase tracking-[2px] opacity-40 font-semibold mb-2">{stat.label}</div>
                  <div className="text-5xl font-display font-light text-elegant-accent">{stat.value}</div>
                </div>
                <div className="text-sm opacity-60 mt-auto flex items-center gap-2">
                  <stat.icon size={16} className={stat.color} />
                  <span>Real-time analysis active</span>
                </div>
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-2 bg-elegant-card rounded-[28px] p-8 border border-elegant-border flex flex-col gap-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-[12px] uppercase tracking-[2px] opacity-40 font-semibold mb-1">Nearby Sanctuary Trails</div>
                  <div className="text-xl font-display font-normal text-elegant-accent">Active Exploration Zones</div>
                </div>
                <ChevronRight size={24} className="opacity-20" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {locations.map((loc) => (
                  <div key={loc.id} className="flex items-center gap-4 p-4 rounded-2xl bg-elegant-sidebar/50 border border-elegant-border hover:bg-elegant-border/30 transition-all cursor-pointer group">
                    <div className="w-10 h-10 rounded-xl bg-elegant-border flex items-center justify-center text-elegant-accent group-hover:scale-105 transition-transform">
                      <Navigation size={18} />
                    </div>
                    <div>
                      <div className="font-medium text-[15px]">{loc.name}</div>
                      <div className="text-xs opacity-40">{loc.distance} • {loc.temp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-elegant-card rounded-[28px] p-6 border border-elegant-border flex flex-col justify-between"
            >
              <div>
                <div className="text-[12px] uppercase tracking-[2px] opacity-40 font-semibold mb-2">Soil Health</div>
                <div className="text-5xl font-display font-light text-elegant-accent">94%</div>
              </div>
              <div className="text-sm opacity-60 mt-auto">Optimal nutrient balance</div>
            </motion.div>
          </div>

          {/* FAB */}
          <motion.button 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute bottom-10 right-10 w-16 h-16 bg-elegant-accent rounded-[20px] flex items-center justify-center shadow-2xl shadow-emerald-500/20 text-elegant-bg hover:scale-110 transition-transform cursor-pointer"
          >
            <Plus size={32} strokeWidth={3} />
          </motion.button>
        </main>
      </div>

      {/* Android System Nav */}
      <footer className="h-12 bg-elegant-header flex items-center justify-center gap-[120px] shrink-0">
        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-right-[14px] border-r-[#555] cursor-pointer hover:border-r-elegant-accent transition-colors" />
        <div className="w-[14px] h-[14px] rounded-full border-2 border-[#555] cursor-pointer hover:border-elegant-accent transition-colors" />
        <div className="w-4 h-4 rounded border-2 border-[#555] cursor-pointer hover:border-elegant-accent transition-colors" />
      </footer>
    </div>
  );
}

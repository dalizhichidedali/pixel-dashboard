import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Youtube, Instagram, Music, Twitter, Video, 
  TrendingUp, Users, Eye, Heart, MessageCircle,
  GripVertical, Play, Pause, Coffee, AlertCircle,
  Plus, Send, BarChart3, Settings, ChevronRight
} from 'lucide-react';

// ============== TYPES ==============
type AgentStatus = 'working' | 'idle' | 'resting' | 'building' | 'error';
type AgentLocation = 'office' | 'lab' | 'studio' | 'home' | 'arena';
type Platform = 'youtube' | 'instagram' | 'tiktok' | 'twitter' | 'douyin';

interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  location: AgentLocation;
  currentTask: string;
  energy: number;
}

interface SocialData {
  platform: Platform;
  followers: number;
  views: number;
  engagement: number;
  trend: number;
  icon: React.ReactNode;
  color: string;
}

// ============== AGENT DATA ==============
const initialAgents: Agent[] = [
  { id: 'milo', name: 'MILO', role: 'Strategy', status: 'working', location: 'office', currentTask: 'Reviewing project priorities', energy: 85 },
  { id: 'josh', name: 'JOSH', role: 'Business', status: 'working', location: 'office', currentTask: 'Analyzing pricing strategy', energy: 78 },
  { id: 'marketing', name: 'MARKETING', role: 'Content', status: 'idle', location: 'studio', currentTask: 'Drafting social content', energy: 92 },
  { id: 'dev', name: 'DEV', role: 'Tech', status: 'building', location: 'lab', currentTask: 'Setting up Strapi backend', energy: 65 },
  { id: 'rachel', name: 'RACHEL', role: 'Ops', status: 'idle', location: 'home', currentTask: 'Pending tasks review', energy: 88 },
  { id: 'azhe', name: 'AZHE', role: 'Life', status: 'resting', location: 'home', currentTask: 'Break time', energy: 100 },
];

// ============== SOCIAL DATA ==============
const socialData: SocialData[] = [
  { platform: 'youtube', followers: 1234, views: 45200, engagement: 5.2, trend: 12, icon: <Youtube />, color: 'bg-red-500' },
  { platform: 'instagram', followers: 5678, views: 89000, engagement: 3.8, trend: 45, icon: <Instagram />, color: 'bg-pink-500' },
  { platform: 'tiktok', followers: 8901, views: 234000, engagement: 8.1, trend: 2100, icon: <Music />, color: 'bg-black' },
  { platform: 'twitter', followers: 2345, views: 34500, engagement: 2.1, trend: 89, icon: <Twitter />, color: 'bg-blue-400' },
  { platform: 'douyin', followers: 0, views: 0, engagement: 0, trend: 0, icon: <Video />, color: 'bg-cyan-400' },
];

// ============== STATUS CONFIG ==============
const statusConfig: Record<AgentStatus, { emoji: string; color: string; bg: string }> = {
  working: { emoji: '💼', color: 'text-green-400', bg: 'bg-green-900/30' },
  idle: { emoji: '📱', color: 'text-blue-400', bg: 'bg-blue-900/30' },
  resting: { emoji: '🧘', color: 'text-purple-400', bg: 'bg-purple-900/30' },
  building: { emoji: '🔧', color: 'text-yellow-400', bg: 'bg-yellow-900/30' },
  error: { emoji: '❌', color: 'text-red-400', bg: 'bg-red-900/30' },
};

const locationConfig: Record<AgentLocation, { emoji: string; label: string; color: string }> = {
  office: { emoji: '🏢', label: 'Office', color: 'border-blue-500' },
  lab: { emoji: '💻', label: 'Lab', color: 'border-green-500' },
  studio: { emoji: '🎨', label: 'Studio', color: 'border-pink-500' },
  home: { emoji: '🏠', label: 'Home', color: 'border-yellow-500' },
  arena: { emoji: '⚔️', label: 'Arena', color: 'border-red-500' },
};

// ============== PIXEL SPRITE COMPONENT ==============
const PixelSprite: React.FC<{ agent: Agent }> = ({ agent }) => {
  const status = statusConfig[agent.status];
  
  return (
    <motion.div 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`relative cursor-pointer ${status.bg} rounded-lg p-2 border-2 ${status.color.replace('text', 'border')}`}
    >
      {/* 8-bit Style Avatar */}
      <div className="w-16 h-16 mx-auto mb-2 relative">
        <div 
          className="absolute inset-0"
          style={{
            imageRendering: 'pixelated',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect fill='%234ECDC4' x='2' y='2' width='12' height='12'/%3E%3Crect fill='%23FFE4C4' x='4' y='4' width='8' height='4'/%3E%3Crect fill='%23333' x='5' y='5' width='2' height='2'/%3E%3Crect fill='%23333' x='9' y='5' width='2' height='2'/%3E%3Crect fill='%23FF6B6B' x='6' y='8' width='4' height='2'/%3E%3C/svg%3E")`,
            backgroundSize: 'contain'
          }}
        />
      </div>
      
      {/* Status Indicator */}
      <div className="text-center">
        <div className="text-xs font-bold text-white mb-1">{agent.name}</div>
        <div className={`text-lg ${status.emoji.includes('💼') ? 'animate-pulse' : ''}`}>
          {status.emoji}
        </div>
        <div className={`text-xs ${status.color}`}>{agent.status.toUpperCase()}</div>
      </div>
      
      {/* Energy Bar */}
      <div className="mt-2 h-1 bg-gray-700 rounded overflow-hidden">
        <motion.div 
          className="h-full bg-green-400"
          initial={{ width: `${agent.energy}%` }}
          animate={{ width: `${agent.energy}%` }}
        />
      </div>
      
      {/* Task Tooltip */}
      <div className="absolute bottom-full left-0 right-0 bg-black/90 text-white text-xs p-2 rounded hidden group-hover:block whitespace-nowrap">
        {agent.currentTask}
      </div>
    </motion.div>
  );
};

// ============== LOCATION ZONE ==============
const LocationZone: React.FC<{ 
  location: AgentLocation; 
  agents: Agent[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
}> = ({ location, agents, onDragOver, onDrop }) => {
  const config = locationConfig[location];
  
  return (
    <div 
      className={`border-2 ${config.color} border-dashed rounded-lg p-3 min-h-[140px] flex flex-col gap-2 transition-colors hover:bg-white/5`}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="text-xs text-gray-400 flex items-center gap-1">
        <span>{config.emoji}</span>
        <span>{config.label}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {agents.map(agent => (
          <PixelSprite key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
};

// ============== SOCIAL MEDIA CARD ==============
const SocialCard: React.FC<{ data: SocialData }> = ({ data }) => {
  const isActive = data.followers > 0;
  
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`${isActive ? 'bg-gray-800' : 'bg-gray-800/50'} rounded-xl p-4 border border-gray-700`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-lg ${data.color}`}>
          {React.cloneElement(data.icon as React.ReactElement, { size: 20, color: 'white' })}
        </div>
        <span className="font-bold text-white capitalize">{data.platform}</span>
        {!isActive && <span className="text-xs text-gray-500">(Coming Soon)</span>}
      </div>
      
      {isActive ? (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-2xl font-bold text-white">{data.followers.toLocaleString()}</div>
              <div className="text-xs text-gray-400">Followers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{(data.views / 1000).toFixed(1)}K</div>
              <div className="text-xs text-gray-400">Views</div>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1 text-green-400">
              <TrendingUp size={14} />
              <span className="text-sm font-bold">+{data.trend}%</span>
            </div>
            <div className="text-sm text-gray-400">
              {data.engagement}% eng
            </div>
          </div>
        </>
      ) : (
        <div className="h-24 flex items-center justify-center text-gray-500">
          Coming Soon
        </div>
      )}
    </motion.div>
  );
};

// ============== MAIN COMPONENT ==============
export default function PixelDashboard() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [activeSocial, setActiveSocial] = useState<Platform>('youtube');
  const [draggedAgent, setDraggedAgent] = useState<string | null>(null);

  const handleDragStart = (agentId: string) => {
    setDraggedAgent(agentId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (location: AgentLocation) => {
    if (draggedAgent) {
      setAgents(prev => prev.map(agent => 
        agent.id === draggedAgent 
          ? { ...agent, location }
          : agent
      ));
      setDraggedAgent(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
            🎮 G'EST MEDIA COMMAND CENTER
          </h1>
          <p className="text-gray-400 text-sm">Last Update: {new Date().toLocaleTimeString()}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors">
            <Plus size={16} /> New Task
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            <Settings size={16} />
          </button>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="text-gray-400 text-sm">Active Agents</div>
          <div className="text-3xl font-bold text-cyan-400">
            {agents.filter(a => a.status === 'working').length}
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="text-gray-400 text-sm">Idle</div>
          <div className="text-3xl font-bold text-blue-400">
            {agents.filter(a => a.status === 'idle').length}
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="text-gray-400 text-sm">Total Followers</div>
          <div className="text-3xl font-bold text-green-400">
            {socialData.reduce((sum, s) => sum + s.followers, 0).toLocaleString()}
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="text-gray-400 text-sm">Total Views</div>
          <div className="text-3xl font-bold text-purple-400">
            {(socialData.reduce((sum, s) => sum + s.views, 0) / 1000).toFixed(0)}K
          </div>
        </div>
      </div>

      {/* Pixel Agent Game Zone */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          🎮 PIXEL AGENT GAME ZONE <span className="text-sm font-normal text-gray-400">Drag & Drop</span>
        </h2>
        
        <div className="grid grid-cols-5 gap-4">
          {(['office', 'lab', 'studio', 'home', 'arena'] as AgentLocation[]).map(location => (
            <LocationZone
              key={location}
              location={location}
              agents={agents.filter(a => a.location === location)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(location)}
            />
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4 text-sm">
          {Object.entries(statusConfig).map(([status, config]) => (
            <div key={status} className="flex items-center gap-2">
              <span>{config.emoji}</span>
              <span className={config.color}>{status.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Social Media Dashboard */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          📱 SOCIAL MEDIA DASHBOARD
        </h2>
        
        {/* Platform Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {socialData.map(data => (
            <button
              key={data.platform}
              onClick={() => setActiveSocial(data.platform)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeSocial === data.platform 
                  ? 'bg-cyan-600 text-white' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {React.cloneElement(data.icon as React.ReactElement, { size: 16 })}
              <span className="capitalize">{data.platform}</span>
              {data.followers > 0 && (
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded">
                  {(data.followers / 1000).toFixed(1)}K
                </span>
              )}
            </button>
          ))}
        </div>
        
        {/* Social Cards Grid */}
        <div className="grid grid-cols-5 gap-4">
          {socialData.map(data => (
            <SocialCard key={data.platform} data={data} />
          ))}
        </div>
      </section>
    </div>
  );
}

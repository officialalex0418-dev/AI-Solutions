import { useState } from 'react';
import { Layout, MessageSquare, ShieldAlert, Settings, Columns, Maximize2, Layers, Copy, Check } from 'lucide-react';

type WireframeTab = 'homepage' | 'chatbot' | 'admin' | 'services' | 'figma';

export default function WireframeExplorer() {
  const [activeTab, setActiveTab] = useState<WireframeTab>('homepage');
  const [highlightedElement, setHighlightedElement] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [figmaTemplate, setFigmaTemplate] = useState<'homepage' | 'chatbot' | 'dashboard'>('homepage');

  const uxNotes: Record<string, string> = {
    header: "Sticky Header Navigation: Logo on left, navigation items centered, utility buttons (dark mode, admin portal) on right. Collapses into a clean hamburger menu on mobile.",
    hero_text: "Hero Left Column (w-full lg:w-1/2): Headline with high-converting gradient text, supporting sub-copy, and dual CTAs (Consult AI, Book Demo) with hover micro-animations.",
    hero_image: "Hero Right Column (w-full lg:w-1/2): High-fidelity tech stock image acting as a visual anchor. Embedded with a floating status badge to showcase system state.",
    stats: "Metrics Row: 4-column responsive grid highlighting operational stats (Uptime, Task count, Cost reduction, Integrations) to build instant trust.",
    services_grid: "Services Grid: Responsive 1 to 4 column flex-grid containing cards with category tags, descriptions, and learning triggers.",
    chatbot_onboarding: "Alice Onboarding Screen: Standard entry-gate form asking for visitor Name and Email. Verifies metadata to sync database context.",
    chatbot_feed: "Alice Conversational Feed: User bubbles float on the right (indigo), assistant bubbles on the left (slate). Interactive datetime pickers load inline for booking.",
    admin_sidebar: "Admin Dashboard Sidebar: Persistent panel displaying role-restricted tabs. Specific manager roles only see 1 section, preventing unauthorized access.",
    admin_chart: "Analytics Telemetry Canvas: Widescreen SVG chart mapping system operations. Automatically adjusts column counts on resize.",
    figma_code: "Figma Copy-Paste Vector Pipeline: Raw SVG code styled with Figma layout standards. Copying this XML and pasting directly inside a Figma canvas creates native vector layers."
  };

  // Figma-Compatible SVG Vector Code Generator
  const getFigmaSVGCode = () => {
    if (figmaTemplate === 'homepage') {
      return `<svg width="1440" height="900" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Figma Desktop Frame background -->
  <rect width="1440" height="900" fill="#0F172A"/>
  
  <!-- Navigation Header Frame -->
  <rect x="0" y="0" width="1440" height="80" fill="#1E293B" stroke="#334155" stroke-width="1"/>
  <text x="80" y="46" fill="#6366F1" font-family="Inter, sans-serif" font-size="20" font-weight="bold">AI Solutions</text>
  <text x="500" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">Home</text>
  <text x="580" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">About</text>
  <text x="660" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">Services</text>
  <text x="750" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">Solutions</text>
  <text x="840" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">Events</text>
  <text x="920" y="45" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14">Blog</text>
  
  <!-- Secret Admin Portal Link placeholder -->
  <rect x="1220" y="22" width="140" height="36" rx="8" fill="#0F172A" stroke="#334155"/>
  <text x="1248" y="44" fill="#6366F1" font-family="Inter, sans-serif" font-size="12" font-weight="bold">Secret /admin</text>

  <!-- Hero Headline Column -->
  <text x="120" y="240" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="48" font-weight="900">Supercharge Business Operations</text>
  <text x="120" y="300" fill="#818CF8" font-family="Inter, sans-serif" font-size="48" font-weight="900">with AI Solutions</text>
  
  <!-- Hero supporting copy -->
  <text x="120" y="360" fill="#94A3B8" font-family="Inter, sans-serif" font-size="16">Deploy intelligent workflow models, configure cognitive rule-based assistants,</text>
  <text x="120" y="390" fill="#94A3B8" font-family="Inter, sans-serif" font-size="16">host community workshops, and monitor unified database metrics instantly.</text>

  <!-- CTA Buttons -->
  <rect x="120" y="450" width="180" height="50" rx="12" fill="#4F46E5"/>
  <text x="162" y="480" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="14" font-weight="bold">Consult Alice AI</text>

  <rect x="320" y="450" width="180" height="50" rx="12" fill="#1E293B" stroke="#334155"/>
  <text x="365" y="480" fill="#94A3B8" font-family="Inter, sans-serif" font-size="14" font-weight="bold">Book Live Demo</text>

  <!-- Hero Image Visual Placeholder -->
  <rect x="760" y="180" width="560" height="380" rx="24" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
  <line x1="760" y1="180" x2="1320" y2="560" stroke="#334155" stroke-dasharray="8 8"/>
  <line x1="760" y1="560" x2="1320" y2="180" stroke="#334155" stroke-dasharray="8 8"/>
  <text x="980" y="370" fill="#818CF8" font-family="Inter, sans-serif" font-size="14" font-weight="bold">[Hero Image Anchor Placeholder]</text>

  <!-- Metrics Grid footer -->
  <rect x="120" y="660" width="1200" height="120" rx="20" fill="#1E293B"/>
  
  <text x="220" y="715" fill="#818CF8" font-family="Inter, sans-serif" font-size="24" font-weight="bold">99.8%</text>
  <text x="220" y="740" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Uptime SLA Guaranteed</text>
  
  <text x="500" y="715" fill="#818CF8" font-family="Inter, sans-serif" font-size="24" font-weight="bold">15M+</text>
  <text x="500" y="740" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">AI Tasks Processed</text>

  <text x="780" y="715" fill="#818CF8" font-family="Inter, sans-serif" font-size="24" font-weight="bold">40%</text>
  <text x="780" y="740" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Cost Reduction achieved</text>

  <text x="1060" y="715" fill="#818CF8" font-family="Inter, sans-serif" font-size="24" font-weight="bold">120+</text>
  <text x="1060" y="740" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Integration Nodes</text>
</svg>`;
    } else if (figmaTemplate === 'chatbot') {
      return `<svg width="400" height="600" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Alice Chatbot Frame background -->
  <rect width="400" height="600" rx="24" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  
  <!-- Header Banner -->
  <rect x="0" y="0" width="400" height="80" rx="24" fill="#4F46E5"/>
  <circle cx="50" cy="40" r="20" fill="#FFFFFF" fill-opacity="0.2"/>
  <text x="85" y="42" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="14" font-weight="bold">Alice • AI Solutions</text>
  <text x="85" y="58" fill="#A5B4FC" font-family="Inter, sans-serif" font-size="10">Active and Synchronized</text>
  
  <!-- Close Button -->
  <line x1="340" y1="35" x2="355" y2="50" stroke="#FFFFFF" stroke-width="2"/>
  <line x1="355" y1="35" x2="340" y2="50" stroke="#FFFFFF" stroke-width="2"/>

  <!-- Chat conversation feed area -->
  <!-- User message -->
  <rect x="140" y="120" width="230" height="50" rx="16" fill="#6366F1"/>
  <text x="160" y="148" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="12">What AI services do you offer?</text>

  <!-- Alice Answer -->
  <rect x="30" y="200" width="280" height="90" rx="16" fill="#1E293B" stroke="#334155"/>
  <text x="45" y="225" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="11">At AI Solutions, we offer:</text>
  <text x="45" y="245" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="11">- Cognitive Assistant AI</text>
  <text x="45" y="265" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="11">- Process Automation (RPA)</text>

  <!-- In-chat Booking module placeholder -->
  <rect x="30" y="320" width="340" height="150" rx="20" fill="#1E1B4B" stroke="#6366F1" stroke-width="1"/>
  <text x="50" y="350" fill="#818CF8" font-family="Inter, sans-serif" font-size="12" font-weight="bold">Schedule Consultation Slot</text>
  <rect x="50" y="375" width="300" height="38" rx="8" fill="#0F172A" stroke="#334155"/>
  <text x="65" y="398" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Select Date and Time...</text>
  
  <rect x="50" y="422" width="300" height="34" rx="8" fill="#4F46E5"/>
  <text x="135" y="443" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="11" font-weight="bold">Book Appointment</text>

  <!-- Footer Input Field -->
  <rect x="0" y="520" width="400" height="80" fill="#1E293B"/>
  <rect x="20" y="538" width="280" height="44" rx="12" fill="#0F172A" stroke="#334155"/>
  <text x="35" y="564" fill="#64748B" font-family="Inter, sans-serif" font-size="12">Ask about services, events...</text>
  
  <rect x="315" y="538" width="65" height="44" rx="12" fill="#4F46E5"/>
  <text x="338" y="564" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="12" font-weight="bold">Send</text>
</svg>`;
    } else {
      return `<svg width="1280" height="800" viewBox="0 0 1280 800" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Dashboard Frame background -->
  <rect width="1280" height="800" fill="#0F172A"/>
  
  <!-- Sidebar Panel Frame -->
  <rect x="0" y="0" width="240" height="800" fill="#020617" stroke="#1E293B" stroke-width="1"/>
  <text x="30" y="50" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="18" font-weight="bold">AI Solutions Console</text>
  <text x="30" y="70" fill="#6366F1" font-family="Inter, sans-serif" font-size="10" font-weight="bold">ADMIN SESSION ACTIVE</text>
  
  <!-- Sidebar Links list -->
  <rect x="20" y="120" width="200" height="40" rx="8" fill="#4F46E5"/>
  <text x="40" y="144" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="12" font-weight="bold">Dashboard</text>
  
  <text x="40" y="194" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Inquiries</text>
  <text x="40" y="244" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Event Management</text>
  <text x="40" y="294" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Blog Management</text>
  <text x="40" y="344" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Services</text>
  <text x="40" y="394" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">User Management</text>
  <text x="40" y="444" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Appointments Slot</text>

  <!-- Dashboard Overview Panel Header -->
  <text x="280" y="60" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="24" font-weight="bold">Dashboard</text>
  <text x="280" y="82" fill="#64748B" font-family="Inter, sans-serif" font-size="12">Real-time system telemetry and MongoDB models status</text>
  
  <!-- Metrics Cards Row -->
  <rect x="280" y="130" width="210" height="100" rx="16" fill="#1E293B" stroke="#334155"/>
  <text x="300" y="165" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">SERVICES CATALOG</text>
  <text x="300" y="205" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="28" font-weight="900">4</text>

  <rect x="520" y="130" width="210" height="100" rx="16" fill="#1E293B" stroke="#334155"/>
  <text x="540" y="165" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">TOTAL TICKETS</text>
  <text x="540" y="205" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="28" font-weight="900">12</text>

  <rect x="760" y="130" width="210" height="100" rx="16" fill="#1E293B" stroke="#334155"/>
  <text x="780" y="165" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">SALES LEADS</text>
  <text x="780" y="205" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="28" font-weight="900">32</text>

  <rect x="1000" y="130" width="210" height="100" rx="16" fill="#1E293B" stroke="#334155"/>
  <text x="1020" y="165" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">APPOINTMENTS</text>
  <text x="1020" y="205" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="28" font-weight="900">8</text>

  <!-- Operation Telemetry Chart Frame -->
  <rect x="280" y="270" width="930" height="340" rx="20" fill="#1E293B" stroke="#334155"/>
  <text x="310" y="315" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="16" font-weight="bold">Platform Operation Telemetry</text>
  
  <!-- Simulated Bar Graph Nodes -->
  <rect x="380" y="440" width="50" height="100" rx="8" fill="#4F46E5"/>
  <text x="395" y="565" fill="#94A3B8" font-family="Inter, sans-serif" font-size="10">Blogs</text>
  
  <rect x="490" y="400" width="50" height="140" rx="8" fill="#6366F1"/>
  <text x="502" y="565" fill="#94A3B8" font-family="Inter, sans-serif" font-size="10">Events</text>

  <rect x="600" y="370" width="50" height="170" rx="8" fill="#10B981"/>
  <text x="612" y="565" fill="#94A3B8" font-family="Inter, sans-serif" font-size="10">Users</text>

  <rect x="710" y="420" width="50" height="120" rx="8" fill="#F59E0B"/>
  <text x="718" y="565" fill="#94A3B8" font-family="Inter, sans-serif" font-size="10">Appts</text>
</svg>`;
    }
  };

  // Figma REST API / JSON to Figma Plugin compatible layout schema
  const getFigmaJSONLayout = () => {
    const layout = {
      brand: "AI Solutions",
      target: figmaTemplate,
      dimensions: figmaTemplate === 'chatbot' ? { width: 400, height: 600 } : { width: 1440, height: 900 },
      layers: [
        { name: "Background Frame", type: "RECTANGLE", fill: "#0F172A", width: "100%", height: "100%" },
        { name: "Header Navigation Panel", type: "FRAME", fill: "#1E293B", height: 80, borderBottom: "1px stroke #334155" },
        { name: "Brand Logo Text", type: "TEXT", characters: "AI Solutions", font: "Inter Bold", size: 20, fill: "#6366F1" }
      ]
    };
    return JSON.stringify(layout, null, 2);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(getFigmaSVGCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-indigo-950 border border-indigo-900 rounded-full text-xs font-bold text-indigo-400 mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive Blueprint & Figma Board</span>
          </div>
          <h1 className="text-4xl font-black text-white">
            AI Solutions UI/UX Wireframe & Figma Blueprint
          </h1>
          <p className="text-sm text-slate-455 mt-4 leading-relaxed">
            Toggle between the interactive layout blueprints below. Access raw Figma-compatible code to paste vector mockups directly into your Figma workspace!
          </p>
        </div>

        {/* Blueprint Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'homepage', label: 'Homepage Layout', icon: <Layout className="w-4 h-4" /> },
            { id: 'chatbot', label: 'Alice Chatbot Anatomy', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'admin', label: 'Admin Dashboard Blueprint', icon: <ShieldAlert className="w-4 h-4" /> },
            { id: 'services', label: 'Services & Recommender Grid', icon: <Settings className="w-4 h-4" /> },
            { id: 'figma', label: '🔌 Figma Code Generator', icon: <Columns className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as WireframeTab);
                setHighlightedElement(null);
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-bold border transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Canvas & Specifications Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Dynamic Blueprint Canvas (styled like graph paper) */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden min-h-[500px]">
            
            {/* Architectural Grid Lines Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:24px_24px] opacity-35 pointer-events-none" />

            {/* Canvas Header */}
            <div className="flex items-center justify-between border-b border-slate-850 pb-4 mb-6 relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-405 font-mono">
                [CAD MODEL CANVAS] • {activeTab}_blueprint.dwg
              </span>
              <div className="flex space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
            </div>

            {/* 1. HOMEPAGE WIREFRAME */}
            {activeTab === 'homepage' && (
              <div className="space-y-8 relative z-10 font-mono text-slate-400 text-xs">
                
                {/* Header navbar mock */}
                <div 
                  onMouseEnter={() => setHighlightedElement('header')}
                  className="border border-dashed border-indigo-500/50 p-3 bg-indigo-950/20 rounded-xl flex items-center justify-between cursor-help hover:border-indigo-400 transition-colors"
                >
                  <span className="font-bold text-indigo-400">[Navbar: AI Solutions Logo]</span>
                  <div className="flex space-x-2 text-[10px] text-slate-500">
                    <span>[Home]</span> <span>[About]</span> <span>[Services]</span> <span>[Solutions]</span>
                  </div>
                  <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[9px]">[Secret /admin URL]</span>
                </div>

                {/* Hero section Mock */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  
                  {/* Left Column */}
                  <div 
                    onMouseEnter={() => setHighlightedElement('hero_text')}
                    className="border border-dashed border-indigo-500/50 p-5 bg-indigo-950/10 rounded-2xl space-y-4 cursor-help hover:border-indigo-400 transition-colors"
                  >
                    <span className="bg-indigo-950 border border-indigo-900/60 text-indigo-405 text-[9px] px-2 py-0.5 rounded font-bold uppercase">Badge tag</span>
                    <h2 className="text-sm font-black text-white leading-snug">
                      [X] H1 Main Title: <br />
                      Supercharge Operations with AI Solutions
                    </h2>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      [X] Sub-paragraph: Deploy intelligent workflow models, configure cognitive rule-based assistants...
                    </p>
                    <div className="flex space-x-2 pt-2">
                      <span className="px-3.5 py-1.5 bg-indigo-600 text-white rounded text-[10px] font-bold">[CTA: Consult AI]</span>
                      <span className="px-3.5 py-1.5 border border-slate-800 text-slate-400 rounded text-[10px] font-bold">[CTA: Book Demo]</span>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div 
                    onMouseEnter={() => setHighlightedElement('hero_image')}
                    className="border border-dashed border-indigo-500/50 aspect-video bg-slate-900/40 rounded-2xl flex flex-col items-center justify-center cursor-help hover:border-indigo-400 transition-colors text-center p-4 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 border-t border-b border-slate-800/60 transform rotate-12 scale-110 pointer-events-none" />
                    <div className="absolute inset-0 border-t border-b border-slate-800/60 transform -rotate-12 scale-110 pointer-events-none" />
                    
                    <span className="font-bold text-[10px] text-slate-500 relative z-10">[Futuristic AI Stock Image]</span>
                    <span className="text-[9px] text-slate-600 mt-1 relative z-10">37.77° N • Alice Node Active</span>
                  </div>

                </div>

                {/* Stats Row Mock */}
                <div 
                  onMouseEnter={() => setHighlightedElement('stats')}
                  className="border border-dashed border-indigo-500/50 p-4 bg-indigo-950/20 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 text-center cursor-help hover:border-indigo-400 transition-colors"
                >
                  {[
                    { val: '99.8%', lbl: 'Uptime SLA' },
                    { val: '15M+', lbl: 'Tasks Processed' },
                    { val: '40%', lbl: 'Cost Reduction' },
                    { val: '120%', lbl: 'Integration Nodes' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <span className="text-xs font-black text-indigo-400 block">{stat.val}</span>
                      <span className="text-[9px] text-slate-500 uppercase block">{stat.lbl}</span>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* 2. ALICE CHATBOT ANATOMY */}
            {activeTab === 'chatbot' && (
              <div className="space-y-8 relative z-10 font-mono text-slate-400 text-xs flex justify-center py-6">
                
                {/* Floating Widget Mockup */}
                <div className="w-80 border border-dashed border-indigo-500/60 rounded-3xl bg-slate-900 overflow-hidden shadow-2xl">
                  
                  {/* Widget Header */}
                  <div className="px-4 py-3 bg-gradient-to-r from-indigo-605 to-purple-600 text-white flex items-center justify-between">
                    <span className="font-bold text-[10px]">Alice • AI Solutions Assistant</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  </div>

                  {/* Body Stream Mockup */}
                  <div className="p-4 space-y-4 h-64 overflow-y-auto bg-slate-950">
                    
                    {/* Onboarding State Mock */}
                    <div 
                      onMouseEnter={() => setHighlightedElement('chatbot_onboarding')}
                      className="border border-dashed border-indigo-500/40 p-3 bg-indigo-950/20 rounded-xl space-y-2 text-center cursor-help"
                    >
                      <span className="text-[9px] font-bold block text-slate-400">Visitor Verification step</span>
                      <div className="space-y-1.5">
                        <span className="block w-full py-1 bg-slate-900 border border-slate-800 rounded text-[9px] text-left px-2">Name field...</span>
                        <span className="block w-full py-1 bg-slate-900 border border-slate-800 rounded text-[9px] text-left px-2">Email field...</span>
                      </div>
                      <span className="block w-full py-1 bg-indigo-650 text-white rounded text-[9px] font-bold">Start Conversation</span>
                    </div>

                    {/* Conversational Bubbles Mock */}
                    <div 
                      onMouseEnter={() => setHighlightedElement('chatbot_feed')}
                      className="space-y-2.5 cursor-help"
                    >
                      <div className="flex justify-end">
                        <span className="bg-indigo-600 text-white px-2.5 py-1.5 rounded-xl rounded-tr-none text-[9px]">Hello, show me services!</span>
                      </div>
                      <div className="flex justify-start">
                        <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1.5 rounded-xl rounded-tl-none text-[9px] leading-relaxed block w-[85%]">
                          Alice: We offer Cognitive AI, RPA Automation, Predictive Analytics...
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Footer Input Mock */}
                  <div className="p-3 border-t border-slate-800 bg-slate-900 flex items-center justify-between">
                    <span className="text-[9px] text-slate-500">[Type strategy inquiry...]</span>
                    <div className="flex space-x-1.5">
                      <span className="p-1 bg-slate-855 border border-slate-800 rounded text-[9px]" title="Launcher Datepicker">📅</span>
                      <span className="p-1 bg-indigo-600 text-white rounded text-[9px]">➡️</span>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* 3. ADMIN DASHBOARD BLUEPRINT */}
            {activeTab === 'admin' && (
              <div className="space-y-6 relative z-10 font-mono text-slate-400 text-xs">
                
                <div className="flex h-80 rounded-2xl overflow-hidden border border-dashed border-indigo-500/50">
                  
                  {/* Left Sidebar Mock */}
                  <div 
                    onMouseEnter={() => setHighlightedElement('admin_sidebar')}
                    className="w-1/4 bg-slate-900 border-r border-slate-850 p-3 space-y-4 cursor-help flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <span className="text-[9px] font-bold text-white block">AI Solutions Console</span>
                      <div className="space-y-1.5 text-[8px] text-slate-500">
                        <div className="bg-indigo-955 text-indigo-400 px-1.5 py-1 rounded">Dashboard</div>
                        <div>Inquiries</div>
                        <div>Event Management</div>
                        <div>Blog Management</div>
                        <div>Services</div>
                      </div>
                    </div>
                    <span className="text-[8px] text-slate-600">[Logout Session]</span>
                  </div>

                  {/* Main Panel Workspace Mock */}
                  <div className="flex-grow bg-slate-955 p-4 flex flex-col justify-between">
                    
                    {/* Top Bar */}
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                      <span className="text-[9px] text-slate-500 font-bold">[Header: Selected Section Manager]</span>
                      <span className="text-[8px] text-slate-600">[Search in panel...]</span>
                    </div>

                    {/* Operational telemetry chart Mock */}
                    <div 
                      onMouseEnter={() => setHighlightedElement('admin_chart')}
                      className="flex-grow flex items-end justify-around py-4 cursor-help bg-slate-900/30 rounded-xl border border-slate-900/60 my-2"
                    >
                      <div className="h-full w-full flex items-end justify-around px-4">
                        <div className="w-6 h-[40%] bg-indigo-600/65 rounded-t" />
                        <div className="w-6 h-[65%] bg-purple-655/65 rounded-t" />
                        <div className="w-6 h-[85%] bg-emerald-600/65 rounded-t" />
                        <div className="w-6 h-[50%] bg-amber-500/65 rounded-t" />
                      </div>
                    </div>

                    {/* Bottom Table mock */}
                    <div className="h-14 border border-slate-900 rounded-lg p-2 flex items-center justify-between text-[8px] text-slate-500">
                      <span>[Data list view]</span>
                      <span>[Download CSV Export]</span>
                      <span className="px-2 py-0.5 bg-indigo-950 border border-indigo-900 rounded text-indigo-400">[Add Direct Item]</span>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* 4. SERVICES & RECOMMENDER GRID */}
            {activeTab === 'services' && (
              <div className="space-y-6 relative z-10 font-mono text-slate-400 text-xs">
                
                {/* Category Filters Row */}
                <div className="flex justify-center space-x-2 border-b border-slate-900 pb-4">
                  <span className="px-2 py-1 bg-indigo-600 text-white rounded text-[9px] font-bold">[All]</span>
                  <span className="px-2 py-1 border border-slate-800 text-slate-500 rounded text-[9px]">[AI & ML]</span>
                  <span className="px-2 py-1 border border-slate-800 text-slate-500 rounded text-[9px]">[Automation]</span>
                  <span className="px-2 py-1 border border-slate-800 text-slate-500 rounded text-[9px]">[Analytics]</span>
                </div>

                {/* Grid layout */}
                <div 
                  onMouseEnter={() => setHighlightedElement('services_grid')}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 cursor-help"
                >
                  {[
                    { name: 'Cognitive Assistant AI', cat: 'AI & ML' },
                    { name: 'Process Automation (RPA)', cat: 'Automation' }
                  ].map((srv, i) => (
                    <div key={i} className="border border-dashed border-indigo-500/40 p-4 bg-slate-900/60 rounded-2xl relative">
                      <span className="absolute top-2 right-2 text-[8px] font-extrabold uppercase tracking-widest text-indigo-400 bg-indigo-955 border border-indigo-900 rounded px-1.5">{srv.cat}</span>
                      <h4 className="font-extrabold text-white text-xs mt-3">{srv.name}</h4>
                      <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">Context-aware conversational agents linked to MongoDB database stores...</p>
                      <span className="block w-full py-1.5 bg-slate-950 border border-slate-850 rounded text-center text-[9px] mt-4 font-bold">[Spec sheet button]</span>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* 5. FIGMA CODE GENERATOR */}
            {activeTab === 'figma' && (
              <div className="space-y-6 relative z-10 font-mono text-xs text-slate-300">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-indigo-400 uppercase">Interactive Figma Blueprint Pipeline</span>
                      <h4 className="text-xs font-bold text-white mt-1">Generate Copyable Vector Elements</h4>
                    </div>
                    <div className="flex space-x-2">
                      {['homepage', 'chatbot', 'dashboard'].map((temp) => (
                        <button
                          key={temp}
                          onClick={() => setFigmaTemplate(temp as any)}
                          className={`px-3 py-1 rounded text-[10px] font-bold capitalize border transition-all ${
                            figmaTemplate === temp
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400'
                          }`}
                        >
                          {temp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-405 leading-relaxed">
                    Figma parses SVG code directly from your clipboard! Simply click **"Copy Figma Vector Code"** below, open a file in Figma, and press **Ctrl+V** (or **Cmd+V**) to paste native, fully editable vector rectangles, layout frames, and labels.
                  </p>

                  <div className="relative">
                    <pre className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-[10px] text-indigo-300 overflow-x-auto max-h-44 scrollbar-thin">
                      {getFigmaSVGCode()}
                    </pre>
                    <button
                      onClick={handleCopyToClipboard}
                      className="absolute top-2 right-2 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-750 text-white font-bold rounded-lg text-[9px] flex items-center space-x-1.5 transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Figma Vector Code'}</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <h4 className="text-xs font-bold text-white">Figma JSON Schema (Plugin Ready)</h4>
                  <p className="text-[11px] text-slate-405">
                    For plugins like *JSON to Figma* or *Builder.io*, copy this JSON configuration representing frames, colors, and layout dimensions:
                  </p>
                  <pre className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-[10px] text-purple-300 overflow-x-auto">
                    {getFigmaJSONLayout()}
                  </pre>
                </div>
              </div>
            )}

          </div>

          {/* Right Side: Architectural Specifications Panel */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Legend & Instructions */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex items-center space-x-2 text-white">
                <Maximize2 className="w-5 h-5 text-indigo-500" />
                <h3 className="text-sm font-bold">Design Specifications</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hover over the dashed blocks in the blueprint canvas on the left to display its architectural specifications and UX constraints.
              </p>
            </div>

            {/* Live Annotation Output */}
            <div className="bg-gradient-to-br from-indigo-950 to-purple-950 border border-indigo-900/60 rounded-3xl p-6 shadow-md space-y-3 min-h-[160px] flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-300">Target Element Specs</span>
                <h4 className="text-xs font-bold text-white mt-1 capitalize">
                  {highlightedElement ? highlightedElement.replace('_', ' ') : 'No Element Selected'}
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {highlightedElement ? uxNotes[highlightedElement] : "Hover your mouse over any dashed blueprint element on the left to inspect its layout details, grid spans, and UX design decisions!"}
                </p>
              </div>
              <div className="flex items-center space-x-2 pt-4 border-t border-indigo-900/60 text-[9px] text-slate-400">
                <Columns className="w-4 h-4 text-indigo-400" />
                <span>Responsive flexbox column grids & ARIA accessibility compliant.</span>
              </div>
            </div>

            {/* Quick Tips Box */}
            {activeTab === 'figma' && (
              <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-3xl text-xs space-y-3">
                <h4 className="font-bold text-white">💡 Pro Tip for Figma Designers:</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-400 text-[11px]">
                  <li>Select **Homepage**, **Chatbot**, or **Dashboard** templates above.</li>
                  <li>Click the **"Copy Figma Vector Code"** button.</li>
                  <li>Go into Figma, open any design file.</li>
                  <li>Press **Ctrl+V** (or **Cmd+V**) anywhere on the canvas.</li>
                  <li>Voila! Complete native vector layout is drawn instantly.</li>
                </ol>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

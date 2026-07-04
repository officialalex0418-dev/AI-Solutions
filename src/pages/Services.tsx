import { useState } from 'react';
import { db, ServiceItem } from '../services/db';
import { Sparkles, Bot, Zap, BarChart3, Code, CheckCircle, ChevronRight } from 'lucide-react';

export default function Services() {
  const services = db.getServices();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // AI Recommendation Widget states
  const [businessArea, setBusinessArea] = useState('');
  const [scale, setScale] = useState('');
  const [primaryPain, setPrimaryPain] = useState('');
  const [recommendedService, setRecommendedService] = useState<ServiceItem | null>(null);

  const categories = ['All', 'AI & ML', 'Automation', 'Analytics', 'Prototyping'];

  const filteredServices = selectedCategory === 'All' 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  const getIcon = (category: string) => {
    switch (category) {
      case 'AI & ML':
        return <Bot className="w-5 h-5 text-indigo-500" />;
      case 'Automation':
        return <Zap className="w-5 h-5 text-purple-500" />;
      case 'Analytics':
        return <BarChart3 className="w-5 h-5 text-blue-500" />;
      default:
        return <Code className="w-5 h-5 text-emerald-500" />;
    }
  };

  const runRecommendation = () => {
    if (!businessArea || !scale || !primaryPain) return;

    // Dynamic evaluation logic
    let matchId = 's1'; // default Cognitive
    if (businessArea === 'workflows' || primaryPain === 'data-entry') {
      matchId = 's2'; // RPA Automation
    } else if (businessArea === 'dashboards' || primaryPain === 'forecasting') {
      matchId = 's3'; // Analytics
    } else if (businessArea === 'prototypes' || primaryPain === 'speed-to-market') {
      matchId = 's4'; // Prototyping
    } else {
      matchId = 's1'; // Cognitive Agent
    }

    const matched = services.find(s => s.id === matchId) || services[0];
    setRecommendedService(matched);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Product Capabilities</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            State-of-the-Art Technology Services
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Browse our live service catalog. Integrate with webhooks, database state synchronizations, and real-time analytical loops.
          </p>

          {/* Premium Landing Area Image for Services page */}
          <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
            <img 
              src="https://images.pexels.com/photos/8728291/pexels-photo-8728291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" 
              alt="Interactive tablet and high-tech system layout" 
              className="w-full h-64 sm:h-80 object-cover" 
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold border transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {filteredServices.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 relative group bg-slate-100">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="flex items-center space-x-2 mb-3">
                  {getIcon(item.category)}
                  <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{item.category}</h3>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2">{item.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
              
              <button
                onClick={() => setSelectedService(item)}
                className="mt-6 w-full py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-855 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Learn More Details
              </button>
            </div>
          ))}
        </div>

        {/* Service Detail Dialog Modal */}
        {selectedService && (
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-200 relative">
              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6">
                <img src={selectedService.image} alt={selectedService.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                {selectedService.category} Architecture
              </span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1.5 mb-3">
                {selectedService.name}
              </h3>
              <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed mb-6">
                {selectedService.description}
              </p>
              <div className="space-y-2.5 mb-6">
                <div className="flex items-center text-xs text-slate-600 dark:text-slate-350">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-2" />
                  <span>Dynamic database listeners & webhook triggers</span>
                </div>
                <div className="flex items-center text-xs text-slate-600 dark:text-slate-350">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-2" />
                  <span>Custom visual flows & admin configuration dashboards</span>
                </div>
                <div className="flex items-center text-xs text-slate-600 dark:text-slate-350">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-2" />
                  <span>Secure multi-tenant database isolated storage</span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Recommendation Widget Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-550/10 rounded-full blur-3xl -z-10 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs font-bold text-indigo-300 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Cognitive Recommender</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight">
                Confused on which automation works best? Try our AI Recommender.
              </h2>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Select your business constraints, main team bottlenecks, and immediate technical goals. Our algorithms will query the exact service architecture from MongoDB to suggest the perfect fit.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-2">1. Target Business Specialty</label>
                <select
                  value={businessArea}
                  onChange={(e) => setBusinessArea(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Select area --</option>
                  <option value="support">Customer Service Support & Chatbots</option>
                  <option value="workflows">Backend RPA Workflow Redundancy</option>
                  <option value="dashboards">Data Intelligence & Dynamic Analytics</option>
                  <option value="prototypes">Design Mockups & Prototyping Code</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-2">2. Corporate Scale</label>
                <select
                  value={scale}
                  onChange={(e) => setScale(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Select scale --</option>
                  <option value="startup">Startup / High-Growth Scaleup</option>
                  <option value="mid">Mid-Market Corporate Entity</option>
                  <option value="fortune">Global Fortune 500 Enterprise</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-2">3. Immediate Operational Pain Point</label>
                <select
                  value={primaryPain}
                  onChange={(e) => setPrimaryPain(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Select pain point --</option>
                  <option value="support-wait">Long support waiting hours / high agent turn-over</option>
                  <option value="data-entry">Heavy manual spreadsheet copy-pasting and validation</option>
                  <option value="forecasting">Lacking clear projections or predictive price modeling</option>
                  <option value="speed-to-market">Slow prototype execution and engineering bottlenecks</option>
                </select>
              </div>

              <button
                onClick={runRecommendation}
                className="w-full py-3 bg-gradient-to-r from-indigo-650 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center space-x-1.5"
              >
                <span>Analyze & Recommend</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Output Recommend Section */}
              {recommendedService && (
                <div className="mt-6 p-4 bg-indigo-950/50 border border-indigo-500/30 rounded-xl animate-in slide-in-from-top-4 duration-300">
                  <div className="flex items-center space-x-2 text-indigo-400 mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold">AI Match Recommended:</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-white">{recommendedService.name}</h4>
                  <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{recommendedService.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-indigo-300 uppercase font-bold bg-indigo-950/50 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                      Category: {recommendedService.category}
                    </span>
                    <button
                      onClick={() => setSelectedService(recommendedService)}
                      className="text-[11px] text-indigo-300 hover:text-indigo-200 font-semibold flex items-center space-x-1"
                    >
                      <span>Full Spec Sheet</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

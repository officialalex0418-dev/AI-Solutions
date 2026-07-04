import { FileText, TrendingUp, CheckCircle, Building2 } from 'lucide-react';

export default function Portfolio() {
  const caseStudies = [
    {
      title: "Automating Legacy Support for Nexus Corp",
      client: "Nexus Corp (CTO: Jonathan Fletcher)",
      icon: <Building2 className="w-6 h-6 text-indigo-600" />,
      problem: "Customer ticket response times exceeded 14 hours due to manual verification of legacy relational databases.",
      solution: "Deployed AI Solutions Cognitive Assistant. Deployed live database listener pipelines that auto-verify accounts and resolve queries.",
      results: "Average support waiting time slashed from 14 hours to less than 2 minutes. Customer satisfaction rate reached 94%.",
      metrics: "85% Auto-Resolution Rate",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Hyper-Automation Workflows at Dupont & Partners",
      client: "Dupont & Partners (Head of Ops: Isabella Dupont)",
      icon: <FileText className="w-6 h-6 text-purple-600" />,
      problem: "Operational staff spent 30 hours weekly copy-pasting data from incoming supplier PDFs into legacy databases.",
      solution: "Built a bespoke Robotic Process Automation (RPA) pipeline that automatically extracts supply line tables and syncs values.",
      results: "Manual labor completely eliminated. Over 180 work hours saved weekly across global operations hubs.",
      metrics: "180+ Hours Saved Weekly",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Case Studies</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            Proven Enterprise Solutions
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Explore detailed Problem-Solution-Results analyses of our top digital integrations.
          </p>

          {/* Premium Landing Area Image for Solutions page */}
          <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
            <img 
              src="https://images.pexels.com/photos/30547618/pexels-photo-30547618.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" 
              alt="Technology network matrix design" 
              className="w-full h-64 sm:h-80 object-cover" 
            />
          </div>
        </div>

        {/* Case Studies list */}
        <div className="space-y-16">
          {caseStudies.map((study, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-8"
            >
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden">
                <img src={study.image} alt={study.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                      {study.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block">Enterprise Case Study</span>
                      <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{study.client}</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4">
                    {study.title}
                  </h3>

                  <div className="space-y-4 text-xs">
                    <div>
                      <span className="font-bold text-red-550 dark:text-red-400 block">⚠️ The Problem</span>
                      <p className="text-slate-555 dark:text-slate-405 leading-relaxed mt-0.5">{study.problem}</p>
                    </div>
                    <div>
                      <span className="font-bold text-indigo-650 dark:text-indigo-400 block">⚡ The Solution</span>
                      <p className="text-slate-555 dark:text-slate-405 leading-relaxed mt-0.5">{study.solution}</p>
                    </div>
                    <div>
                      <span className="font-bold text-emerald-600 dark:text-emerald-450 block">✅ The Results</span>
                      <p className="text-slate-555 dark:text-slate-405 leading-relaxed mt-0.5">{study.results}</p>
                    </div>
                  </div>
                </div>

                {/* Metric highlight */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-indigo-655 dark:text-indigo-400 font-extrabold text-sm">
                    <TrendingUp className="w-5 h-5 text-indigo-500" />
                    <span>{study.metrics}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-[11px] text-emerald-600 dark:text-emerald-450 font-bold">
                    <CheckCircle className="w-4 h-4" />
                    <span>Fully Integrated</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

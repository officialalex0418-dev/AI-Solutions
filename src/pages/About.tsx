import { Target, Eye, Cpu, Users, ShieldCheck } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Target className="w-6 h-6 text-indigo-600" />,
      title: "Our Mission",
      desc: "To democratize advanced enterprise intelligence by delivering highly adaptive, secure, and context-aware cognitive agents that synchronize perfectly with live operational databases."
    },
    {
      icon: <Eye className="w-6 h-6 text-purple-600" />,
      title: "Our Vision",
      desc: "A hyper-automated future where enterprise executives deploy fully autonomous workflow robots in seconds, reducing manual redundant tasks to zero and enabling teams to focus purely on creative endeavors."
    }
  ];

  const innovations = [
    {
      icon: <Cpu className="w-5 h-5 text-indigo-500" />,
      title: "Cognitive Context Linking",
      desc: "Unlike general AI, AI Solutions syncs live MERN models (services, events, contact leads) into chat logic instantly for dynamic response generation."
    },
    {
      icon: <Users className="w-5 h-5 text-purple-500" />,
      title: "High-Fidelity Collaboration",
      desc: "Our platform features seamless role-based admin controls, audit trails, and real-time webhook listeners built on secure architectures."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      title: "JWT & Encryption Protocols",
      desc: "All communications undergo strict authorization checks. Custom data remains fully private and strictly compliant with international standards."
    }
  ];

  const team = [
    {
      name: "Dr. Laxmi Sah",
      role: "Chief AI Architect & Founder",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Pioneered cognitive database structures. Former senior director at AI labs."
    },
    {
      name: "Sarah Jenkins",
      role: "VP Operations & SaaS Systems",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      bio: "Specializes in robotic workflow orchestration templates and operational scaling."
    },
    {
      name: "Michael Zhang",
      role: "Principal Software Engineer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      bio: "Full-stack specialist with extensive experience building secure MERN architectures."
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Company Overview</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            Pioneering the Future of Hyper-Automation
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Founded in 2024, AI Solution bridges the gap between corporate database silos and conversational AI models. Our unified environment handles support routing, scheduling, workshop registry, and analytical insights.
          </p>

          {/* Premium Landing Area Image for About page */}
          <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
            <img 
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" 
              alt="Digital projection on technician" 
              className="w-full h-64 sm:h-80 object-cover" 
            />
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl shadow-sm relative hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-indigo-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6">
                {val.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{val.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Innovation highlights */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-8 sm:p-12 mb-20 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">AI Innovation Highlights</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Our proprietary software modules offer state-of-the-art technical advantages.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {innovations.map((inno, idx) => (
              <div key={idx} className="space-y-3">
                <div className="w-9 h-9 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600">
                  {inno.icon}
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{inno.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{inno.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Our Leadership & Advisory Team</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Meet the minds behind the technology platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-indigo-100 dark:ring-slate-800 mb-4"
                />
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{member.name}</h4>
                <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mt-1">
                  {member.role}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

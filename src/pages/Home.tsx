import { useState } from 'react';
import { Bot, Sparkles, Zap, BarChart3, Code, ArrowRight, CheckCircle, Star, CheckCircle2 } from 'lucide-react';
import { db } from '../services/db';

interface HomeProps {
  setCurrentTab: (tab: string) => void;
}

export default function Home({ setCurrentTab }: HomeProps) {
  const services = db.getServices();
  const [userReviews, setUserReviews] = useState(() => db.getReviews());
  
  // Review form states
  const [reviewName, setReviewName] = useState('');
  const [reviewRole, setReviewRole] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewMessage) return;

    db.createReview({
      name: reviewName,
      role: reviewRole || 'Customer',
      rating: reviewRating,
      message: reviewMessage
    });

    setUserReviews(db.getReviews());
    setReviewSubmitted(true);
    setReviewName('');
    setReviewRole('');
    setReviewRating(5);
    setReviewMessage('');
    setTimeout(() => setReviewSubmitted(false), 4000);
  };
  const stats = [
    { value: '99.8%', label: 'Uptime SLA Guaranteed' },
    { value: '15M+', label: 'AI Tasks Processed' },
    { value: '40%', label: 'Average Cost Reduction' },
    { value: '120+', label: 'Enterprise Integration Nodes' }
  ];

  const testimonials = [
    {
      quote: "AI Solutions completely automated our invoice ingestion and CRM updates. Our back-office team now handles 3x the volume with zero errors.",
      author: "Sarah Jenkins",
      role: "VP Operations, FinTech Global",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "The Cognitive Assistant is a game-changer. It resolved 60% of our customer inquiries instantly and books sales calls directly to our sales calendar.",
      author: "David Miller",
      role: "Director of Support, CloudSphere",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
    }
  ];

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

  return (
    <div className="relative w-full overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32">
        {/* Background Glows */}
        <div className="absolute top-12 left-1/4 w-96 h-96 bg-indigo-600/10 dark:bg-indigo-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="text-center max-w-4xl mx-auto">
          {/* Pill tag */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900 rounded-full text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-6 animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unveiling AI Solution SaaS Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Supercharge Business Operations with{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              AI Solution
            </span>
          </h1>

          {/* Premium Landing Area Image */}
          <div className="mt-10 max-w-4xl mx-auto rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl relative group">
            <img 
              src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" 
              alt="AI Solution Platform Hero Overview" 
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-[1.01] transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
              <div className="text-left">
                <span className="text-[9px] font-extrabold bg-indigo-600 text-white uppercase tracking-widest px-3 py-1 rounded-full">Platform Telemetry Node</span>
                <h3 className="text-sm font-bold text-white mt-2">Alice Cognitive Orchestrator - V2.4 Active</h3>
              </div>
            </div>
          </div>

          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Deploy intelligent workflow models, configure cognitive rule-based assistants, host workshops, and monitor unified metrics inside a secure workspace.
          </p>

          {/* Hero Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setCurrentTab('chatbot-page')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all duration-200"
            >
              <span>Consult AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentTab('contact')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-850 font-bold text-sm rounded-2xl shadow-sm hover:scale-[1.02] transition-all duration-200"
            >
              <span>Book Live Demo</span>
            </button>
          </div>

          {/* Simple checklist */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-1.5" /> No Credit Card Required</span>
            <span className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-1.5" /> 14-Day Complete Trial</span>
            <span className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-emerald-500 mr-1.5" /> Dynamic Database Sync</span>
          </div>
        </div>
      </div>

      {/* High-fidelity Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-y border-slate-200/75 dark:border-slate-900/60 bg-white dark:bg-slate-950/30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-455 font-semibold mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Services Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Dynamic Services</h2>
          <p className="text-3xl font-extrabold text-slate-950 dark:text-white mt-2 leading-snug">
            Architected for Autonomous Enterprise Automation
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
            Leverage intelligent automation models integrated directly with your transactional data stores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl hover:border-indigo-500/30 dark:hover:border-indigo-500/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-5">
                  {getIcon(service.category)}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{service.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
              <button
                onClick={() => setCurrentTab('services')}
                className="mt-6 w-full py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center space-x-1"
              >
                <span>Deep Dive Details</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial/Social Proof */}
      <div className="bg-indigo-50/40 dark:bg-slate-950/40 py-24 border-t border-slate-150 dark:border-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-450">Endorsements</h2>
              <p className="text-3xl font-black text-slate-950 dark:text-white mt-2 leading-snug">
                What Industry Leaders Are Saying
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                We help operational executives, data scientists, and VP architects deliver consistent bottom-line improvements.
              </p>
              <div className="mt-8 flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-sm cursor-pointer hover:underline" onClick={() => setCurrentTab('portfolio')}>
                <span>Explore our case studies portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((item, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 text-amber-450 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs italic text-slate-600 dark:text-slate-355 leading-relaxed">
                      "{item.quote}"
                    </p>
                  </div>
                  <div className="mt-6 flex items-center space-x-3 border-t border-slate-100 dark:border-slate-850 pt-4">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-100 dark:ring-slate-800"
                    />
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{item.author}</h4>
                      <p className="text-[10px] text-slate-400">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* User Reviews Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Customer Reviews</h2>
          <p className="text-3xl font-black text-slate-950 dark:text-white mt-2 leading-snug">
            What Our Clients Say
          </p>
        </div>

        {/* Display User Reviews */}
        {userReviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {userReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl shadow-sm"
              >
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs italic text-slate-600 dark:text-slate-400 leading-relaxed">"{review.message}"</p>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-850">
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{review.name}</h4>
                  <p className="text-[10px] text-slate-400">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Submit Review Form */}
        <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 text-center">Share Your Experience</h3>
          
          {reviewSubmitted ? (
            <div className="text-center py-6 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Thank you for your review!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Your Role (e.g. CTO)"
                  value={reviewRole}
                  onChange={(e) => setReviewRole(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1.5">Rating</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewRating(s)}
                      className="focus:outline-none"
                    >
                      <Star className={`w-6 h-6 transition-colors ${s <= reviewRating ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                required
                rows={3}
                placeholder="Share your experience with AI Solutions..."
                value={reviewMessage}
                onChange={(e) => setReviewMessage(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-750 to-purple-700 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-2xl -z-10" />
          <h2 className="text-3xl font-extrabold text-white leading-snug">
            Ready to scale operations? Talk to our Cognitive Assistant.
          </h2>
          <p className="text-xs text-indigo-100 max-w-xl mx-auto mt-3 leading-relaxed">
            Schedule a live consultation slot using our interactive chatbot. Fully integrated with direct Nodemailer confirmations.
          </p>
          <button
            onClick={() => setCurrentTab('chatbot-page')}
            className="mt-8 px-8 py-3.5 bg-white text-indigo-600 font-bold text-xs rounded-2xl hover:bg-indigo-50 transition-all shadow-lg shadow-indigo-950/20"
          >
            Interact with AI Assistant
          </button>
        </div>
      </div>
    </div>
  );
}

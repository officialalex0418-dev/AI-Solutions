import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Events from './pages/Events';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ChatbotPage from './pages/ChatbotPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import FloatingChatbot from './components/FloatingChatbot';
import WireframeExplorer from './pages/WireframeExplorer';
import Gallery from './pages/Gallery';
import { Bot } from 'lucide-react';

import { useEffect } from 'react';
import { db } from './services/db';

function AppContent() {
  const [currentTab, setCurrentTab] = useState('home');
  const [sessionUpdated, setSessionUpdated] = useState(0);

  const handleLoginSuccess = () => {
    setSessionUpdated(prev => prev + 1);
  };

  // Listen to path changes or simple hash routing to support '/admin' URL access
  useEffect(() => {
    const handleURLRouting = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/admin' || path.endsWith('/admin') || hash === '#/admin' || hash === '#admin') {
        const session = db.getCurrentSession();
        if (session) {
          setCurrentTab('admin-dashboard');
        } else {
          setCurrentTab('admin-login');
        }
      }
    };

    // Run on mount and setup popstate listeners
    handleURLRouting();
    window.addEventListener('popstate', handleURLRouting);
    window.addEventListener('hashchange', handleURLRouting);
    return () => {
      window.removeEventListener('popstate', handleURLRouting);
      window.removeEventListener('hashchange', handleURLRouting);
    };
  }, [sessionUpdated]);

  // Simple print hook to satisfy TS unused state warning
  if (sessionUpdated === -1) {
    console.log(sessionUpdated);
  }

  // Simple Router Switch
  const renderMainContent = () => {
    switch (currentTab) {
      case 'home':
        return <Home setCurrentTab={setCurrentTab} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'portfolio':
        return <Portfolio />;
      case 'events':
        return <Events />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'chatbot-page':
        return <ChatbotPage />;
      case 'admin-login':
        return <AdminLogin setCurrentTab={setCurrentTab} onLoginSuccess={handleLoginSuccess} />;
      case 'admin-dashboard':
        return <AdminDashboard setCurrentTab={setCurrentTab} />;
      case 'wireframe':
        return <WireframeExplorer />;
      case 'gallery':
        return <Gallery />;
      default:
        return <Home setCurrentTab={setCurrentTab} />;
    }
  };

  const isAdminPage = currentTab === 'admin-dashboard' || currentTab === 'admin-login';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-slate-200 transition-colors duration-300">
      {/* Navbar - hidden on admin pages */}
      {!isAdminPage && <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />}

      {/* Main Body Content */}
      <main className="flex-grow">
        {renderMainContent()}
      </main>

      {/* Global Floating Chatbot Widget (hidden on admin pages) */}
      {!isAdminPage && <FloatingChatbot />}

      {/* Footer (hidden on admin pages) */}
      {!isAdminPage && <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 text-xs py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Left Brand Bio */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentTab('home')}>
              <div className="p-2 bg-indigo-600 rounded-lg text-white">
                <Bot className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-white tracking-tight">AI Solutions</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Deploy advanced cognitive workflows, verify custom analytical telemetry, and schedule direct corporate deep dives in seconds.
            </p>
            <div className="flex space-x-4 pt-2 text-sm">
              <a href="#" className="hover:text-white transition-colors" title="Twitter">🐦 X</a>
              <a href="#" className="hover:text-white transition-colors" title="LinkedIn">💼 LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors" title="GitHub">🐙 GitHub</a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform Modules</h4>
            <ul className="space-y-2.5 text-[11px]">
              {['home', 'about', 'services', 'portfolio', 'events', 'blog'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => setCurrentTab(item)}
                    className="hover:text-white capitalize transition-colors text-left"
                  >
                    {item} page
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Advisory Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Enterprise Specs</h4>
            <ul className="space-y-2.5 text-[11px]">
              <li><button onClick={() => setCurrentTab('chatbot-page')} className="hover:text-white transition-colors">Live AI Copilot</button></li>
              <li><button onClick={() => setCurrentTab('contact')} className="hover:text-white transition-colors">Custom Quoting Form</button></li>
              <li><button onClick={() => setCurrentTab('wireframe')} className="hover:text-white text-left transition-colors font-bold text-indigo-400">📐 UI/UX Wireframe Explorer</button></li>
              <li><a href="#" className="hover:text-white transition-colors">General Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SLA Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter & Support */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-[10px] leading-relaxed text-slate-400">
              Get technical specifications, workshop timelines, and RPA workflow patches directly in your inbox.
            </p>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to AI Solutions telemetry feeds!'); }} className="flex">
              <input
                type="email"
                required
                placeholder="email@example.com"
                className="px-3 py-2 bg-slate-850 border border-slate-800 rounded-l-lg text-[10px] text-white focus:outline-none w-full"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-750 text-white font-bold text-[10px] px-3.5 rounded-r-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-850 text-center text-[10px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 AI Solutions Technologies Inc. All rights reserved worldwide.</p>
        </div>
      </footer>}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

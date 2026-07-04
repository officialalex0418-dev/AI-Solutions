import { useState, useEffect, useRef } from 'react';
import { db, ChatMessage } from '../services/db';
import { Bot, User as UserIcon, Send, Sparkles, Calendar, ArrowRight, CheckCircle } from 'lucide-react';

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Booking state - asks for name & email only when booking
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef('page_visitor_' + Math.random().toString(36).substring(2, 8));

  // Seed welcome message on mount
  useEffect(() => {
    const welcomeMsg: ChatMessage = {
      id: 'c_welcome',
      userName: 'Alice',
      email: sessionId.current,
      message: `Hello! 👋 I'm Alice, your AI Solutions assistant. I can help you with:\n\n1. Learn about our services & products\n2. Browse upcoming events & workshops\n3. Read our latest blog articles\n4. Book a free consultation demo\n5. Get pricing information\n\nHow can I help you today?`,
      senderType: 'bot',
      timestamp: new Date().toISOString()
    };
    setMessages([welcomeMsg]);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showBooking, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: 'c' + Math.random().toString(36).substring(2, 11),
      userName: 'Visitor',
      email: sessionId.current,
      message: text,
      senderType: 'user',
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = db.askAI('Visitor', sessionId.current, text);
      const botMsg: ChatMessage = {
        id: 'c' + Math.random().toString(36).substring(2, 11),
        userName: 'Alice',
        email: sessionId.current,
        message: aiResponse.botResponse,
        senderType: 'bot',
        timestamp: new Date().toISOString()
      };
      setMessages([...updatedMessages, botMsg]);
      setIsTyping(false);

      if (aiResponse.actionRequired === 'SHOW_CALENDAR') {
        setShowBooking(true);
      }
    }, 800);
  };

  const handleSendMessageForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    const text = inputMessage;
    setInputMessage('');
    handleSend(text);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingName || !bookingEmail) return;

    db.createAppointment({
      name: bookingName,
      email: bookingEmail,
      datetime: bookingDate
    });

    setBookingSuccess(true);
    setShowBooking(false);

    const confirmMsg: ChatMessage = {
      id: 'c' + Math.random().toString(36).substring(2, 11),
      userName: 'Alice',
      email: sessionId.current,
      message: `📅 Wonderful, ${bookingName}! Your consultation is confirmed for ${new Date(bookingDate).toLocaleString()}. A confirmation email has been sent to ${bookingEmail}. We look forward to speaking with you!`,
      senderType: 'bot',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, confirmMsg]);

    setTimeout(() => {
      setBookingSuccess(false);
      setBookingDate('');
      setBookingName('');
      setBookingEmail('');
    }, 6000);
  };

  const suggestedPrompts = [
    "What AI services do you offer?",
    "Show me upcoming events",
    "Book a free consultation demo",
    "Tell me about the company",
    "Recommend blog articles"
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 min-h-[calc(100vh-4rem)] flex flex-col font-sans">
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6 h-[calc(100vh-5rem)]">
        
        {/* Left Sidebar: Suggested Prompts */}
        <div className="lg:w-1/4 flex flex-col justify-between space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600">
              <Sparkles className="w-5 h-5" />
              <h3 className="text-xs font-bold uppercase tracking-wider">Quick Questions</h3>
            </div>
            
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Click any suggestion below or type your own question. Alice will answer using live data from our database.
            </p>

            <div className="space-y-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:border-indigo-500/35 rounded-xl text-[11px] text-slate-600 dark:text-slate-300 font-medium hover:bg-white dark:hover:bg-slate-900 transition-all flex items-center justify-between group"
                >
                  <span>{prompt}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors flex-shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-3xl p-6 shadow-lg hidden lg:block">
            <Calendar className="w-8 h-8 mb-4" />
            <h4 className="text-sm font-bold">Book a Free Demo</h4>
            <p className="text-[11px] text-indigo-100 mt-1.5 leading-relaxed">
              Click the calendar icon in the chat input or say "book a demo" to schedule a free strategy consultation.
            </p>
          </div>
        </div>

        {/* Right Chat panel */}
        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-9 h-9 bg-indigo-50 dark:bg-slate-850 rounded-full flex items-center justify-center text-indigo-600">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white dark:border-slate-900" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Alice • AI Solutions Workspace</h4>
                <p className="text-[10px] text-slate-400">Ask anything — powered by live database</p>
              </div>
            </div>
          </div>

          {/* Chat Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30 dark:bg-slate-950/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3.5 ${
                  msg.senderType === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 shadow-sm ${
                    msg.senderType === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-305'
                  }`}
                >
                  {msg.senderType === 'user' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                
                <div className="max-w-[70%] space-y-1">
                  <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase block px-1">
                    {msg.senderType === 'user' ? 'You' : 'Alice'}
                  </span>
                  <div
                    className={`px-4 py-3.5 rounded-2xl text-xs shadow-sm whitespace-pre-line leading-relaxed ${
                      msg.senderType === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-none'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-850'
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              </div>
            ))}

            {/* In-chat booking panel - asks for Name & Email here */}
            {showBooking && (
              <div className="bg-indigo-50/80 dark:bg-indigo-950/10 border border-indigo-100 dark:border-indigo-900/45 max-w-sm p-5 rounded-2xl space-y-3 ml-12">
                <div className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-400">
                  <Calendar className="w-4 h-4 animate-bounce" />
                  <h5 className="text-xs font-bold">Book Free Consultation</h5>
                </div>
                <form onSubmit={handleBook} className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="datetime-local"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold rounded-lg transition-colors"
                    >
                      Confirm Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBooking(false)}
                      className="px-3 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-bold rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {bookingSuccess && (
              <div className="flex items-center space-x-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/20 p-4 rounded-2xl text-xs max-w-sm ml-12">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>Booking confirmed! Check inbox for confirmation.</span>
              </div>
            )}

            {isTyping && (
              <div className="flex items-start space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Bot className="w-4 h-4 animate-pulse text-indigo-600" />
                </div>
                <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850 shadow-sm flex space-x-1.5 items-center">
                  <span className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessageForm} className="p-4 border-t border-slate-100 dark:border-slate-850 flex space-x-2 items-center">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white"
            />
            
            <button
              type="button"
              onClick={() => setShowBooking(true)}
              title="Book a Demo"
              className="p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-indigo-600 dark:text-indigo-400 transition-colors flex-shrink-0"
            >
              <Calendar className="w-4 h-4" />
            </button>

            <button
              type="submit"
              className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/10 transition-colors flex-shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

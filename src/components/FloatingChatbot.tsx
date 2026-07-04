import { useState, useEffect, useRef } from 'react';
import { db, ChatMessage } from '../services/db';
import { MessageSquare, X, Send, Calendar, CheckCircle2, Bot, User as UserIcon } from 'lucide-react';

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef('visitor_' + Math.random().toString(36).substring(2, 8));

  // Auto seed a welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMsg: ChatMessage = {
        id: 'c_welcome',
        userName: 'Alice',
        email: sessionId.current,
        message: `Hello! 👋 I'm Alice, your AI Solutions assistant. I can help you with:\n\n1. Learn about our services & products\n2. Browse upcoming events & workshops\n3. Read our latest blog articles\n4. Book a free consultation demo\n5. Get pricing information\n\nHow can I help you today?`,
        senderType: 'bot',
        timestamp: new Date().toISOString()
      };
      setMessages([welcomeMsg]);
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showBooking]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setInputMessage('');

    // Add user message to local state
    const userMsg: ChatMessage = {
      id: 'c' + Math.random().toString(36).substring(2, 11),
      userName: 'Visitor',
      email: sessionId.current,
      message: userText,
      senderType: 'user',
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    // Get bot response
    const aiResponse = db.askAI('Visitor', sessionId.current, userText);

    const botMsg: ChatMessage = {
      id: 'c' + Math.random().toString(36).substring(2, 11),
      userName: 'Alice',
      email: sessionId.current,
      message: aiResponse.botResponse,
      senderType: 'bot',
      timestamp: new Date().toISOString()
    };

    setMessages([...updatedMessages, botMsg]);

    if (aiResponse.actionRequired === 'SHOW_CALENDAR') {
      setShowBooking(true);
    }
  };

  const handleBookAppointment = (e: React.FormEvent) => {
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
      message: `📅 Wonderful, ${bookingName}! Your strategy session is confirmed for ${new Date(bookingDate).toLocaleString()}. A confirmation email has been sent to ${bookingEmail}. We look forward to speaking with you!`,
      senderType: 'bot',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, confirmMsg]);

    setTimeout(() => {
      setBookingSuccess(false);
      setBookingDate('');
      setBookingName('');
      setBookingEmail('');
    }, 5000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full shadow-2xl hover:scale-105 transition-all duration-300 focus:outline-none group relative"
        >
          <span className="absolute right-full mr-3 px-3 py-1.5 bg-slate-900 text-xs text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
            Need Help? Chat with Alice
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-ping" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {/* Chat Widget Panel */}
      {isOpen && (
        <div className="w-96 h-[520px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden transition-all duration-300">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-9 h-9 bg-white/15 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-indigo-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm tracking-wide">Alice • AI Solutions</h4>
                <p className="text-xs text-indigo-100 flex items-center space-x-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online • Ready to Help</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body - Direct Chat (No Onboarding) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-slate-950">
            {/* Chat Bubble Feed */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-2 ${
                  msg.senderType === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    msg.senderType === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {msg.senderType === 'user' ? <UserIcon className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div
                  className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs shadow-sm whitespace-pre-line ${
                    msg.senderType === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-800/50'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}

            {/* Booking form - Asks for Full Name & Email only when booking */}
            {showBooking && (
              <div className="bg-indigo-50 dark:bg-slate-900 border border-indigo-100 dark:border-indigo-950 p-4 rounded-2xl space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-400">
                  <Calendar className="w-4 h-4 animate-bounce" />
                  <h5 className="text-xs font-bold">Book a Free Demo / Consultation</h5>
                </div>
                <form onSubmit={handleBookAppointment} className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="datetime-local"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold py-1.5 rounded-lg transition-colors"
                    >
                      Confirm Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBooking(false)}
                      className="bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-300 text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {bookingSuccess && (
              <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/30 p-3 rounded-xl text-xs animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-500" />
                <span>Booking confirmed! Email confirmation sent.</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form - Always visible */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex space-x-2 items-center">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={() => setShowBooking(true)}
              title="Book a Demo"
              className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-indigo-600 dark:text-indigo-400 transition-colors"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

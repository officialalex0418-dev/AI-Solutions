import { useState } from 'react';
import { db, EventItem } from '../services/db';
import { Calendar, MapPin, Users, Sparkles, CheckCircle, Check } from 'lucide-react';

export default function Events() {
  const [events, setEvents] = useState<EventItem[]>(() => db.getEvents());
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !name || !email) return;

    const result = db.registerForEvent(selectedEvent.id, { name, email });
    if (result.success) {
      setSuccessMessage(result.message);
      setErrorMessage('');
      setName('');
      setEmail('');
      // Reload events list to update registrants count
      setEvents(db.getEvents());
      setTimeout(() => {
        setSuccessMessage('');
        setSelectedEvent(null);
      }, 4000);
    } else {
      setErrorMessage(result.message);
    }
  };

  // Auto decide which is a past event and which is an upcoming event by comparing with current date & time
  const now = new Date();
  const upcomingEvents = events.filter(e => new Date(e.date) >= now);
  const pastEvents = events.filter(e => new Date(e.date) < now);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">AI Solution Community</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            Workshops & Live Innovation Events
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Sign up for dynamic live sessions. Registration entries instantly update the dashboard and dispatch simulated welcome credentials.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-20">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Upcoming Events</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row"
              >
                <div className="md:w-2/5 min-h-[200px] bg-slate-100 relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-3 left-3 bg-slate-900/85 text-white text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center space-x-1 backdrop-blur-sm">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="md:w-3/5 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">{event.title}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-[10px] text-slate-550 dark:text-slate-405">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center text-[10px] text-slate-550 dark:text-slate-405">
                      <Users className="w-3.5 h-3.5 mr-1.5 text-purple-500" />
                      <span>{event.registrants?.length || 0} Registrants Already</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="mt-5 w-full py-2.5 bg-indigo-600 hover:bg-indigo-750 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Register For Ticket
                  </button>
                </div>
              </div>
            ))}
            {upcomingEvents.length === 0 && (
              <div className="col-span-2 text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
                No upcoming events scheduled at the moment.
              </div>
            )}
          </div>
        </div>

        {/* Past Events Gallery */}
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>Past Innovations & Summits</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm"
              >
                <div className="aspect-video bg-slate-150 relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale" />
                  <span className="absolute top-3 right-3 bg-slate-900/85 text-white text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">
                    Past Event
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">{event.title}</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-3">
                    <span className="text-[10px] text-slate-400 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(event.date).toLocaleDateString()}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-450 font-bold flex items-center">
                      <Check className="w-3 h-3 mr-1" /> Finished
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {pastEvents.length === 0 && (
              <div className="col-span-3 text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
                No past events in registry.
              </div>
            )}
          </div>
        </div>

        {/* Ticket Registration Modal dialog */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-55 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-200 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-indigo-600">
                  <Sparkles className="w-4.5 h-4.5 animate-bounce" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Event Pass Registration</h3>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>

              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2">{selectedEvent.title}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                Your ticket confirmation code and location coordinates will be sent dynamically via our simulated email notification system.
              </p>

              {successMessage ? (
                <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-455 p-4 rounded-2xl text-xs border border-emerald-100 dark:border-emerald-900/30 mb-2 animate-in fade-in">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>{successMessage}</span>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@rivera.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-[10px] text-red-500 font-bold bg-red-50 dark:bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-100 dark:border-red-900/20">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-750 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/10 transition-colors"
                  >
                    Confirm Free Ticket
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

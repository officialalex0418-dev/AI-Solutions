import { useState } from 'react';
import { db } from '../services/db';
import { Mail, Phone, MapPin, Shield, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    db.createInquiry({
      name,
      email,
      phone,
      company,
      country,
      jobTitle,
      message
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setCountry('');
    setJobTitle('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Contact & Support</span>
          <h1 className="text-4xl font-black text-slate-905 dark:text-white mt-2">
            Schedule Scoping & Sales Inquiries
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-455 mt-4 leading-relaxed">
            Submit a corporate inquiry. Lead records instantly update the admin monitoring panel with automatic alert syncs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Headquarters & Telemetry Info</h2>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Office Address</h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                    100 Pine Street, Suite 1200<br />
                    San Francisco, CA 94111, United States
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-purple-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-purple-600 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Corporate Inquiries</h4>
                  <p className="text-xs text-slate-750 dark:text-slate-300 mt-1">
                    sales@aisolutions.com<br />
                    support@aisolutions.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-emerald-600 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Direct Telephone</h4>
                  <p className="text-xs text-slate-750 dark:text-slate-300 mt-1">
                    +1 (800) 555-0192 (toll free)<br />
                    +1 (415) 555-3924 (intl)
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Enterprise Privacy</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    GDPR Compliant. Strict service isolation protocols. All client data remains fully encrypted.
                  </p>
                </div>
              </div>
            </div>

            {/* Real Google Maps Iframe Embedded */}
            <div className="h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-850 relative shadow-md bg-slate-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8386451888064!2d-122.40263558468114!3d37.79185277975662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085806267a9f24b%3A0x70d3234b938ff9c!2s100%20Pine%20St%20%231200%2C%20San%2520Francisco%2C%20CA%2094111!5e0!3m2!1sen!2sus!4v1674567890123!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Headquarters"
              ></iframe>
            </div>
          </div>

          {/* Lead Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-850 p-8 rounded-3xl shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-6">Submit Strategic Request</h2>

              {submitted ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-750 dark:text-emerald-450 p-6 rounded-2xl text-center border border-emerald-100 dark:border-emerald-900/20 space-y-3 animate-in fade-in">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                  <h3 className="text-base font-bold">Lead Recorded Successfully!</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Thank you! Your project brief has been filed in our MongoDB directory. A client advisor will follow up via email within 2 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@rivera.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Phone Number (Optional)</label>
                      <input
                        type="text"
                        placeholder="+1 (555) 834-9284"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Company Name</label>
                      <input
                        type="text"
                        placeholder="Acme Automation Corp"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Country</label>
                      <input
                        type="text"
                        placeholder="United States"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Job Title</label>
                      <input
                        type="text"
                        placeholder="Director of Operations"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-455 uppercase mb-1">Description</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="We are looking to deploy RPA nodes to sync 300 weekly vendor statements. Please include custom design quote estimates..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-750 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-550/15 hover:shadow-indigo-550/30 transition-all"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

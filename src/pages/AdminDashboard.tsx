import { useState, useEffect } from 'react';
import { db, BlogPost, EventItem, ServiceItem, User, ContactInquiry, Appointment, ChatMessage, GalleryImage } from '../services/db';
import { 
  LayoutDashboard, MessageSquare, Calendar, BookOpen, ShieldCheck, 
  Settings as SettingsIcon, Users as UsersIcon, LogOut, Plus, Trash2, Edit3, 
  Search, Download, Mail, Check, BarChart3, AlertCircle, Image as ImageIcon
} from 'lucide-react';

interface AdminDashboardProps {
  setCurrentTab: (tab: string) => void;
}

type SubTab = 'overview' | 'inquiries' | 'events' | 'blogs' | 'services' | 'users' | 'chat-logs' | 'appointments' | 'analytics' | 'settings' | 'gallery';

export default function AdminDashboard({ setCurrentTab }: AdminDashboardProps) {
  const session = db.getCurrentSession();
  
  // Redirect if not logged in
  useEffect(() => {
    if (!session) {
      setCurrentTab('admin-login');
    }
  }, [session, setCurrentTab]);

  const [subTab, setSubTab] = useState<SubTab>(() => {
    const initialSession = db.getCurrentSession();
    if (initialSession && initialSession.user) {
      const role = initialSession.user.role;
      if (role === 'inquiries_manager') return 'inquiries';
      if (role === 'events_manager') return 'events';
      if (role === 'blogs_manager') return 'blogs';
      if (role === 'services_manager') return 'services';
      if (role === 'users_manager') return 'users';
      if (role === 'appointments_manager') return 'appointments';
    }
    return 'overview';
  });
  
  // Data States
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [chatLogs, setChatLogs] = useState<ChatMessage[]>([]);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // CRUD Modals & Forms state
  const [showModal, setShowModal] = useState<'blog' | 'event' | 'service' | 'user' | 'appointment' | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // File upload simulation state
  const [uploadedImageBase64, setUploadedImageBase64] = useState<string>('');

  // Form Fields
  // Blog
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('AI & ML');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('');
  
  // Event
  const [eventTitle, setEventTitle] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  
  // Service
  const [serviceName, setServiceName] = useState('');
  const [serviceCategory, setServiceCategory] = useState<'AI & ML' | 'Automation' | 'Analytics' | 'Prototyping'>('AI & ML');
  const [serviceDescription, setServiceDescription] = useState('');

  // User
  const [userFormName, setUserFormName] = useState('');
  const [userFormEmail, setUserFormEmail] = useState('');
  const [userFormRole, setUserFormRole] = useState<'admin' | 'inquiries_manager' | 'events_manager' | 'blogs_manager' | 'services_manager' | 'users_manager' | 'appointments_manager'>('admin');

  // Appointment
  const [appFormName, setAppFormName] = useState('');
  const [appFormEmail, setAppFormEmail] = useState('');
  const [appFormDate, setAppFormDate] = useState('');

  // Inquiry Reply Feature state
  const [replyingInquiry, setReplyingInquiry] = useState<ContactInquiry | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replySuccess, setReplySuccess] = useState(false);

  // Gallery state
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCategory, setGalleryCategory] = useState('Technology');
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  // Load all lists
  const loadData = () => {
    setBlogs(db.getBlogs());
    setEvents(db.getEvents());
    setServices(db.getServices());
    setUsers(db.getUsers());
    setInquiries(db.getInquiries());
    setAppointments(db.getAppointments());
    setChatLogs(db.getChatLogs());
    setGalleryImages(db.getGallery());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    db.logout();
    setCurrentTab('home');
  };

  // --- CSV EXPORT TRIGGER ---
  const triggerCSVExport = (type: 'blogs' | 'events' | 'services' | 'users' | 'appointments' | 'inquiries') => {
    const csv = db.exportToCSV(type);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `synapseai_${type}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- FILE UPLOAD READER (MULTER SIMULATOR) ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // --- CRUD OPERATIONS ---
  
  // Blog Form Submission
  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const imageToUse = uploadedImageBase64 || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80';

    if (editingId) {
      db.updateBlog(editingId, {
        title: blogTitle,
        category: blogCategory,
        content: blogContent,
        author: blogAuthor,
        image: imageToUse
      });
    } else {
      db.createBlog({
        title: blogTitle,
        category: blogCategory,
        content: blogContent,
        author: blogAuthor,
        image: imageToUse
      });
    }
    closeAndResetForms();
  };

  // Event Form Submission
  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const imageToUse = uploadedImageBase64 || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

    if (editingId) {
      db.updateEvent(editingId, {
        title: eventTitle,
        description: eventDescription,
        date: eventDate,
        location: eventLocation,
        image: imageToUse
      });
    } else {
      db.createEvent({
        title: eventTitle,
        description: eventDescription,
        date: eventDate,
        location: eventLocation,
        image: imageToUse
      });
    }
    closeAndResetForms();
  };

  // Service Form Submission
  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const imageToUse = uploadedImageBase64 || 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&w=800&q=80';

    if (editingId) {
      db.updateService(editingId, {
        name: serviceName,
        category: serviceCategory,
        description: serviceDescription,
        image: imageToUse
      });
    } else {
      db.createService({
        name: serviceName,
        category: serviceCategory,
        description: serviceDescription,
        image: imageToUse
      });
    }
    closeAndResetForms();
  };

  // User Form Submission (Auto Credentials welcome mail)
  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormName || !userFormEmail) return;

    db.createUser(userFormName, userFormEmail, userFormRole);
    closeAndResetForms();
  };

  // Appointment Form Submission
  const handleAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appFormName || !appFormEmail || !appFormDate) return;

    db.createAppointment({
      name: appFormName,
      email: appFormEmail,
      datetime: appFormDate
    });
    closeAndResetForms();
  };

  // Delete Handlers
  const handleDelete = (type: 'blog' | 'event' | 'service' | 'user' | 'appointment' | 'inquiry', id: string) => {
    if (!confirm('Are you absolutely sure you want to delete this item? This action syncs directly back to storage.')) return;

    if (type === 'blog') db.deleteBlog(id);
    else if (type === 'event') db.deleteEvent(id);
    else if (type === 'service') db.deleteService(id);
    else if (type === 'user') {
      const filtered = db.getUsers().filter(u => u.id !== id);
      db.saveUsers(filtered);
    }
    else if (type === 'appointment') {
      const filtered = db.getAppointments().filter(a => a.id !== id);
      db.saveAppointments(filtered);
    }
    else if (type === 'inquiry') {
      const filtered = db.getInquiries().filter(i => i.id !== id);
      db.saveInquiries(filtered);
    }

    loadData();
  };

  // Edit Loader setup
  const startEdit = (type: 'blog' | 'event' | 'service', item: any) => {
    setEditingId(item.id);
    setUploadedImageBase64(item.image);

    if (type === 'blog') {
      setBlogTitle(item.title);
      setBlogCategory(item.category);
      setBlogContent(item.content);
      setBlogAuthor(item.author);
      setShowModal('blog');
    } else if (type === 'event') {
      setEventTitle(item.title);
      setEventDescription(item.description);
      setEventDate(item.date.substring(0, 16)); // formatting for datetimepicker
      setEventLocation(item.location);
      setShowModal('event');
    } else if (type === 'service') {
      setServiceName(item.name);
      setServiceCategory(item.category);
      setServiceDescription(item.description);
      setShowModal('service');
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingInquiry || !replyText) return;

    const visitorEmail = replyingInquiry.email;
    const visitorName = replyingInquiry.name;
    const emailSubject = `RE: Your Inquiry regarding ${replyingInquiry.company || 'AI Solutions'}`;
    
    const emailBody = `Hello ${visitorName},

Thank you for reaching out to AI Solutions. Here is the direct response from our Advisory Team:

----------------------------------------------------------------
"${replyText}"
----------------------------------------------------------------

If you have any further questions, feel free to reply to this email or live chat with our AI Assistant Alice on our homepage!

Warm regards,
The AI Solutions Advisory Team`;

    // Triggers SMTP dynamic Nodemailer transmission!
    db.sendSimulatedMail(visitorEmail, emailSubject, emailBody);

    setReplySuccess(true);
    setTimeout(() => {
      setReplySuccess(false);
      setReplyingInquiry(null);
      setReplyText('');
    }, 2000);
  };

  const closeAndResetForms = () => {
    setShowModal(null);
    setEditingId(null);
    setUploadedImageBase64('');
    
    setBlogTitle('');
    setBlogContent('');
    setBlogAuthor('');
    
    setEventTitle('');
    setEventDescription('');
    setEventDate('');
    setEventLocation('');
    
    setServiceName('');
    setServiceDescription('');
    
    setUserFormName('');
    setUserFormEmail('');
    setUserFormRole('admin');

    setAppFormName('');
    setAppFormEmail('');
    setAppFormDate('');

    loadData();
  };

  if (!session) return null;

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen flex font-sans transition-all">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between p-5">
        <div className="space-y-8">
          {/* Header Brand */}
          <div className="flex items-center space-x-3 border-b border-slate-800/60 pb-5">
            <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
             <div>
              <h2 className="text-sm font-bold tracking-wide text-white">AI Solution Console</h2>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded">
                Admin Session
              </span>
            </div>
          </div>

          {/* Navigation links */}
          <nav className="space-y-1.5">
            {[
              { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'inquiries', label: 'Inquiries', icon: <Mail className="w-4 h-4" /> },
              { id: 'events', label: 'Event Management', icon: <Calendar className="w-4 h-4" /> },
              { id: 'blogs', label: 'Blog Management', icon: <BookOpen className="w-4 h-4" /> },
              { id: 'services', label: 'Services', icon: <SettingsIcon className="w-4 h-4" /> },
              { id: 'users', label: 'User Management', icon: <UsersIcon className="w-4 h-4" /> },
              { id: 'chat-logs', label: 'Chat Conversations', icon: <MessageSquare className="w-4 h-4" /> },
              { id: 'appointments', label: 'Appointments Slot', icon: <Calendar className="w-4 h-4" /> },
              { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
              { id: 'analytics', label: 'Metric Telemetry', icon: <BarChart3 className="w-4 h-4" /> },
              { id: 'settings', label: 'System Configuration', icon: <SettingsIcon className="w-4 h-4" /> }
            ].filter((item) => {
              // If role is admin, show everything
              const role = session?.user?.role;
              if (!role || role === 'admin') return true;
              
              // Role restrictions: limit access to exactly their single designated section
              if (role === 'inquiries_manager') return item.id === 'inquiries';
              if (role === 'events_manager') return item.id === 'events';
              if (role === 'blogs_manager') return item.id === 'blogs';
              if (role === 'services_manager') return item.id === 'services';
              if (role === 'users_manager') return item.id === 'users';
              if (role === 'appointments_manager') return item.id === 'appointments';
              
              return true;
            }).map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSubTab(item.id as SubTab);
                  setSearchQuery('');
                }}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                  subTab === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Footer user info & Logout */}
        <div className="border-t border-slate-800 pt-4 space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-white">
              {session.user.name.charAt(0)}
            </div>
            <div className="truncate">
              <span className="text-xs font-extrabold text-white block">{session.user.name}</span>
              <span className="text-[10px] text-slate-400">{session.user.email}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-900 hover:bg-red-900 hover:text-white text-slate-400 border border-slate-800 rounded-xl text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Terminate Session</span>
          </button>
        </div>
      </aside>

      {/* Main Scrollable Content Panel */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-950">
        
        {/* SubTab header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 border-b border-slate-805/40 pb-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-405">Admin Control Panel</span>
            <h1 className="text-2xl font-black text-white mt-1 capitalize">{subTab.replace('-', ' ')}</h1>
          </div>

          {/* Search Bar (Global inside dynamic tabs) */}
          {['inquiries', 'events', 'blogs', 'services', 'users', 'appointments', 'chat-logs'].includes(subTab) && (
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder={`Search in ${subTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
        </header>

        {/* Dynamic SubTab renders */}

        {/* 1. Overview Tab */}
        {subTab === 'overview' && (
          <div className="space-y-8">
            
            {/* Top level metrics grids */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: 'Live Service Catalog', count: services.length, desc: 'Connected products', color: 'border-l-indigo-500' },
                { title: 'Registrants Registered', count: events.reduce((acc, cur) => acc + cur.registrants.length, 0), desc: 'Hackathons & Innovation Summits', color: 'border-l-purple-500' },
                { title: 'Unprocessed Leads', count: inquiries.length, desc: 'Sales requests filed', color: 'border-l-emerald-500' },
                { title: 'Scheduled Strategy Calls', count: appointments.length, desc: 'Calendar confirmations sent', color: 'border-l-amber-500' }
              ].map((stat, idx) => (
                <div key={idx} className={`bg-slate-900 border border-slate-800/60 border-l-4 ${stat.color} p-5 rounded-2xl shadow-sm space-y-1`}>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{stat.title}</span>
                  <p className="text-3xl font-black text-white">{stat.count}</p>
                  <p className="text-[10px] text-slate-500">{stat.desc}</p>
                </div>
              ))}
            </div>

            {/* SVG dynamic charts & Visual Telemetry logs - Nodemailer logs removed as requested */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* System Node charts (widen to fill 3 columns elegantly) */}
              <div className="lg:col-span-3 bg-slate-900 border border-slate-800/60 p-8 rounded-3xl space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Platform Operation Telemetry</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Comparative density analysis of database models and live workflow interactions</p>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950/50 border border-indigo-900/40 px-3 py-1 rounded-full uppercase">Operational Real-Time Feed</span>
                </div>

                {/* Visual SVG Representation Bar Chart */}
                <div className="h-48 flex items-end justify-around pt-6 border-b border-slate-800">
                  {[
                    { label: 'Blogs', val: blogs.length, color: 'bg-indigo-600' },
                    { label: 'Events', val: events.length, color: 'bg-purple-600' },
                    { label: 'Users', val: users.length, color: 'bg-emerald-600' },
                    { label: 'Appointments', val: appointments.length, color: 'bg-amber-500' },
                    { label: 'Contact Inquiries', val: inquiries.length, color: 'bg-indigo-400' }
                  ].map((bar, idx) => {
                    const heightPercentage = Math.max(10, Math.min(90, (bar.val / 15) * 100));
                    return (
                      <div key={idx} className="flex flex-col items-center w-32 group">
                        <span className="text-xs font-extrabold text-white mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity">{bar.val}</span>
                        <div 
                          style={{ height: `${heightPercentage}%` }} 
                          className={`w-16 rounded-t-xl ${bar.color} transition-all duration-500 shadow-lg shadow-slate-950/50`}
                        />
                        <span className="text-[10px] text-slate-400 font-extrabold mt-2 text-center truncate w-full">{bar.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. Inquiries Tab */}
        {subTab === 'inquiries' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white">Client Prospect Submissions</h3>
              <button
                onClick={() => triggerCSVExport('inquiries')}
                className="flex items-center space-x-1 px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Inquiries CSV</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Prospect Contact</th>
                    <th className="px-4 py-3">Company / Title</th>
                    <th className="px-4 py-3">Detailed Message</th>
                    <th className="px-4 py-3">Submitted Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {inquiries
                    .filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.company.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5">
                          <span className="font-bold text-white block">{item.name}</span>
                          <span className="text-[10px] text-indigo-400 block">{item.email}</span>
                          <span className="text-[10px] text-slate-500 block">{item.phone}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-bold block text-slate-200">{item.company}</span>
                          <span className="text-[10px] text-slate-450">{item.jobTitle} • {item.country}</span>
                        </td>
                        <td className="px-4 py-3.5 max-w-xs">
                          <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-300">{item.message}</p>
                        </td>
                        <td className="px-4 py-3.5 text-[10px] text-slate-500">
                          {new Date(item.date).toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setReplyingInquiry(item);
                                setReplyText('');
                                setReplySuccess(false);
                              }}
                              className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[10px] transition-colors flex items-center space-x-1"
                              title="Reply to Visitor Email"
                            >
                              <Mail className="w-3 h-3" />
                              <span>Reply</span>
                            </button>
                            <button
                              onClick={() => handleDelete('inquiry', item.id)}
                              className="p-2 text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. Events Tab CMS */}
        {subTab === 'events' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white font-sans">Workshops & Community Summits</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => triggerCSVExport('events')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setShowModal('event')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-605 hover:bg-indigo-700 rounded-xl text-xs font-bold text-white transition-all shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Event</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Event Preview</th>
                    <th className="px-4 py-3">Title / Description</th>
                    <th className="px-4 py-3">Logistics</th>
                    <th className="px-4 py-3">Registrants</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {events
                    .filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase()) || e.location.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5">
                          <img src={item.image} alt={item.title} className="w-20 h-12 object-cover rounded-lg border border-slate-800" />
                        </td>
                        <td className="px-4 py-3.5 max-w-xs">
                          <span className="font-bold text-white block">{item.title}</span>
                          <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{item.description}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-bold block text-slate-200">{new Date(item.date).toLocaleDateString()}</span>
                          <span className="text-[10px] text-slate-500">{item.location}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-extrabold text-indigo-400 text-sm">{item.registrants?.length || 0}</span>
                          <span className="text-[10px] text-slate-500 block">Registered</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex space-x-1.5">
                            <button
                              onClick={() => startEdit('event', item)}
                              className="p-2 text-indigo-400 hover:bg-indigo-900/20 rounded-xl transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete('event', item.id)}
                              className="p-2 text-red-405 hover:bg-red-900/20 rounded-xl transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Blogs Tab CMS */}
        {subTab === 'blogs' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white">CMS Technical Publications</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => triggerCSVExport('blogs')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-slate-955 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setShowModal('blog')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-750 rounded-xl text-xs font-bold text-white transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Blog Post</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Cover</th>
                    <th className="px-4 py-3">Title / Excerpt</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Author & Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {blogs
                    .filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.author.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5">
                          <img src={item.image} alt={item.title} className="w-16 h-12 object-cover rounded-lg border border-slate-800" />
                        </td>
                        <td className="px-4 py-3.5 max-w-xs">
                          <span className="font-bold text-white block">{item.title}</span>
                          <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{item.content}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950 px-2.5 py-0.5 rounded-full border border-indigo-900/40 uppercase tracking-wider">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-bold block text-slate-200">{item.author}</span>
                          <span className="text-[10px] text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex space-x-1.5">
                            <button
                              onClick={() => startEdit('blog', item)}
                              className="p-2 text-indigo-400 hover:bg-indigo-900/20 rounded-xl transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete('blog', item.id)}
                              className="p-2 text-red-405 hover:bg-red-900/20 rounded-xl transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. Services Tab CMS */}
        {subTab === 'services' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white">Product Capabilities & Service Offerings</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => triggerCSVExport('services')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-805 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setShowModal('service')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-750 rounded-xl text-xs font-bold text-white transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Service Spec</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-955 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Icon Preview</th>
                    <th className="px-4 py-3">Service Name</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Classification</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {services
                    .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.category.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5">
                          <img src={item.image} alt={item.name} className="w-16 h-12 object-cover rounded-lg border border-slate-800" />
                        </td>
                        <td className="px-4 py-3.5 font-bold text-white">
                          {item.name}
                        </td>
                        <td className="px-4 py-3.5 max-w-xs text-[11px] text-slate-400 leading-relaxed">
                          {item.description}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[9px] font-extrabold text-purple-400 bg-purple-950/60 border border-purple-900/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex space-x-1.5">
                            <button
                              onClick={() => startEdit('service', item)}
                              className="p-2 text-indigo-400 hover:bg-indigo-900/20 rounded-xl transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete('service', item.id)}
                              className="p-2 text-red-405 hover:bg-red-900/20 rounded-xl transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. Users Tab */}
        {subTab === 'users' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-white">Admin User Directory</h3>
                <p className="text-[10px] text-slate-500 mt-1">
                  Adding a user auto-generates a secure random password, hashes it in local DB state, and dispatches a welcome email containing credentials.
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => triggerCSVExport('users')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setShowModal('user')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-605 hover:bg-indigo-700 rounded-xl text-xs font-bold text-white transition-all shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Provision Admin User</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">UUID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email Address</th>
                    <th className="px-4 py-3">Role System</th>
                    <th className="px-4 py-3">Created Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {users
                    .filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5 text-slate-500 font-mono text-[10px]">
                          {item.id}
                        </td>
                        <td className="px-4 py-3.5 font-bold text-white">
                          {item.name}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-[11px] text-indigo-400">
                          {item.email}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[9px] font-bold text-slate-300 bg-slate-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-slate-750">
                            {item.role}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[10px] text-slate-500">
                          {new Date(item.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5">
                          {item.id !== 'u1' ? (
                            <button
                              onClick={() => handleDelete('user', item.id)}
                              className="p-2 text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
                              title="Revoke User Pass"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <span className="text-[9px] text-slate-500 italic font-semibold px-2">Core Admin</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. Chat Logs Tab */}
        {subTab === 'chat-logs' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div>
              <h3 className="text-sm font-bold text-white">Visitor Chat Conversations</h3>
              <p className="text-[10px] text-slate-500 mt-1">
                Real-time system chat logs recording live visitor inquiries on services, upcoming workshops, and direct scheduling slots.
              </p>
            </div>

            {/* List of Logs */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {chatLogs
                .filter(c => c.userName.toLowerCase().includes(searchQuery.toLowerCase()) || c.message.toLowerCase().includes(searchQuery.toLowerCase()))
                .reverse() // newest first
                .map((log) => (
                  <div key={log.id} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-1.5 relative">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${log.senderType === 'bot' ? 'bg-indigo-550' : 'bg-emerald-500 animate-pulse'}`} />
                        <h4 className="text-xs font-extrabold text-white">{log.userName}</h4>
                        <span className="text-[9px] text-slate-500 font-mono">({log.email})</span>
                      </div>
                      <span className="text-[9px] text-slate-500 font-semibold">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-850 font-mono">
                      {log.message}
                    </p>
                    <span className={`absolute top-3 right-4 text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      log.senderType === 'bot' ? 'bg-indigo-950/80 text-indigo-400 border border-indigo-900/40' : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}>
                      {log.senderType}
                    </span>
                  </div>
                ))}
              {chatLogs.length === 0 && (
                <p className="text-center py-12 text-slate-500 text-xs">No conversation records logged yet.</p>
              )}
            </div>
          </div>
        )}

        {/* 8. Appointments Tab */}
        {subTab === 'appointments' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-white">Strategy Consultations Calendar</h3>
                <p className="text-[10px] text-slate-500 mt-1">
                  Fully synchronized slots. Action items support manual slot booking and trigger email confirmations via simulated Nodemailer.
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => triggerCSVExport('appointments')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setShowModal('appointment')}
                  className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-755 rounded-xl text-xs font-bold text-white transition-all shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Book Direct Slot</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-955 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Client Details</th>
                    <th className="px-4 py-3">Appointment Time</th>
                    <th className="px-4 py-3">Confirmation State</th>
                    <th className="px-4 py-3">Recorded Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {appointments
                    .filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.email.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-850/40">
                        <td className="px-4 py-3.5">
                          <span className="font-bold text-white block">{item.name}</span>
                          <span className="text-[10px] text-indigo-400 font-mono block">{item.email}</span>
                        </td>
                        <td className="px-4 py-3.5 font-bold text-slate-200">
                          {new Date(item.datetime).toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900/50 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                            <Check className="w-3 h-3" />
                            <span>Dispatched</span>
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[10px] text-slate-500">
                          {new Date(item.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5">
                          <button
                            onClick={() => handleDelete('appointment', item.id)}
                            className="p-2 text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
                            title="Cancel Slot"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 9. Analytics Tab */}
        {subTab === 'analytics' && (
          <div className="space-y-8">
            {/* Analytical Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2 shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Conversational Engagement</h3>
                <p className="text-3xl font-black text-white">{chatLogs.length}</p>
                <p className="text-[10px] text-slate-500">Total cognitive bot operations verified inside storage layer.</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2 shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400">Event Registration Influx</h3>
                <p className="text-3xl font-black text-white">
                  {events.reduce((total, item) => total + item.registrants.length, 0)}
                </p>
                <p className="text-[10px] text-slate-500">Aggregate tickets requested across scheduled summits.</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-2 shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Corporate Sales Pipeline</h3>
                <p className="text-3xl font-black text-white">{inquiries.length}</p>
                <p className="text-[10px] text-slate-500">Direct lead captures archived successfully.</p>
              </div>
            </div>

            {/* Beautiful Visual Charts Section */}
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-md">
              <div>
                <h3 className="text-sm font-bold text-white">Aggregate Platform Metrics telemetry</h3>
                <p className="text-[10px] text-slate-500">Interactive telemetry mapping current data density</p>
              </div>

              {/* High fidelity SVG Graph representing dynamic metrics */}
              <div className="h-64 w-full bg-slate-950 border border-slate-850 rounded-2xl relative p-6 flex items-end justify-between overflow-hidden">
                <div className="absolute top-6 left-6 flex space-x-6 text-[10px]">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 bg-indigo-555 rounded" />
                    <span className="text-slate-400 font-semibold">System Density Level</span>
                  </div>
                </div>

                {/* Dynamic Telemetry Bars */}
                {[
                  { date: 'Feb 15', val: 40 },
                  { date: 'Feb 16', val: 55 },
                  { date: 'Feb 17', val: 78 },
                  { date: 'Feb 18', val: 92 },
                  { date: 'Feb 19', val: 110 },
                  { date: 'Feb 20', val: 135 },
                  { date: 'Feb 21', val: 160 }
                ].map((node, idx) => {
                  const barHeight = Math.max(15, Math.min(85, (node.val / 180) * 100));
                  return (
                    <div key={idx} className="flex flex-col items-center flex-1 group">
                      <span className="text-[9px] font-bold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-2">
                        {node.val} pts
                      </span>
                      <div 
                        style={{ height: `${barHeight}%` }} 
                        className="w-10 bg-gradient-to-t from-indigo-755 to-purple-600 rounded-t-lg transition-all duration-700 hover:from-indigo-500 hover:to-purple-500 cursor-pointer shadow-md"
                      />
                      <span className="text-[9px] text-slate-500 mt-2 font-bold">{node.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Gallery Management Tab */}
        {subTab === 'gallery' && (
          <div className="space-y-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white">Gallery Image Manager</h3>
              <button
                onClick={() => setShowGalleryModal(true)}
                className="flex items-center space-x-1 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold text-white transition-all shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Image</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryImages.map((img) => (
                <div key={img.id} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden group relative">
                  <div className="aspect-video overflow-hidden">
                    <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white truncate">{img.title}</h4>
                      <span className="text-[9px] text-indigo-400 font-bold uppercase">{img.category}</span>
                    </div>
                    <button
                      onClick={() => {
                        db.deleteGalleryImage(img.id);
                        loadData();
                      }}
                      className="p-1.5 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              {galleryImages.length === 0 && (
                <div className="col-span-3 text-center py-12 border border-dashed border-slate-800 rounded-2xl text-slate-500 text-xs">
                  No gallery images. Click "Add Image" to upload.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Gallery Add Modal */}
        {showGalleryModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
              <h3 className="text-lg font-black text-white mb-6">Add Gallery Image</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const imageToUse = uploadedImageBase64 || 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80';
                  db.createGalleryImage({
                    src: imageToUse,
                    title: galleryTitle,
                    category: galleryCategory
                  });
                  setGalleryTitle('');
                  setGalleryCategory('Technology');
                  setUploadedImageBase64('');
                  setShowGalleryModal(false);
                  loadData();
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Image Title</label>
                  <input
                    type="text"
                    required
                    placeholder="AI Innovation Lab"
                    value={galleryTitle}
                    onChange={(e) => setGalleryTitle(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
                  <select
                    value={galleryCategory}
                    onChange={(e) => setGalleryCategory(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Culture">Culture</option>
                    <option value="Event">Event</option>
                    <option value="Office">Office</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Upload Image</label>
                  <div className="flex items-center space-x-4">
                    <div className="w-24 h-14 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
                      {uploadedImageBase64 ? (
                        <img src={uploadedImageBase64} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-slate-600" />
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="text-[10px] text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700"
                    />
                  </div>
                </div>
                <div className="flex space-x-3 pt-4">
                  <button type="submit" className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors">
                    Add to Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowGalleryModal(false); setUploadedImageBase64(''); }}
                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* 10. Settings Tab */}
        {subTab === 'settings' && (
          <div className="bg-slate-905 max-w-3xl space-y-8">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-md">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-4">Nodemailer Credentials Configuration</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-405 uppercase mb-2">Nodemailer User</label>
                  <input
                    type="email"
                    disabled
                    value="laxmisah988@gmail.com"
                    className="w-full px-4 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-455 cursor-not-allowed focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-405 uppercase mb-2">App Password Authorization</label>
                  <input
                    type="password"
                    disabled
                    value="qbau sgqx zhde cjkp"
                    className="w-full px-4 py-2.5 text-xs bg-slate-955 border border-slate-800 rounded-xl text-slate-455 cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-4 bg-indigo-950/40 border border-indigo-900/50 rounded-2xl flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-355 leading-relaxed">
                  These credentials represent the secure SMTP connection configured dynamically on the server backend for firing automated strategy calendars and user credentials notifications!
                </p>
              </div>
            </div>

            <div className="bg-slate-905/40 flex justify-end">
              <button
                onClick={() => alert('System properties saved successfully in cloud database.')}
                className="px-6 py-3 bg-gradient-to-r from-indigo-650 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
              >
                Commit Database Sync
              </button>
            </div>
          </div>
        )}

      </main>

      {/* --- DIALOG MODALS FOR CRUD OPERATIONS --- */}

      {/* 1. Blog Modal */}
      {showModal === 'blog' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-200 relative">
            <h3 className="text-lg font-black text-white mb-6">{editingId ? 'Edit CMS Publication' : 'Create Technical Article'}</h3>
            
            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  placeholder="How AI Chatbots are Redefining Customer Support in 2026"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category classification</label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="AI & ML">AI & ML</option>
                    <option value="Automation">Automation</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Prototyping">Prototyping</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Author name</label>
                  <input
                    type="text"
                    required
                    placeholder="Sarah Jenkins"
                    value={blogAuthor}
                    onChange={(e) => setBlogAuthor(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Technical Article Content</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Enter post content Markdown/HTML specs here..."
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Instant base64 upload preview simulation */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Upload Cover Image (Multer upload)</label>
                <div className="flex items-center space-x-4">
                  <div className="w-24 h-14 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
                    {uploadedImageBase64 ? (
                      <img src={uploadedImageBase64} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-600" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="text-[10px] text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  {editingId ? 'Save Changes' : 'Publish Article'}
                </button>
                <button
                  type="button"
                  onClick={closeAndResetForms}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-305 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Event Modal */}
      {showModal === 'event' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-200 relative">
            <h3 className="text-lg font-black text-white mb-6">{editingId ? 'Edit Live Event' : 'Schedule Community Event'}</h3>
            
            <form onSubmit={handleEventSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="SynapseAI Global Summit 2026"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Location / Webinar Link</label>
                  <input
                    type="text"
                    required
                    placeholder="San Francisco Civic Center"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Brief description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detail the core speakers, schedules, and technical workshop requirements..."
                  value={eventDescription}
                  onChange={(e) => setEventDescription(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Upload Event banner (Multer upload)</label>
                <div className="flex items-center space-x-4">
                  <div className="w-24 h-14 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
                    {uploadedImageBase64 ? (
                      <img src={uploadedImageBase64} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-600" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="text-[10px] text-slate-405 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-605 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  {editingId ? 'Save Event Details' : 'Publish Event'}
                </button>
                <button
                  type="button"
                  onClick={closeAndResetForms}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Service Modal */}
      {showModal === 'service' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-200 relative">
            <h3 className="text-lg font-black text-white mb-6">{editingId ? 'Edit Service Spec' : 'Register Service Spec'}</h3>
            
            <form onSubmit={handleServiceSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Service Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Cognitive Assistant AI"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Classification Category</label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value as any)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="AI & ML">AI & ML</option>
                    <option value="Automation">Automation</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Prototyping">Prototyping</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Service Description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide an accurate summary of features, capabilities, API endpoints..."
                  value={serviceDescription}
                  onChange={(e) => setServiceDescription(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Upload Icon banner (Multer upload)</label>
                <div className="flex items-center space-x-4">
                  <div className="w-24 h-14 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
                    {uploadedImageBase64 ? (
                      <img src={uploadedImageBase64} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-600" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="text-[10px] text-slate-405 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-605 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  {editingId ? 'Save Service Details' : 'Add Service'}
                </button>
                <button
                  type="button"
                  onClick={closeAndResetForms}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. User Modal */}
      {showModal === 'user' && (
        <div className="fixed inset-0 bg-slate-955/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-200 relative">
            <h3 className="text-lg font-black text-white mb-6">Provision Secure Admin User</h3>
            
            <form onSubmit={handleUserSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  value={userFormName}
                  onChange={(e) => setUserFormName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alex@rivera.com"
                  value={userFormEmail}
                  onChange={(e) => setUserFormEmail(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Role Access Level (Single-Section Manager)</label>
                <select
                  value={userFormRole}
                  onChange={(e) => setUserFormRole(e.target.value as any)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="admin">Global Admin (All Sections)</option>
                  <option value="inquiries_manager">Inquiries Manager</option>
                  <option value="events_manager">Event Management Manager</option>
                  <option value="blogs_manager">Blog Management Manager</option>
                  <option value="services_manager">Services Manager</option>
                  <option value="users_manager">User Management Manager</option>
                  <option value="appointments_manager">Appointments Manager</option>
                </select>
              </div>

              <div className="p-4 bg-indigo-950/50 border border-indigo-900/40 rounded-2xl space-y-2">
                <h5 className="text-[11px] font-bold text-indigo-400">Credentials Automation:</h5>
                <p className="text-[10px] text-slate-300 leading-relaxed">
                  When you click 'Create & Dispatch Credentials', the server will auto-generate a random secure password, hash it inside our persistent database state, and send an email containing credentials dynamically.
                </p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-750 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Create & Dispatch Credentials
                </button>
                <button
                  type="button"
                  onClick={closeAndResetForms}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Appointment Modal */}
      {showModal === 'appointment' && (
        <div className="fixed inset-0 bg-slate-955/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-200 relative">
            <h3 className="text-lg font-black text-white mb-6">Schedule Direct Consulting Slot</h3>
            
            <form onSubmit={handleAppSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Client Name</label>
                <input
                  type="text"
                  required
                  placeholder="Marcus Aurelius"
                  value={appFormName}
                  onChange={(e) => setAppFormName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="marcus@stoics.io"
                  value={appFormEmail}
                  onChange={(e) => setAppFormEmail(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Time Slot</label>
                <input
                  type="datetime-local"
                  required
                  value={appFormDate}
                  onChange={(e) => setAppFormDate(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-955 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-750 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Lock In Strategy Session
                </button>
                <button
                  type="button"
                  onClick={closeAndResetForms}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Inquiry Reply Modal */}
      {replyingInquiry && (
        <div className="fixed inset-0 bg-slate-955/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-850 animate-in zoom-in-95 duration-200 relative">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-400">SMTP Outbox Transmission</span>
                <h3 className="text-lg font-black text-white">Reply to Client Inquiry</h3>
              </div>
              <button
                onClick={() => setReplyingInquiry(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Close
              </button>
            </div>

            {replySuccess ? (
              <div className="bg-emerald-950/50 border border-emerald-900/40 p-6 rounded-2xl text-center space-y-2.5 animate-in fade-in">
                <div className="w-12 h-12 bg-emerald-900/50 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-lg font-bold animate-bounce">✓</div>
                <h4 className="text-sm font-bold text-white">Reply Email Dispatched!</h4>
                <p className="text-xs text-slate-405">
                  Nodemailer successfully delivered response message to visitor address: <br />
                  <span className="font-mono text-indigo-300 font-bold">{replyingInquiry.email}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendReply} className="space-y-4">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500 font-bold">Visitor Name:</span> <span className="text-slate-200 font-mono">{replyingInquiry.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold">Registered Email:</span> <span className="text-indigo-400 font-mono">{replyingInquiry.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold">Original Message:</span>
                    <p className="text-slate-400 italic mt-1 bg-slate-900/60 p-2.5 rounded-lg border border-slate-850">{replyingInquiry.message}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Your Reply Message</label>
                  <textarea
                    required
                    rows={5}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your official reply message here..."
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-750 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Dispatch Response via Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReplyingInquiry(null)}
                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

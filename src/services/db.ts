// AI Solutions MERN Stack Local Storage & MongoDB API Bridge Layer
// Synchronizes persistent datasets between browser local storage and local MongoDB backend!

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'inquiries_manager' | 'events_manager' | 'blogs_manager' | 'services_manager' | 'users_manager' | 'appointments_manager';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  jobTitle: string;
  message: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

export interface Registrant {
  name: string;
  email: string;
  registeredAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
  location: string;
  type: 'upcoming' | 'past';
  registrants: Registrant[];
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  category: 'AI & ML' | 'Automation' | 'Analytics' | 'Prototyping';
  image: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userName: string;
  email: string;
  message: string;
  senderType: 'user' | 'bot';
  timestamp: string;
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  datetime: string;
  confirmed: boolean;
  createdAt: string;
}

export interface MailLog {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: string;
  createdAt: string;
}

// Default Initial Datasets
const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 's1',
    name: 'Cognitive Assistant AI',
    description: 'Context-aware intelligent conversational agents trained on your private enterprise knowledge graph. Instantly answers complex user questions and performs live bookings.',
    category: 'AI & ML',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    createdAt: '2026-01-15T10:00:00.000Z'
  },
  {
    id: 's2',
    name: 'Robotic Process Automation (RPA)',
    description: 'Automate redundant workflows, invoice processing, email sorting, and CRM sync operations with high reliability and low-code orchestrations.',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-01-18T11:30:00.000Z'
  },
  {
    id: 's3',
    name: 'Predictive Analytics Engine',
    description: 'Unlock business growth metrics, churn forecasts, and automated dynamic price optimizations using historical multi-source dataset analysis.',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-01-20T09:00:00.000Z'
  },
  {
    id: 's4',
    name: 'Rapid Prototype Generator',
    description: 'Accelerate your design cycle by converting UI drawings and text descriptions directly into interactive component mockups and code.',
    category: 'Prototyping',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-01-22T14:20:00.000Z'
  },
  {
    id: 's5',
    name: 'Natural Language Processing (NLP) Suite',
    description: 'Advanced text analytics, sentiment analysis, document classification, and entity extraction powered by state-of-the-art transformer models. Perfect for content moderation and customer feedback analysis.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-02-05T13:15:00.000Z'
  },
  {
    id: 's6',
    name: 'Computer Vision & Image Recognition',
    description: 'AI-powered image processing for quality control, defect detection, object recognition, and OCR applications. Seamlessly integrates with industrial IoT devices and surveillance systems.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-02-08T10:45:00.000Z'
  },
  {
    id: 's7',
    name: 'Real-time Data Streaming & Event Processing',
    description: 'High-throughput event streaming platform with Apache Kafka, real-time aggregation, anomaly detection, and instant alerting systems for mission-critical operations.',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-02-12T15:30:00.000Z'
  }
];

const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How AI Chatbots are Redefining Customer Onboarding in 2026',
    content: 'Artificial intelligence has evolved from basic keyword-matching trees to high-fidelity cognitive agents. Businesses that deploy knowledge-driven chatbots experience a 45% increase in conversion metrics and customer satisfaction rates. By integrating databases dynamically into chat memory, systems can answer inquiries about actual inventory, current service rates, and book appointments on-the-fly with automated confirmation emails.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    author: 'Sarah Jenkins (VP AI Systems)',
    createdAt: '2026-02-10T08:30:00.000Z',
    updatedAt: '2026-02-10T08:30:00.000Z'
  },
  {
    id: 'b2',
    title: 'The Era of Hyper-Automation: Scaling Workflows with RPA',
    content: 'Many enterprises are plagued with repeating digital desk work. Robotic Process Automation bridges legacy data stores with state-of-the-art cloud APIs without requiring complete infrastructure overhauls. In this article, we showcase five steps to deploy RPA templates safely inside operations, achieving significant cost reductions.',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    author: 'Michael Zhang (Principal Architect)',
    createdAt: '2026-02-12T10:15:00.000Z',
    updatedAt: '2026-02-12T10:15:00.000Z'
  },
  {
    id: 'b3',
    title: 'Building Resilient Microservices with the MERN Stack',
    content: 'Modern enterprise applications demand modular, independently deployable services. The MERN stack — MongoDB, Express.js, React, and Node.js — provides a unified JavaScript ecosystem that simplifies full-stack development. In this guide, we explore containerized deployment patterns, API gateway configurations, and real-time data synchronization strategies that power production-grade SaaS platforms.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
    author: 'Laxmi Sah (Founder & CTO)',
    createdAt: '2026-02-18T14:00:00.000Z',
    updatedAt: '2026-02-18T14:00:00.000Z'
  },
  {
    id: 'b4',
    title: 'Zero-Trust Security Architecture for Cloud-Native Applications',
    content: 'With cyber threats evolving at an unprecedented pace, traditional perimeter-based security is no longer sufficient. Zero-trust architecture assumes every request is potentially hostile and verifies continuously. This article covers JWT token rotation, role-based access control (RBAC), API rate limiting with Helmet.js, and encrypted data-at-rest strategies essential for enterprise SaaS compliance.',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    author: 'Elena Rostova (Lead Security Architect)',
    createdAt: '2026-02-22T09:30:00.000Z',
    updatedAt: '2026-02-22T09:30:00.000Z'
  }
];

const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'AI Solutions Global Innovation Summit 2026',
    description: 'Join thousands of industry pioneers to unlock the next phase of digital integration, robotic software execution, and generative business automation.',
    date: '2026-08-15T09:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    location: 'San Francisco Convention Center & Virtual Stream',
    type: 'upcoming',
    registrants: [
      { name: 'Alex Rivera', email: 'alex@rivera.com', registeredAt: '2026-02-01T08:00:00Z' }
    ]
  },
  {
    id: 'e2',
    title: 'RPA Masterclass: Building Your First Automation Bot',
    description: 'A hands-on interactive workshop where you will build a fully functional workflow automation bot from scratch, covering webhook triggers, email parsing, and CRM integrations.',
    date: '2026-09-10T14:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    location: 'Zoom Interactive Lab (Virtual)',
    type: 'upcoming',
    registrants: []
  },
  {
    id: 'e3',
    title: 'Enterprise Analytics Deep Dive Workshop',
    description: 'Master predictive modeling, real-time dashboards, and advanced data pipeline orchestration techniques in this intensive 2-day professional development program.',
    date: '2026-10-20T09:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    location: 'New York Tech Hub & Livestream',
    type: 'upcoming',
    registrants: []
  },
  {
    id: 'e4',
    title: 'Enterprise Automation Hackathon 2025',
    description: 'Over 200 teams competed to design and deploy productivity automation hacks integrating large language models with standard relational database structures in a 48-hour sprint.',
    date: '2025-11-20T09:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    location: 'Austin Convention Center, Texas',
    type: 'past',
    registrants: [
      { name: 'James Lee', email: 'james@lee.com', registeredAt: '2025-10-15T12:00:00Z' }
    ]
  },
  {
    id: 'e5',
    title: 'Generative AI & LLM Integration Summit 2025',
    description: 'An industry-leading conference featuring keynote presentations from AI researchers, practical workshops on fine-tuning language models, and networking sessions with AI pioneers.',
    date: '2025-12-15T10:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    location: 'Boston Convention Center, Massachusetts',
    type: 'past',
    registrants: [
      { name: 'Sarah Chen', email: 'sarah.chen@techcorp.com', registeredAt: '2025-11-20T09:00:00Z' },
      { name: 'David Kumar', email: 'david.kumar@innovate.io', registeredAt: '2025-11-22T14:30:00Z' }
    ]
  },
  {
    id: 'e6',
    title: 'Cloud Architecture & Microservices Design Bootcamp',
    description: 'A comprehensive 3-day intensive program covering cloud-native architecture patterns, containerization, Kubernetes orchestration, and serverless computing paradigms.',
    date: '2026-11-05T09:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1558504508-1cde271c3555?auto=format&fit=crop&w=800&q=80',
    location: 'Seattle Tech Campus & Virtual',
    type: 'upcoming',
    registrants: []
  },
  {
    id: 'e7',
    title: 'Data Privacy & Compliance Workshop 2026',
    description: 'Learn essential GDPR, CCPA, and data sovereignty frameworks. Expert instructors will guide you through implementing privacy-by-design principles and establishing compliant data governance systems.',
    date: '2026-12-10T13:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=800&q=80',
    location: 'London Innovation Hub & Hybrid',
    type: 'upcoming',
    registrants: []
  },
  {
    id: 'e8',
    title: 'DevOps & CI/CD Pipeline Mastery Course',
    description: 'Explore continuous integration and deployment best practices using Jenkins, GitLab CI, and GitHub Actions. Learn containerization with Docker and orchestration with Kubernetes in production environments.',
    date: '2027-01-25T11:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?auto=format&fit=crop&w=800&q=80',
    location: 'Toronto Tech Institute & Virtual',
    type: 'upcoming',
    registrants: []
  }
];

const DEFAULT_INQUIRIES: ContactInquiry[] = [
  {
    id: 'i1',
    name: 'Jonathan Fletcher',
    email: 'jonathan@nexuscorp.com',
    phone: '+1 (555) 893-2142',
    company: 'Nexus Corp',
    country: 'United States',
    jobTitle: 'Chief Technology Officer',
    message: 'We are looking to automate our customer support inquiries using your cognitive agent.',
    date: '2026-02-18T15:45:00.000Z'
  }
];

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    name: 'Marcus Aurelius',
    email: 'marcus@stoics.io',
    datetime: '2026-03-05T14:00',
    confirmed: true,
    createdAt: '2026-02-19T11:30:00.000Z'
  }
];

const DEFAULT_CHAT_LOGS: ChatMessage[] = [
  {
    id: 'c1',
    userName: 'Visitor',
    email: 'visitor@anonymous.com',
    message: 'Hello, what services do you offer?',
    senderType: 'user',
    timestamp: '2026-02-20T10:00:00.000Z'
  },
  {
    id: 'c2',
    userName: 'Alice',
    email: 'visitor@anonymous.com',
    message: 'Hello! We offer state-of-the-art AI solutions including Cognitive Assistant AI, Robotic Process Automation (RPA), Predictive Analytics Engine, and Rapid Prototype Generator.',
    senderType: 'bot',
    timestamp: '2026-02-20T10:00:10.000Z'
  }
];

const KEYS = {
  USERS: 'synapseai_users',
  SERVICES: 'synapseai_services',
  BLOGS: 'synapseai_blogs',
  EVENTS: 'synapseai_events',
  INQUIRIES: 'synapseai_inquiries',
  APPOINTMENTS: 'synapseai_appointments',
  CHAT_LOGS: 'synapseai_chat_logs',
  MAIL_LOGS: 'synapseai_mail_logs',
  LOGGED_IN_USER: 'synapseai_logged_in_user',
  REVIEWS: 'synapseai_reviews',
  GALLERY: 'synapseai_gallery'
};

const initDB = () => {
  if (!localStorage.getItem(KEYS.USERS)) {
    const defaultUsers: User[] = [
      {
        id: 'u1',
        name: 'System Admin',
        email: 'admin@aisolutions.com',
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'u2',
        name: 'Laxmi Sah',
        email: 'laxmisah988@gmail.com',
        role: 'admin',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem(KEYS.USERS, JSON.stringify(defaultUsers));
    localStorage.setItem('synapseai_user_pw_admin@aisolutions.com', 'admin123');
    localStorage.setItem('synapseai_user_pw_laxmisah988@gmail.com', 'admin123');
    localStorage.setItem('synapseai_user_must_change_admin@aisolutions.com', 'false');
    localStorage.setItem('synapseai_user_must_change_laxmisah988@gmail.com', 'false');
  }
  if (!localStorage.getItem(KEYS.SERVICES)) {
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
  }
  if (!localStorage.getItem(KEYS.BLOGS)) {
    localStorage.setItem(KEYS.BLOGS, JSON.stringify(DEFAULT_BLOGS));
  }
  if (!localStorage.getItem(KEYS.EVENTS)) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(DEFAULT_EVENTS));
  }
  if (!localStorage.getItem(KEYS.INQUIRIES)) {
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(DEFAULT_INQUIRIES));
  }
  if (!localStorage.getItem(KEYS.APPOINTMENTS)) {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
  }
  if (!localStorage.getItem(KEYS.CHAT_LOGS)) {
    localStorage.setItem(KEYS.CHAT_LOGS, JSON.stringify(DEFAULT_CHAT_LOGS));
  }
  if (!localStorage.getItem(KEYS.MAIL_LOGS)) {
    localStorage.setItem(KEYS.MAIL_LOGS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.REVIEWS)) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.GALLERY)) {
    const defaultGallery: GalleryImage[] = [
      { id: 'g1', src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80', title: 'Cloud Network Infrastructure', category: 'Infrastructure', createdAt: new Date().toISOString() },
      { id: 'g2', src: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80', title: 'Team Collaboration Session', category: 'Culture', createdAt: new Date().toISOString() },
      { id: 'g3', src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80', title: 'Data Center Operations', category: 'Infrastructure', createdAt: new Date().toISOString() },
      { id: 'g4', src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', title: 'Strategy Workshop Meeting', category: 'Culture', createdAt: new Date().toISOString() },
      { id: 'g5', src: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80', title: 'AI Innovation Lab', category: 'Technology', createdAt: new Date().toISOString() }
    ];
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(defaultGallery));
  }
};

// Init cache
initDB();

// Dynamically fetch live lists from MongoDB Express server if running, and save inside local storage cache for full integrity.
const syncWithMongoDB = async () => {
  try {
    const bRes = await fetch('http://localhost:5000/api/blogs');
    if (bRes.ok) localStorage.setItem(KEYS.BLOGS, JSON.stringify(await bRes.json()));
    
    const eRes = await fetch('http://localhost:5000/api/events');
    if (eRes.ok) localStorage.setItem(KEYS.EVENTS, JSON.stringify(await eRes.json()));
    
    const sRes = await fetch('http://localhost:5000/api/services');
    if (sRes.ok) localStorage.setItem(KEYS.SERVICES, JSON.stringify(await sRes.json()));

    const uRes = await fetch('http://localhost:5000/api/users');
    if (uRes.ok) localStorage.setItem(KEYS.USERS, JSON.stringify(await uRes.json()));

    const aRes = await fetch('http://localhost:5000/api/appointments');
    if (aRes.ok) localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(await aRes.json()));

    const iRes = await fetch('http://localhost:5000/api/contact');
    if (iRes.ok) localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(await iRes.json()));

    const cRes = await fetch('http://localhost:5000/api/chat/history');
    if (cRes.ok) localStorage.setItem(KEYS.CHAT_LOGS, JSON.stringify(await cRes.json()));
  } catch (e) {
    console.warn('[MONGODB BRIDGE SYNC OFFLINE]: Local Express server is not started. Running securely on local cache fallback.');
  }
};

// Trigger initial sync
syncWithMongoDB();

export const db = {
  getUsers(): User[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  },
  getServices(): ServiceItem[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.SERVICES) || '[]');
  },
  getBlogs(): BlogPost[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.BLOGS) || '[]');
  },
  getEvents(): EventItem[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
  },
  getInquiries(): ContactInquiry[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.INQUIRIES) || '[]');
  },
  getAppointments(): Appointment[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.APPOINTMENTS) || '[]');
  },
  getChatLogs(): ChatMessage[] {
    syncWithMongoDB();
    return JSON.parse(localStorage.getItem(KEYS.CHAT_LOGS) || '[]');
  },
  getMailLogs(): MailLog[] {
    return JSON.parse(localStorage.getItem(KEYS.MAIL_LOGS) || '[]');
  },
  getReviews(): Review[] {
    return JSON.parse(localStorage.getItem(KEYS.REVIEWS) || '[]');
  },
  getGallery(): GalleryImage[] {
    return JSON.parse(localStorage.getItem(KEYS.GALLERY) || '[]');
  },

  saveUsers(data: User[]) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(data));
  },
  saveServices(data: ServiceItem[]) {
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(data));
  },
  saveBlogs(data: BlogPost[]) {
    localStorage.setItem(KEYS.BLOGS, JSON.stringify(data));
  },
  saveEvents(data: EventItem[]) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(data));
  },
  saveInquiries(data: ContactInquiry[]) {
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(data));
  },
  saveAppointments(data: Appointment[]) {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(data));
  },
  saveChatLogs(data: ChatMessage[]) {
    localStorage.setItem(KEYS.CHAT_LOGS, JSON.stringify(data));
  },
  saveMailLogs(data: MailLog[]) {
    localStorage.setItem(KEYS.MAIL_LOGS, JSON.stringify(data));
  },
  saveReviews(data: Review[]) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(data));
  },
  saveGallery(data: GalleryImage[]) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(data));
  },

  createReview(review: Omit<Review, 'id' | 'createdAt'>): Review {
    const reviews = this.getReviews();
    const newReview: Review = {
      ...review,
      id: 'r' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString()
    };
    reviews.unshift(newReview);
    this.saveReviews(reviews);
    return newReview;
  },

  deleteReview(id: string) {
    const reviews = this.getReviews();
    this.saveReviews(reviews.filter(r => r.id !== id));
  },

  createGalleryImage(image: Omit<GalleryImage, 'id' | 'createdAt'>): GalleryImage {
    const gallery = this.getGallery();
    const newImage: GalleryImage = {
      ...image,
      id: 'g' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString()
    };
    gallery.unshift(newImage);
    this.saveGallery(gallery);
    return newImage;
  },

  deleteGalleryImage(id: string) {
    const gallery = this.getGallery();
    this.saveGallery(gallery.filter(g => g.id !== id));
  },

  sendSimulatedMail(to: string, subject: string, body: string) {
    const logs = this.getMailLogs();
    const newLog: MailLog = {
      id: 'm' + Math.random().toString(36).substring(2, 11),
      to,
      subject,
      body,
      sentAt: new Date().toISOString()
    };
    logs.unshift(newLog);
    this.saveMailLogs(logs);

    // Production HTTP dispatch to local MERN server connected to MongoDB
    fetch('http://localhost:5000/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, body })
    })
    .then(res => res.json())
    .then(data => console.log('[SMTP LIVE DISPATCH SUCCESS]:', data))
    .catch(err => console.warn('[SMTP LOCAL FALLBACK ACTIVE]:', err.message));

    // Formspree fallback for live server preview
    fetch('https://formspree.io/f/xgegryob', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email: to, subject: subject, message: body })
    }).catch(() => {});
  },

  login(email: string, password: string): { success: boolean; user?: User; token?: string; error?: string; mustChangePassword?: boolean } {
    // Perform local auth verification
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return { success: false, error: 'User not found.' };
    }

    const storedPassword = localStorage.getItem(`synapseai_user_pw_${user.email.toLowerCase()}`) || 'admin123';
    if (storedPassword !== password) {
      return { success: false, error: 'Invalid credentials.' };
    }

    const mustChange = localStorage.getItem(`synapseai_user_must_change_${user.email.toLowerCase()}`) === 'true';
    const fakeToken = `jwt_simulated_token_${user.id}_${Date.now()}`;
    localStorage.setItem(KEYS.LOGGED_IN_USER, JSON.stringify({ user, token: fakeToken }));

    // Call backend MongoDB login API route asynchronously
    fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).catch(() => {});

    return { success: true, user, token: fakeToken, mustChangePassword: mustChange };
  },

  getCurrentSession(): { user: User; token: string } | null {
    const session = localStorage.getItem(KEYS.LOGGED_IN_USER);
    return session ? JSON.parse(session) : null;
  },

  logout() {
    localStorage.removeItem(KEYS.LOGGED_IN_USER);
  },

  // --- USER API: Saves to MongoDB ---
  createUser(name: string, email: string, role: 'admin' | 'inquiries_manager' | 'events_manager' | 'blogs_manager' | 'services_manager' | 'users_manager' | 'appointments_manager' = 'admin'): User {
    const users = this.getUsers();
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let tempPassword = '';
    for (let i = 0; i < 8; i++) {
      tempPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const newUser: User = {
      id: 'u' + Math.random().toString(36).substring(2, 11),
      name,
      email,
      role,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);
    localStorage.setItem(`synapseai_user_pw_${email.toLowerCase()}`, tempPassword);
    localStorage.setItem(`synapseai_user_must_change_${email.toLowerCase()}`, 'true');

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role })
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[USER PERSISTENCE ERROR]: Local server is offline.'));

    const loginUrl = `${window.location.origin}/admin`;
    const emailBody = `Hello ${name},
Welcome to your AI Solutions Account. Your credentials have been provisioned with the role: "${role}".

Below are your temporary login credentials:
- Login Email: ${email}
- Temporary Password: ${tempPassword}
- Access URL: ${loginUrl}`;

    this.sendSimulatedMail(email, 'AI Solutions Welcome - Account Provisioned Successfully', emailBody);
    return newUser;
  },

  updateUserPassword(email: string, newPassword: string) {
    localStorage.setItem(`synapseai_user_pw_${email.toLowerCase()}`, newPassword);
    localStorage.setItem(`synapseai_user_must_change_${email.toLowerCase()}`, 'false');
  },

  // --- CONTACT API: Saves to MongoDB ---
  createInquiry(inquiry: Omit<ContactInquiry, 'id' | 'date'>): ContactInquiry {
    const inquiries = this.getInquiries();
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: 'i' + Math.random().toString(36).substring(2, 11),
      date: new Date().toISOString()
    };
    inquiries.unshift(newInquiry);
    this.saveInquiries(inquiries);

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry)
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[INQUIRY PERSISTENCE ERROR]: Server offline.'));

    return newInquiry;
  },

  // --- SERVICE API: Saves to MongoDB ---
  createService(service: Omit<ServiceItem, 'id' | 'createdAt'>): ServiceItem {
    const services = this.getServices();
    const newService: ServiceItem = {
      ...service,
      id: 's' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString()
    };
    services.unshift(newService);
    this.saveServices(services);

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(service)
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[SERVICE PERSISTENCE ERROR]: Server offline.'));

    return newService;
  },

  updateService(id: string, updatedFields: Partial<ServiceItem>): ServiceItem {
    const services = this.getServices();
    const index = services.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Service not found');
    
    const updated = { ...services[index], ...updatedFields };
    services[index] = updated;
    this.saveServices(services);
    return updated;
  },

  deleteService(id: string) {
    const services = this.getServices();
    const filtered = services.filter(s => s.id !== id);
    this.saveServices(filtered);

    // Dispatch delete call to Express MongoDB
    fetch(`http://localhost:5000/api/services/${id}`, {
      method: 'DELETE'
    })
    .then(() => syncWithMongoDB())
    .catch(() => {});
  },

  // --- BLOG API: Saves to MongoDB ---
  createBlog(blog: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): BlogPost {
    const blogs = this.getBlogs();
    const newBlog: BlogPost = {
      ...blog,
      id: 'b' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    blogs.unshift(newBlog);
    this.saveBlogs(blogs);

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blog)
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[BLOG PERSISTENCE ERROR]: Server offline.'));

    return newBlog;
  },

  updateBlog(id: string, updatedFields: Partial<BlogPost>): BlogPost {
    const blogs = this.getBlogs();
    const index = blogs.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Blog post not found');

    const updated = { ...blogs[index], ...updatedFields, updatedAt: new Date().toISOString() };
    blogs[index] = updated;
    this.saveBlogs(blogs);
    return updated;
  },

  deleteBlog(id: string) {
    const blogs = this.getBlogs();
    const filtered = blogs.filter(b => b.id !== id);
    this.saveBlogs(filtered);

    // Dispatch delete call to Express MongoDB
    fetch(`http://localhost:5000/api/blogs/${id}`, {
      method: 'DELETE'
    })
    .then(() => syncWithMongoDB())
    .catch(() => {});
  },

  // --- EVENT API: Saves to MongoDB ---
  createEvent(event: Omit<EventItem, 'id' | 'registrants' | 'type'>): EventItem {
    const events = this.getEvents();
    const newEvent: EventItem = {
      ...event,
      id: 'e' + Math.random().toString(36).substring(2, 11),
      type: new Date(event.date) > new Date() ? 'upcoming' : 'past',
      registrants: []
    };
    events.unshift(newEvent);
    this.saveEvents(events);

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[EVENT PERSISTENCE ERROR]: Server offline.'));

    return newEvent;
  },

  updateEvent(id: string, updatedFields: Partial<EventItem>): EventItem {
    const events = this.getEvents();
    const index = events.findIndex(e => e.id === id);
    if (index === -1) throw new Error('Event not found');

    const updated = { ...events[index], ...updatedFields };
    if (updated.date) {
      updated.type = new Date(updated.date) > new Date() ? 'upcoming' : 'past';
    }
    events[index] = updated;
    this.saveEvents(events);
    return updated;
  },

  deleteEvent(id: string) {
    const events = this.getEvents();
    const filtered = events.filter(e => e.id !== id);
    this.saveEvents(filtered);

    // Dispatch delete call to Express MongoDB
    fetch(`http://localhost:5000/api/events/${id}`, {
      method: 'DELETE'
    })
    .then(() => syncWithMongoDB())
    .catch(() => {});
  },

  registerForEvent(eventId: string, registrant: { name: string; email: string }): { success: boolean; message: string } {
    const events = this.getEvents();
    const event = events.find(e => e.id === eventId);
    if (!event) return { success: false, message: 'Event not found.' };

    const alreadyRegistered = event.registrants.some(r => r.email.toLowerCase() === registrant.email.toLowerCase());
    if (alreadyRegistered) return { success: true, message: 'You have already registered for this event.' };

    event.registrants.push({
      name: registrant.name,
      email: registrant.email,
      registeredAt: new Date().toISOString()
    });

    this.saveEvents(events);

    const emailBody = `Hello ${registrant.name},
This is to confirm your registration for the upcoming event: "${event.title}".

Event Details:
- Location: ${event.location}
- Date: ${new Date(event.date).toLocaleString()}

We are excited to have you!`;

    this.sendSimulatedMail(registrant.email, `Confirmed: Registration for ${event.title}`, emailBody);
    return { success: true, message: 'Successfully registered! An confirmation email has been sent.' };
  },

  // --- APPOINTMENT API: Saves to MongoDB ---
  createAppointment(appointment: Omit<Appointment, 'id' | 'confirmed' | 'createdAt'>): Appointment {
    const appointments = this.getAppointments();
    const newAppointment: Appointment = {
      ...appointment,
      id: 'a' + Math.random().toString(36).substring(2, 11),
      confirmed: true,
      createdAt: new Date().toISOString()
    };
    appointments.unshift(newAppointment);
    this.saveAppointments(appointments);

    // Dispatch POST request to local Express Server to write directly to MongoDB
    fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appointment)
    })
    .then(() => syncWithMongoDB())
    .catch(() => console.warn('[APPOINTMENT PERSISTENCE ERROR]: Server offline.'));

    const emailBody = `Hello ${appointment.name},
Your appointment with our senior AI Solutions Advisor has been booked and confirmed successfully!

Appointment Details:
- Confirmed Date & Time: ${new Date(appointment.datetime).toLocaleString()}

We look forward to our session!`;

    this.sendSimulatedMail(appointment.email, 'AI Solutions Appointment Confirmed', emailBody);
    return newAppointment;
  },

  // --- CHATBOT KNOWLEDGE ENGINE: Saves Chat logs to MongoDB ---
  askAI(userName: string, userEmail: string, message: string): { botResponse: string; actionRequired?: string } {
    const logs = this.getChatLogs();
    const userMsgId = 'c' + Math.random().toString(36).substring(2, 11);
    logs.push({
      id: userMsgId,
      userName,
      email: userEmail,
      message,
      senderType: 'user',
      timestamp: new Date().toISOString()
    });

    // Dispatch User Chat message to local Express MongoDB
    fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, email: userEmail, message, senderType: 'user' })
    }).catch(() => {});

    const lowerMsg = message.toLowerCase();
    let responseText = "";
    let actionRequired: string | undefined = undefined;

    const services = this.getServices();
    const events = this.getEvents();
    const blogs = this.getBlogs();

    if (lowerMsg.includes('book') || lowerMsg.includes('schedule') || lowerMsg.includes('appointment') || lowerMsg.includes('calendar') || lowerMsg.includes('meeting')) {
      responseText = `I can absolutely help you schedule an appointment with one of our senior consultants! Please use the **Appointment Booking form** right here in the widget or our specialized page. Just pick a convenient date & time, and I'll trigger an instant email confirmation for you.`;
      actionRequired = 'SHOW_CALENDAR';
    }
    else if (lowerMsg.includes('service') || lowerMsg.includes('offer') || lowerMsg.includes('capability') || lowerMsg.includes('product') || lowerMsg.includes('what do you do')) {
      const serviceList = services.map(s => `- **${s.name}** (${s.category}): ${s.description}`).join('\n');
      responseText = `Welcome! At AI Solutions, we empower enterprises with state-of-the-art solutions. Here are our primary services:\n\n${serviceList}\n\nWould you like to schedule a demo of one of these features?`;
    }
    else if (services.some(s => lowerMsg.includes(s.name.toLowerCase()) || lowerMsg.includes(s.category.toLowerCase()))) {
      const matchedService = services.find(s => lowerMsg.includes(s.name.toLowerCase()) || lowerMsg.includes(s.category.toLowerCase()))!;
      responseText = `Ah, you're interested in **${matchedService.name}**! This fits under our *${matchedService.category}* line of work. It's designed to: "${matchedService.description}". I can book a deep-dive strategy call with our principal architect for this service. Would you like that?`;
    }
    else if (lowerMsg.includes('event') || lowerMsg.includes('summit') || lowerMsg.includes('workshop') || lowerMsg.includes('hackathon')) {
      const upcoming = events.filter(e => e.type === 'upcoming');
      if (upcoming.length > 0) {
        const list = upcoming.map(e => `- **${e.title}** on ${new Date(e.date).toLocaleDateString()} at ${e.location}`).join('\n');
        responseText = `We have exciting events coming up! Here's the current schedule:\n\n${list}\n\nYou can register for any of these directly on our Events page to secure your spot.`;
      } else {
        responseText = `We don't have any scheduled upcoming events at this exact moment, but we regularly host AI innovation summits. Check back soon!`;
      }
    }
    else if (lowerMsg.includes('blog') || lowerMsg.includes('article') || lowerMsg.includes('read') || lowerMsg.includes('learn') || lowerMsg.includes('post')) {
      const blogList = blogs.slice(0, 3).map(b => `- **${b.title}** (by ${b.author})`).join('\n');
      responseText = `We regularly post leading industry insights on our CMS blog. Here are our latest articles:\n\n${blogList}\n\nYou can read full insights and articles on our Blog section!`;
    }
    else if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('free') || lowerMsg.includes('license')) {
      responseText = `Our pricing is tailored to enterprise needs and scale. We offer starting subscription plans as well as custom prototype integration agreements. I'd recommend booking a brief 15-minute scoping call with us so we can provide an exact quotation!`;
      actionRequired = 'SHOW_CALENDAR';
    }
    else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey') || lowerMsg.includes('greetings')) {
      responseText = `Hello! 👋 I'm Alice, your AI Solutions assistant. I can help you with:\n\n1. Learn about our services & products\n2. Browse upcoming events & workshops\n3. Read our latest blog articles\n4. Book a free consultation demo\n5. Get pricing information\n\nJust type your question and I'll do my best to help!`;
    }
    else if (lowerMsg.includes('contact') || lowerMsg.includes('phone') || lowerMsg.includes('email') || lowerMsg.includes('address') || lowerMsg.includes('reach')) {
      responseText = `You can reach AI Solutions through:\n\n📧 Email: sales@aisolutions.com\n📞 Phone: +1 (800) 555-0192\n📍 Address: 100 Pine Street, Suite 1200, San Francisco, CA 94111\n\nOr fill out the contact form on our website: http://localhost:5173/`;
    }
    else if (lowerMsg.includes('who are you') || lowerMsg.includes('your name') || lowerMsg.includes('introduce yourself')) {
      responseText = `Hi there! 🤖 I'm **Alice**, a cognitive AI assistant **powered by AI Solutions Pro**.\n\nI'm directly connected to our live database — meaning I can pull real-time information about our services, upcoming events, blog articles, and even book appointments for you on the spot!\n\nI was built using the MERN stack (MongoDB, Express, React, Node.js) and I operate with a rule-based knowledge engine that analyzes actual website data to give you accurate, helpful responses.\n\nHow can I assist you today?`;
    }
    else if (lowerMsg.includes('about') || lowerMsg.includes('company') || lowerMsg.includes('tell me about')) {
      responseText = `**AI Solutions** is a leading enterprise technology company founded in 2024. We specialize in:\n\n🧠 Cognitive AI Agents\n⚡ Robotic Process Automation\n📊 Predictive Analytics\n🎨 Rapid Prototyping\n\nOur mission is to democratize advanced enterprise intelligence by delivering adaptive, secure, and context-aware solutions.\n\nLearn more: http://localhost:5173/`;
    }
    else if (lowerMsg.includes('demo') || lowerMsg.includes('trial') || lowerMsg.includes('try')) {
      responseText = `We'd love to give you a personalized demo! Click the 📅 calendar icon below or say "book appointment" and I'll help you schedule a free consultation with our team.`;
      actionRequired = 'SHOW_CALENDAR';
    }
    else if (lowerMsg.includes('help') || lowerMsg.includes('support') || lowerMsg.includes('assist')) {
      responseText = `I'm here to help! Here are some things you can ask me:\n\n• "What services do you offer?"\n• "Show me upcoming events"\n• "I want to book a demo"\n• "What are your prices?"\n• "Tell me about the company"\n• "Show me blog articles"\n\nOr ask me anything else and I'll try my best!`;
    }
    else if (lowerMsg.includes('thank') || lowerMsg.includes('thanks') || lowerMsg.includes('great') || lowerMsg.includes('awesome')) {
      responseText = `You're welcome! 😊 I'm glad I could help. If you have any more questions, feel free to ask anytime. You can also explore more on our website: http://localhost:5173/`;
    }
    else if (lowerMsg.includes('bye') || lowerMsg.includes('goodbye') || lowerMsg.includes('see you')) {
      responseText = `Goodbye! 👋 It was great chatting with you. If you ever need assistance again, I'm always here. Have a wonderful day!\n\nVisit us anytime: http://localhost:5173/`;
    }
    else {
      responseText = `That's a great question! While I may not have the specific answer right now, our team would love to help you directly.\n\n🌐 For more detailed information, please visit our website: http://localhost:5173/\n📅 Or you can book a free consultation with our experts — just say "book a demo"!\n📧 Contact us: sales@aisolutions.com`;
    }

    const botMsgId = 'c' + Math.random().toString(36).substring(2, 11);
    logs.push({
      id: botMsgId,
      userName: 'Alice',
      email: userEmail,
      message: responseText,
      senderType: 'bot',
      timestamp: new Date().toISOString()
    });

    // Dispatch Bot response Chat message to local Express MongoDB
    fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName: 'Alice', email: userEmail, message: responseText, senderType: 'bot' })
    }).catch(() => {});

    this.saveChatLogs(logs);
    return { botResponse: responseText, actionRequired };
  },

  exportToCSV(dataName: 'blogs' | 'events' | 'services' | 'users' | 'appointments' | 'inquiries'): string {
    let headers: string[] = [];
    let rows: string[][] = [];

    switch (dataName) {
      case 'blogs':
        headers = ['ID', 'Title', 'Category', 'Author', 'Created At'];
        rows = this.getBlogs().map(b => [b.id, b.title, b.category, b.author, b.createdAt]);
        break;
      case 'events':
        headers = ['ID', 'Title', 'Date', 'Location', 'Registrants Count'];
        rows = this.getEvents().map(e => [e.id, e.title, e.date, e.location, e.registrants.length.toString()]);
        break;
      case 'services':
        headers = ['ID', 'Name', 'Category', 'Created At'];
        rows = this.getServices().map(s => [s.id, s.name, s.category, s.createdAt]);
        break;
      case 'users':
        headers = ['ID', 'Name', 'Email', 'Role', 'Created At'];
        rows = this.getUsers().map(u => [u.id, u.name, u.email, u.role, u.createdAt]);
        break;
      case 'appointments':
        headers = ['ID', 'Name', 'Email', 'DateTime', 'Confirmed', 'Created At'];
        rows = this.getAppointments().map(a => [a.id, a.name, a.email, a.datetime, a.confirmed.toString(), a.createdAt]);
        break;
      case 'inquiries':
        headers = ['ID', 'Name', 'Email', 'Company', 'Job Title', 'Message', 'Date'];
        rows = this.getInquiries().map(i => [i.id, i.name, i.email, i.company, i.jobTitle, i.message, i.date]);
        break;
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    return csvContent;
  }
};

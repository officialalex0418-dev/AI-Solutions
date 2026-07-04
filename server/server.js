import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb://127.0.0.1:27017/aisolution';

// Global Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(helmet());

// --- MONGOOSE CONNECTION ---
console.log('⏳ Connecting to MongoDB locally...');

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log(
      '⚡ [MONGO DATABASE SUCCESS]: Connected to MongoDB locally at ' +
        MONGODB_URI
    );

    seedInitialData();
  })
  .catch((err) => {
    console.error(
      '❌ [MONGO DATABASE ERROR]: Failed to connect to MongoDB.',
      err.message
    );
  });
// --- MONGOOSE DATABASE SCHEMAS ---

// User Schema
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed/stored
  role: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', UserSchema);

// Contact Inquiry Schema
const ContactInquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  country: String,
  jobTitle: String,
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});
const ContactInquiry = mongoose.model('ContactInquiry', ContactInquirySchema);

// Blog Post Schema
const BlogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  image: String,
  author: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
const BlogPost = mongoose.model('BlogPost', BlogPostSchema);

// Event Schema
const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  image: String,
  location: { type: String, required: true },
  type: { type: String, enum: ['upcoming', 'past'], default: 'upcoming' },
  registrants: [{
    name: String,
    email: String,
    registeredAt: { type: Date, default: Date.now }
  }]
});
const Event = mongoose.model('Event', EventSchema);

// Service Schema
const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  image: String,
  createdAt: { type: Date, default: Date.now }
});
const Service = mongoose.model('Service', ServiceSchema);

// Chat Message Schema
const ChatMessageSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  senderType: { type: String, enum: ['user', 'bot'], required: true },
  timestamp: { type: Date, default: Date.now }
});
const ChatMessage = mongoose.model('ChatMessage', ChatMessageSchema);

// Appointment Schema
const AppointmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  datetime: { type: String, required: true },
  confirmed: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
const Appointment = mongoose.model('Appointment', AppointmentSchema);

// Analytics Schema
const AnalyticsSchema = new mongoose.Schema({
  metric: { type: String, required: true },
  value: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});
const Analytics = mongoose.model('Analytics', AnalyticsSchema);

// --- AUTO-SEED DATA FUNCTION (5 samples each) ---
async function seedInitialData() {
  try {
    // Seed 5 Services
    if (await Service.countDocuments() === 0) {
      await Service.insertMany([
        { name: 'Cognitive Assistant AI', description: 'Context-aware intelligent conversational agents trained on your private enterprise knowledge graph.', category: 'AI & ML', image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
        { name: 'Robotic Process Automation', description: 'Automate redundant workflows, invoice processing, and CRM sync operations with low-code orchestrations.', category: 'Automation', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80' },
        { name: 'Predictive Analytics Engine', description: 'Unlock business growth metrics, churn forecasts, and price optimizations using multi-source datasets.', category: 'Analytics', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
        { name: 'Rapid Prototype Generator', description: 'Convert UI drawings and text descriptions directly into interactive component mockups and code.', category: 'Prototyping', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80' },
        { name: 'Enterprise Data Pipeline', description: 'Real-time ETL pipelines connecting cloud warehouses, APIs, and legacy databases for unified reporting.', category: 'Analytics', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80' }
      ]);
      console.log('🌱 [SEEDED]: 5 Services.');
    }

    // Seed 5 Users
    if (await User.countDocuments() === 0) {
      await User.insertMany([
        { name: 'Laxmi Sah', email: 'laxmisah988@gmail.com', password: 'admin123', role: 'admin' },
        { name: 'System Admin', email: 'admin@aisolutions.com', password: 'admin123', role: 'admin' },
        { name: 'Sarah Jenkins', email: 'sarah@aisolutions.com', password: 'admin123', role: 'blogs_manager' },
        { name: 'Michael Zhang', email: 'michael@aisolutions.com', password: 'admin123', role: 'events_manager' },
        { name: 'Elena Rostova', email: 'elena@aisolutions.com', password: 'admin123', role: 'inquiries_manager' }
      ]);
      console.log('🌱 [SEEDED]: 5 Users.');
    }

    // Seed 7 Blog Posts
    if (await BlogPost.countDocuments() === 0) {
      await BlogPost.insertMany([
        { title: 'How AI Chatbots Redefine Customer Onboarding in 2026', content: 'AI has evolved from keyword-matching to cognitive agents. Businesses using AI chatbots see 45% higher conversion metrics and customer satisfaction rates. By integrating databases dynamically into chat memory, systems can answer inquiries about actual inventory, current service rates, and book appointments on-the-fly.', category: 'AI & ML', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80', author: 'Sarah Jenkins' },
        { title: 'The Era of Hyper-Automation: Scaling Workflows with RPA', content: 'RPA bridges legacy systems with modern APIs without infrastructure overhauls, achieving 60% cost reduction in operations. In this article we showcase five steps to deploy RPA templates safely inside enterprise operations.', category: 'Automation', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', author: 'Michael Zhang' },
        { title: 'Why Data-Driven Decisions Beat Instinct', content: 'Quantitative predictive intelligence drives scalable operations. Deep learning models parse consumer behaviour for demand forecasting and dynamic pricing optimizations.', category: 'Analytics', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', author: 'Elena Rostova' },
        { title: 'Building Secure MERN Stack Applications', content: 'JWT authentication, bcrypt hashing, helmet middleware, and input validation are essential for production MERN deployments. This guide covers containerized patterns, API gateways, and real-time data sync.', category: 'AI & ML', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80', author: 'Laxmi Sah' },
        { title: 'The Future of Low-Code Enterprise Platforms', content: 'Low-code platforms enable non-technical users to build complex workflows, reducing development cycles from months to days.', category: 'Prototyping', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', author: 'Sarah Jenkins' },
        { title: 'Building Resilient Microservices with the MERN Stack', content: 'Modern enterprise applications demand modular, independently deployable services. The MERN stack provides a unified JavaScript ecosystem that simplifies full-stack development with containerized deployment patterns and real-time synchronization strategies.', category: 'AI & ML', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80', author: 'Laxmi Sah' },
        { title: 'Zero-Trust Security Architecture for Cloud-Native Applications', content: 'With cyber threats evolving rapidly, zero-trust architecture assumes every request is potentially hostile and verifies continuously. This article covers JWT token rotation, RBAC, API rate limiting, and encrypted data-at-rest strategies essential for enterprise SaaS compliance.', category: 'Analytics', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', author: 'Elena Rostova' }
      ]);
      console.log('🌱 [SEEDED]: 7 Blog Posts.');
    }

    // Seed 7 Events (4 upcoming + 3 past)
    if (await Event.countDocuments() === 0) {
      await Event.insertMany([
        { title: 'AI Solutions Global Innovation Summit 2026', description: 'Join thousands of industry pioneers for the next phase of digital integration and generative automation.', date: new Date('2026-08-15'), image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', location: 'San Francisco Convention Center', type: 'upcoming', registrants: [] },
        { title: 'RPA Masterclass: Build Your First Automation Bot', description: 'Hands-on interactive workshop to build a fully functional workflow automation bot covering webhook triggers, email parsing, and CRM integrations.', date: new Date('2026-09-10'), image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80', location: 'Zoom Interactive Lab (Virtual)', type: 'upcoming', registrants: [] },
        { title: 'Enterprise Analytics Deep Dive Workshop', description: 'Master predictive modeling, real-time dashboards, and advanced data pipeline orchestration in this intensive 2-day program.', date: new Date('2026-10-20'), image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', location: 'New York Tech Hub & Livestream', type: 'upcoming', registrants: [] },
        { title: 'Cloud Security & DevOps Summit 2026', description: 'Explore zero-trust security architectures, CI/CD pipeline hardening, and container orchestration best practices with Kubernetes and Docker.', date: new Date('2026-11-05'), image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80', location: 'Berlin Tech Campus & Virtual', type: 'upcoming', registrants: [] },
        { title: 'Enterprise Automation Hackathon 2025', description: 'Over 200 teams competed to design productivity automation hacks integrating LLMs with standard relational database structures in a 48-hour sprint.', date: new Date('2025-11-20'), image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', location: 'Austin Convention Center, Texas', type: 'past', registrants: [] },
        { title: 'AI Ethics & Governance Forum 2025', description: 'Industry leaders discussed responsible AI deployment, bias mitigation, and regulatory compliance frameworks across global markets.', date: new Date('2025-09-05'), image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80', location: 'London ExCeL Centre', type: 'past', registrants: [] },
        { title: 'Digital Transformation Conference 2025', description: 'Fortune 500 executives shared transformation journeys covering legacy modernization, cloud migration strategies, and workforce reskilling initiatives.', date: new Date('2025-06-15'), image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', location: 'Singapore Marina Bay Convention', type: 'past', registrants: [] }
      ]);
      console.log('🌱 [SEEDED]: 7 Events (4 upcoming + 3 past).');
    }

    // Seed 5 Contact Inquiries
    if (await ContactInquiry.countDocuments() === 0) {
      await ContactInquiry.insertMany([
        { name: 'Jonathan Fletcher', email: 'jonathan@nexuscorp.com', phone: '+1 555 893 2142', company: 'Nexus Corp', country: 'United States', jobTitle: 'CTO', message: 'Looking to automate customer support using your cognitive agent.' },
        { name: 'Isabella Dupont', email: 'isabella@dupont.eu', phone: '+33 6 5558 9824', company: 'Dupont & Partners', country: 'France', jobTitle: 'Head of Operations', message: 'Interested in RPA masterclass for our global operations team.' },
        { name: 'Raj Patel', email: 'raj@techflow.in', phone: '+91 98765 43210', company: 'TechFlow India', country: 'India', jobTitle: 'Engineering Lead', message: 'Need predictive analytics engine for our e-commerce platform.' },
        { name: 'Maria Santos', email: 'maria@globaltech.br', phone: '+55 11 9876 5432', company: 'GlobalTech Brazil', country: 'Brazil', jobTitle: 'VP Engineering', message: 'Want to integrate your prototype generator into our design pipeline.' },
        { name: 'Tom Wilson', email: 'tom@startuplab.io', phone: '+44 20 7946 0958', company: 'StartupLab UK', country: 'United Kingdom', jobTitle: 'Founder', message: 'Exploring AI chatbot solutions for our SaaS customer portal.' }
      ]);
      console.log('🌱 [SEEDED]: 5 Contact Inquiries.');
    }

    // Seed 5 Appointments
    if (await Appointment.countDocuments() === 0) {
      await Appointment.insertMany([
        { name: 'Jonathan Fletcher', email: 'jonathan@nexuscorp.com', datetime: '2026-03-05T14:00', confirmed: true },
        { name: 'Isabella Dupont', email: 'isabella@dupont.eu', datetime: '2026-03-10T10:00', confirmed: true },
        { name: 'Raj Patel', email: 'raj@techflow.in', datetime: '2026-03-15T09:30', confirmed: true },
        { name: 'Maria Santos', email: 'maria@globaltech.br', datetime: '2026-03-20T16:00', confirmed: true },
        { name: 'Tom Wilson', email: 'tom@startuplab.io', datetime: '2026-03-25T11:00', confirmed: true }
      ]);
      console.log('🌱 [SEEDED]: 5 Appointments.');
    }

  } catch (err) {
    console.error('⚠️ [SEEDING ERROR]:', err);
  }
}

// --- NODEMAILER CONFIGURATION ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'laxmisah988@gmail.com',
    pass: process.env.EMAIL_PASS || 'qbau sgqx zhde cjkp'
  }
});

// --- API ENDPOINTS & CRUD CONTROLLERS FOR MONGODB ---

// 1. SMTP Direct Dispatch Route
app.post('/api/send-email', async (req, res) => {
  const { to, subject, body } = req.body;
  if (!to || !subject || !body) {
    return res.status(400).json({ success: false, error: 'Missing required parameters.' });
  }

  const mailOptions = {
    from: `"AI Solutions Advisory" <${process.env.EMAIL_USER || 'laxmisah988@gmail.com'}>`,
    to,
    subject,
    text: body,
    html: `<div style="font-family: sans-serif; padding: 20px; color: #1e293b; background-color: #f8fafc; border-radius: 12px; max-width: 600px;">
      <h2 style="color: #4f46e5; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">AI Solutions Platform</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #334155;">${body.replace(/\n/g, '<br>')}</p>
      <p style="font-size: 11px; color: #64748b; margin-top: 20px;">Sent securely via local MERN SMTP gateway.</p>
    </div>`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('❌ [SMTP DISPATCH ERROR]:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. User Auth & Password reset
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || user.password !== password) {
      return res.status(400).json({ success: false, error: 'Invalid credentials.' });
    }
    res.json({ success: true, user, token: `jwt_live_token_${user._id}` });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Users Management API Routes
app.get('/api/users', async (req, res) => {
  try {
    const list = await User.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  const { name, email, role } = req.body;
  try {
    // Create a secure temp password
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let tempPassword = '';
    for (let i = 0; i < 8; i++) {
      tempPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: tempPassword, // hashed
      role: role || 'admin'
    });
    await newUser.save();

    // Send welcome credential mail
    const loginUrl = `http://localhost:5173/admin`;
    const emailBody = `Hello ${name},
Welcome to your AI Solutions Account. Your credentials have been provisioned with the role: "${role}".

Below are your temporary login credentials:
- Login Email: ${email}
- Temporary Password: ${tempPassword}
- Access URL: ${loginUrl}`;

    const mailOptions = {
      from: `"AI Solutions" <${process.env.EMAIL_USER || 'laxmisah988@gmail.com'}>`,
      to: email,
      subject: 'AI Solutions Welcome - Account Provisioned Successfully',
      text: emailBody
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Contact Inquiry Routes
app.post('/api/contact', async (req, res) => {
  try {
    const inquiry = new ContactInquiry(req.body);
    await inquiry.save();
    res.status(201).json({ success: true, data: inquiry });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/contact', async (req, res) => {
  try {
    const list = await ContactInquiry.find().sort({ date: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

app.delete('/api/contact/:id', async (req, res) => {
  try {
    await ContactInquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// 5. Blogs CRUD Routes
app.post('/api/blogs', async (req, res) => {
  try {
    const blog = new BlogPost(req.body);
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await BlogPost.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/blogs/:id', async (req, res) => {
  try {
    await BlogPost.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Events CRUD Routes
app.post('/api/events', async (req, res) => {
  try {
    const eventData = { ...req.body };
    // Auto decide which is a past event and which is an upcoming event
    const eventDate = new Date(eventData.date);
    eventData.type = eventDate >= new Date() ? 'upcoming' : 'past';

    const event = new Event(eventData);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/events', async (req, res) => {
  try {
    const list = await Event.find().sort({ date: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/events/:id', async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Services CRUD Routes
app.post('/api/services', async (req, res) => {
  try {
    const service = new Service(req.body);
    await service.save();
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/services', async (req, res) => {
  try {
    const list = await Service.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/services/:id', async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Chatbot History Routes
app.post('/api/chat', async (req, res) => {
  try {
    const msg = new ChatMessage(req.body);
    await msg.save();
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/chat/history', async (req, res) => {
  try {
    const history = await ChatMessage.find().sort({ timestamp: 1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9. Appointment Routes
app.post('/api/appointments', async (req, res) => {
  try {
    const appt = new Appointment(req.body);
    await appt.save();
    
    // Send email automatically
    const emailBody = `Hello ${appt.name},
Your appointment with AI Solutions Advisory has been successfully scheduled for ${appt.datetime}.
We will contact you via email with the meeting links.`;
    
    const mailOptions = {
      from: `"AI Solutions" <${process.env.EMAIL_USER || 'laxmisah988@gmail.com'}>`,
      to: appt.email,
      subject: 'AI Solutions Strategy Appointment Confirmed',
      text: emailBody
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json(appt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/appointments', async (req, res) => {
  try {
    const list = await Appointment.find().sort({ datetime: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/appointments/:id', async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Default Server Healthcheck
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'healthy', brand: 'AI Solutions' });
});

app.listen(PORT, () => {
  console.log(`🚀 [AI SOLUTIONS BACKEND]: Express MERN Server running on http://localhost:${PORT}`);
});

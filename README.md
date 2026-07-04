# 🚀 How to Run "AI Solution" SaaS Platform Locally on Your Computer

Welcome! Follow this beginner-friendly step-by-step guide to host the **AI Solution** platform locally on your PC. This setup covers both the **React Frontend** and the **Node.js + Express SMTP Backend**.

---

## 📋 Prerequisites
Before we start, make sure you have the following installed on your PC:
1. **Node.js** (v16 or higher) - [Download Node.js here](https://nodejs.org/)
2. **Git** (Optional, but helpful) - [Download Git here](https://git-scm.com/)
3. **A Code Editor** - We recommend [VS Code](https://code.visualstudio.com/)

---

## 🛠️ Step 1: Extract or Clone the Project Files
1. Create a folder on your computer (e.g., `C:\projects\ai-solution`).
2. Place all the files you have generated into this directory.

---

## 📦 Step 2: Install Dependencies

### 1. For the Frontend (Vite + React)
Open your terminal/command prompt inside the project root directory (where `package.json` is located) and run:
```bash
npm install
```

### 2. For the Backend Server
We have created a Node/Express backend inside the `/server` folder. Navigate there in your terminal and install the dependencies:
```bash
cd server
npm install express cors nodemailer helmet
```

---

## 🔑 Step 3: Setup Your Environment Variables & MongoDB (`.env`)
Create a file named `.env` inside the `/server` directory to configure your credentials:

```env
# Server Port Configuration
PORT=5000

# Local MongoDB Configuration (Where your local data is saved)
MONGODB_URI=mongodb://127.0.0.1:27017/aisolution

# Email credentials (Ready to use with your provided credentials)
EMAIL_USER=laxmisah988@gmail.com
EMAIL_PASS="qbau sgqx zhde cjkp"
```

### 🔍 Where is MongoDB configured?
All database connections and mongoose schemas are defined in `server/server.js` on **line 11-23**:
```javascript
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aisolution';
mongoose.connect(MONGODB_URI, { ... });
```
If you wish to use a cloud database instead of a local one (like MongoDB Atlas), simply change `MONGODB_URI` in your `.env` file to your Atlas Connection String!

---

## 🚀 Step 4: Startup Commands

To run the system locally, you will start two separate terminals (one for the Backend Server, and one for the React Frontend).

### Terminal 1: Start the Express Backend Server
Navigate to the `server` directory and start the server:
```bash
cd server
node server.js
```
*You will see a success message: `🚀 [AI SOLUTION BACKEND]: Express MERN Server running on http://localhost:5000` and `✨ [SMTP]: Connection verified successfully.`*

### Terminal 2: Start the React Frontend
In a new terminal tab, stay in the project root directory and run:
```bash
npm run dev
```
*Vite will launch your React platform locally, usually at `http://localhost:5173` or `http://localhost:3000`.*

Open the address in your web browser to interact with your visually stunning platform!

---

## 💬 Alice AI Chatbot & Real Email Sender Features
* **Alice Chatbot resets automatically** on refresh so you always start with a clean onboarding window.
* **Live SMTP integration is pre-wired:** When you register for an Event or book an Appointment, the frontend makes a `POST` request to the local Express server (`http://localhost:5000/api/send-email`), which delivers the receipt directly to the visitor's mailbox using your Gmail credentials!
* **Bulletproof Public Gateway Fallback:** If you're previewing the website without running the backend server, a smart public fallback is integrated into `src/services/db.ts` to log email deliveries into your persistent browser memory and console!

---

## 🔐 Default Demo Admin Credentials
To access the protected **Admin Control Dashboard** with live charts, CSV export, and custom user provision features:
* **URL:** Click **Admin Portal** on the navbar.
* **Logins:** 
  * `admin@synapseai.com` / Password: `admin123`
  * `laxmisah988@gmail.com` / Password: `admin123`

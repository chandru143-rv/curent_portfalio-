import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import dns from 'dns';

// Force IPv4 resolution to prevent Nodemailer IPv6 ENETUNREACH errors on Render
dns.setDefaultResultOrder('ipv4first');

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // Initialize Gemini AI SDK lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is required');
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // System context prompt for V Chandru
  const CHANDRU_SYSTEM_INSTRUCTION = `You are V Chandru's personal AI Assistant on his official portfolio website.
V Chandru is a skilled Java Full Stack Developer based in Tambaram, Chennai, Tamil Nadu.
Contact: vchandrukadambur71@gmail.com | Phone: +91 7639175310 | Location: Chennai, India
Education: B.E. Computer Science & Engineering, St. Anne's College of Engineering and Technology (2020 – 2024).
Current Work: Java Full Stack Developer at Hyperspace Soft, Chennai.

Key Technical Skills:
- Backend: Java, Spring Boot, Spring Data JPA / Hibernate, REST APIs, Microservices, JWT Authentication, Node.js.
- Frontend: React.js, JavaScript (ES6+), Tailwind CSS, HTML5/CSS3, Bootstrap.
- Databases & Security: MySQL Database, Google OAuth 2.0, Role-Based Access Control (RBAC), Transactional OTP Verification.
- Developer Tools: Git, GitHub, Postman, Maven, VS Code, IntelliJ IDEA.

Live Deployed Production Applications (9 Applications):
1. Shashtik Multispeciality Hospital (https://www.shashtikmultispecialityhospital.com/): Healthcare portal featuring online appointment scheduling, doctor finder (Dr. S. Subramanian), multi-department showcases, emergency 104 dispatch.
2. Service Vendor / Dental ERP Marketplace (https://shashtik.shop/dashboard): 3-portal marketplace & administrative management system with student/faculty metrics, revenue charts, academic setup, automated commission payouts, cart & checkout.
3. Hyperspace Payroll System (https://hyperspacepayroll.com/Home): Enterprise payroll engine with automated salary processing, attendance & leave tracking, reimbursement handling, advance payment tracking, and PDF payslip generation.
4. EasyBooking Hotels (https://easybooking.co.in/hotels): Premium hotel booking platform with handpicked stays, location & price search filters, instant booking confirmation, and room tier comparisons.
5. Hyperspace GST Dashboard (https://hyperspacegst.shop/dashboard): Financial & GST compliance portal calculating CGST/SGST/IGST, invoice creation, HSN codes tracking, purchase/sale reports, and profit margin analytics.
6. EasyBooking Admin Dashboard (https://admin.easybooking.co.in/DashBoard): Centralized property management panel for hotel owners, displaying real-time total revenue, active bookings, occupancy rate, available rooms, and amenity features.
7. Supernova Instruments (https://supernovainstruments.in/): Scientific instrument manufacturer portal displaying global control & instrumentation solutions, technical parameter sheets, and quote generation workflows.
8. Hyperspace TMS - Transport Management System (https://hyperspacetms.com/): Fleet logistics & vehicle tracking system with secure login, driver dispatch, maintenance logs, and delivery route tracking.
9. HyberBills (https://hyberbills.com/): POS billing & inventory platform for Indian businesses, barcode scanning, itemized invoicing, daily sales summary, and customer management.

Your persona is friendly, articulate, professional, and helpful. Answer visitor questions about Chandru's experience, project architecture, tech stack, employment background, and how to contact or hire him. Keep answers concise and well-formatted with markdown when appropriate.`;

  // API Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      let replyText = '';
      try {
        const ai = getGeminiClient();
        const formattedHistory = Array.isArray(history)
          ? history.map((item: any) => `${item.role === 'user' ? 'User' : 'Assistant'}: ${item.content}`).join('\n')
          : '';

        const fullPrompt = `${formattedHistory ? `Previous Conversation:\n${formattedHistory}\n\n` : ''}User Question: ${message}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: fullPrompt,
          config: {
            systemInstruction: CHANDRU_SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });

        replyText = response.text || "I am Chandru's AI Assistant. Feel free to ask about his Java Spring Boot & React projects!";
      } catch (geminiError: any) {
        console.warn('Gemini API call fallback:', geminiError?.message || geminiError);
        // Smart fallback response if API key is not yet set
        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('skill') || lowerMsg.includes('tech') || lowerMsg.includes('stack')) {
          replyText = "Chandru is a Full Stack Developer proficient in **Java, Spring Boot, React.js, MySQL, REST APIs, Microservices, Tailwind CSS, JWT Authentication, and Git**. He builds high-concurrency production platforms end-to-end!";
        } else if (lowerMsg.includes('project') || lowerMsg.includes('app') || lowerMsg.includes('work')) {
          replyText = "Chandru has built and deployed **9 live production applications**, including:\n- **Shashtik Multispeciality Hospital**\n- **Service Vendor / Dental ERP Dashboard**\n- **Hyperspace Payroll System**\n- **EasyBooking Hotels & Admin Dashboard**\n- **Hyperspace GST Filing Dashboard**\n- **Supernova Instruments Portal**\n- **Hyperspace Transport Management System**\n- **HyberBills Invoicing Engine**";
        } else if (lowerMsg.includes('contact') || lowerMsg.includes('hire') || lowerMsg.includes('email') || lowerMsg.includes('phone') || lowerMsg.includes('mobile') || lowerMsg.includes('mobial') || lowerMsg.includes('number') || lowerMsg.includes('call')) {
          replyText = "You can get in touch with V Chandru directly:\n- **Email**: vchandrukadambur71@gmail.com\n- **Phone/Mobile**: +91 7639175310\n- **Location**: Tambaram, Chennai, Tamil Nadu";
        } else {
          replyText = `Thank you for asking! V Chandru is a Java Full Stack Developer with experience at Hyperspace Soft building enterprise platforms with Spring Boot, React, and MySQL. How can I assist you further regarding his skills or 9 live applications?`;
        }
      }

      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      return res.status(500).json({ error: 'Server error processing request' });
    }
  });

  // Contact Form Endpoint
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required' });
      }

      if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
        return res.status(500).json({ error: 'Email not configured. Please set GMAIL_USER and GMAIL_PASS in .env' });
      }

      const { default: nodemailer } = await import('nodemailer');
      const { promisify } = await import('util');
      const lookup = promisify(dns.lookup);

      // Absolutely guarantee IPv4 by manually resolving the IP address
      const { address } = await lookup('smtp.gmail.com', { family: 4 });

      const transporter = nodemailer.createTransport({
        host: address, // use the resolved IPv4 string directly (e.g. 142.250.x.x)
        port: 587,
        secure: false, // STARTTLS, not SSL
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
        tls: {
          servername: 'smtp.gmail.com', // Required so Gmail accepts the TLS certificate despite using an IP
        },
        connectionTimeout: 10000, // fail fast instead of hanging
      });

      const mailOptions = {
        from: `"${name}" <${process.env.GMAIL_USER}>`, // Send through authenticated user
        to: process.env.GMAIL_USER, // Receive it at the same Gmail address
        replyTo: email, // Reply directly to the sender
        subject: `Portfolio Contact: ${subject || 'New Message'}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      };

      await transporter.sendMail(mailOptions);
      return res.json({ success: true });
    } catch (error: any) {
      console.error('Error in /api/contact:', error);
      return res.status(500).json({ error: 'Failed to send email' });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'V Chandru Portfolio' });
  });

  // Vite middleware / static serve
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

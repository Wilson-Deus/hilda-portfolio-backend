const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── In-memory message store ──────────────────────────────────
const messages = [];

// ─── Profile Data ─────────────────────────────────────────────
const profile = {
  name: "Hilda Maeda",
  title: "Web Developer & Data Science Enthusiast",
  location: "Dar es Salaam, Tanzania",
  institution: "Eastern Africa Statistical Training Centre (EASTC)",
  email: "hildamaeda@gmail.com",
  phone: "0714837830",
  github: "https://github.com/hildamaeda/maedahilda",
  bio: "Passionate and creative developer focused on modern web technologies, backend systems, and responsive frontend interfaces. Currently expanding into Laravel, React, Kotlin, and Swift.",
  skills: [
    {
      category: "Core Web Development",
      tools: ["HTML5", "CSS3", "JavaScript (ES6+)", "Tailwind CSS", "PHP Procedural"]
    },
    {
      category: "Programming & Databases",
      tools: ["Python", "MySQL", "TypeScript (Beginner)", "Git & GitHub", "REST APIs"]
    },
    {
      category: "Mobile & Frameworks (Learning)",
      tools: ["Kotlin (Android)", "Swift (iOS)", "Laravel", "React", "Data Science Fundamentals"]
    }
  ]
};

// ─── Projects Data ────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "Student Management System",
    category: "Backend · Full Stack",
    description: "A robust and complete student management system featuring full CRUD operations, clean database architecture, session-based authentication, and a modern responsive interface. Built with PHP procedural backend and MySQL.",
    stack: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "HTML5"],
    status: "Completed",
    github: "https://github.com/hildamaeda/maedahilda",
    demo: null
  },
  {
    id: 2,
    title: "Weather Web App",
    category: "Frontend · API Integration",
    description: "An interactive real-time weather application that consumes live weather APIs to display current conditions, forecasts, and location-based data with a clean responsive UI that works across all devices.",
    stack: ["JavaScript", "Weather API", "HTML5", "Tailwind CSS", "Fetch API"],
    status: "Completed",
    github: "https://github.com/hildamaeda/maedahilda",
    demo: null
  },
  {
    id: 3,
    title: "Portfolio Website — Cloud Deployed",
    category: "Full Stack · Cloud",
    description: "Designed and deployed this personal portfolio website as a Cloud Computing module assignment at EASTC. Features animated hero, skill bars, scroll reveal animations, and a Node.js backend API deployed on Render.",
    stack: ["HTML/CSS/JS", "Node.js", "Express", "Vercel", "Render", "REST API"],
    status: "Live — 2026",
    github: null,
    demo: null
  }
];

// ─── Roadmap Data ─────────────────────────────────────────────
const roadmap = [
  { step: 1, from: "PHP Procedural", to: "Laravel Framework", area: "Backend Evolution" },
  { step: 2, from: "Vanilla JavaScript", to: "React & TypeScript", area: "Frontend Evolution" },
  { step: 3, from: "Kotlin + Swift", to: "Cross-Platform Mobile Apps", area: "Mobile Development" },
  { step: 4, from: "Basic APIs", to: "Scalable Backend Systems & Architecture", area: "Architecture" },
  { step: 5, from: "Data Science Fundamentals", to: "Machine Learning & Intelligent Web Apps", area: "Data Science" }
];

// ─── Routes ───────────────────────────────────────────────────

// Root
app.get('/', (req, res) => {
  res.json({
    message: "✨ Hilda Maeda — Portfolio API is live!",
    author: "Hilda Maeda",
    version: "1.0.0",
    endpoints: [
      "GET  /api/profile      → Profile information",
      "GET  /api/projects     → All projects",
      "GET  /api/projects/:id → Single project by ID",
      "GET  /api/skills       → Skills list",
      "GET  /api/roadmap      → Learning roadmap",
      "POST /api/contact      → Send a message"
    ]
  });
});

// Get profile
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: profile });
});

// Get all projects
app.get('/api/projects', (req, res) => {
  res.json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// Get single project
app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({
      success: false,
      error: 'Project not found.'
    });
  }
  res.json({ success: true, data: project });
});

// Get skills
app.get('/api/skills', (req, res) => {
  res.json({ success: true, data: profile.skills });
});

// Get roadmap
app.get('/api/roadmap', (req, res) => {
  res.json({ success: true, data: roadmap });
});

// Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Validate fields
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields (name, email, message) are required.'
    });
  }

  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  // Validate message length
  if (message.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'Message must be at least 10 characters long.'
    });
  }

  const entry = {
    id: messages.length + 1,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };

  messages.push(entry);
  console.log(`📩 New message from ${name} <${email}> at ${entry.receivedAt}`);

  res.status(201).json({
    success: true,
    message: `Thank you ${name}! Your message has been received. Hilda will get back to you soon.`,
    id: entry.id
  });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route '${req.originalUrl}' not found.`
  });
});

// Start
app.listen(PORT, () => {
  console.log(`✨ Hilda Portfolio API running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
});

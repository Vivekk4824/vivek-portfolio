const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  'https://portfolio.vivekkpatil.me',
  process.env.CLIENT_ORIGIN
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});



// ==========================================
// PORTFOLIO DATA
// ==========================================

const portfolioData = {
  hero: {
    name: "Vivek Rajendra Patil",
    title: "Final-year B.Tech Information Technology Student",
    tagline:
      "C++ Developer · Full-Stack Engineer · RAG & AI Systems",

    leetcode:
      "https://leetcode.com/u/Vivek_1276/",

    github:
      "https://github.com/Vivekk4824",

    linkedin:
      "https://linkedin.com/in/vivek-patil-it/",

    email:
      "vivekk.codes1@gmail.com",

    phone:
      "+91 7620834769",

    location:
      "Nashik, Maharashtra",

    stats: {
      leetcodeSolved: "600+",
      maxRating: "1679",
      codechef: "2-Star",
      cgpa: "8.39"
    }
  },

  about: {
    summary:
      "Final-year B.Tech Information Technology undergraduate with an 8.39 CGPA, specializing in C++, full-stack MERN development, and RAG-based AI systems. Solved 600+ DSA problems, reaching a LeetCode max rating of 1679, and built containerized, low-latency applications using Docker, REST APIs, and vector databases."
  },

  skills: [
    {
      category: "Languages",
      items: [
        "C++",
        "C",
        "Python",
        "JavaScript (ES6+)",
        "SQL"
      ]
    },
    {
      category: "Web & Backend",
      items: [
        "React.js",
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Tailwind CSS",
        "JWT",
        "OAuth 2.0",
        "Passport.js"
      ]
    },
    {
      category: "Databases & DevOps",
      items: [
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Docker",
        "Linux (WSL2)",
        "Git",
        "GitHub",
        "CI/CD",
        "k6"
      ]
    },
    {
      category: "AI / ML & Data",
      items: [
        "RAG",
        "ChromaDB",
        "Gemini API",
        "LangChain",
        "Scikit-learn",
        "Pandas",
        "NLTK",
        "Power BI"
      ]
    }
  ],

  experience: [
    {
      id: 1,
      role: "Data Analytics Trainee Intern",
      org: "Edunet Foundation – AICTE Skills4Future Program",
      type: "Internship",
      period: "Dec 2024 – Jan 2025",
      points: [
        "Performed exploratory data modeling and unsupervised NLP clustering on Indian email marketing datasets using Python and Scikit-learn.",
        "Built an interactive Power BI dashboard tracking campaign engagement metrics, open-rate trends, and customer segmentation insights."
      ]
    }
  ],

  projects: [
    {
      id: 1,
      name: "CodeForge",
      subtitle: "AI Coding Platform",
      stack: [
        "React",
        "Express",
        "MongoDB",
        "Docker",
        "Gemini API"
      ],
      liveDemo: "https://codeforge.vivekkpatil.me",
      github: "https://github.com/Vivekk4824",
      description:
        "Built a full-stack online IDE with Monaco Editor, multi-language code execution, and an AI assistant for code generation, debugging, optimization, and language conversion.",
      highlights: [
        "Used Docker-based warm pooling to eliminate cold-start container overhead.",
        "Load-tested APIs with k6 at 5 concurrent VUs, reaching 389ms p95 latency on validated endpoints.",
        "Secured sandboxed execution with Passport.js Google and GitHub OAuth 2.0, rate limiting, and per-user quotas."
      ]
    },

    {
      id: 2,
      name: "Memora",
      subtitle: "AI Decision Intelligence Platform",
      stack: [
        "Python",
        "Streamlit",
        "ChromaDB",
        "Gemini API"
      ],
      github: "https://github.com/Vivekk4824/memora",
      description:
        "Architected a Retrieval-Augmented Generation pipeline that ingests Slack threads, Gmail messages, and technical documents into a unified semantic knowledge base.",
      highlights: [
        "Implemented vector indexing and semantic ranking with ChromaDB.",
        "Used Gemini API to generate answers with inline citations.",
        "Traced business and architectural decisions back to primary sources."
      ]
    },

    {
      id: 3,
      name: "VendorMap",
      subtitle: "GIS-Based Vendor Zoning System",
      stack: [
        "React",
        "FastAPI",
        "PostgreSQL",
        "GeoPandas",
        "Scikit-learn"
      ],
      github: "https://github.com/Vivekk4824/final-yr-project",
      description:
        "Developed a GIS-enabled decision support platform for vendor management, location recommendations, and administrative allocation workflows, processing 308 municipal zone records with 258 GIS-usable spatial references.",
      highlights: [
        "Built a Weighted MCDA recommendation engine with 100% top-ranked location stability across 224 sensitivity scenarios and 99.77% mean rank correlation.",
        "Validated with 69 backend and 58 frontend test passes, plus 14 WhatsApp integration tests.",
        "Completed computational geometry validation for 10 pilot vending slots."
      ]
    }
  ],

  achievements: [
    {
      icon: "🏆",
      title: "Competitive Programming",
      desc: "Solved 600+ LeetCode problems (max rating: 1679) and achieved a 2-Star rating on CodeChef."
    },
    {
      icon: "🌐",
      title: "Open Source Contributions",
      desc: "Hacktoberfest 2025 Super Contributor; ranked 319 in GirlScript Summer of Code 2025 with 11 merged PRs and 101 contribution points."
    },
    {
      icon: "🚀",
      title: "Odoo Hackathon 2026 Grand Finalist",
      desc: "Built and deployed a full-stack HR and payroll solution during a 24-hour onsite coding finale."
    },
    {
      icon: "📜",
      title: "Postman API Fundamentals Student Expert",
      desc: "Verified proficiency in REST API testing, request workflows, and automated scripting."
    }
  ],

  certificates: [
    {
      name: "Postman API Fundamentals Student Expert",
      org: "Postman",
      date: "Oct 2025"
    },
    {
      name: "Python Spoken Tutorial Certificate",
      org: "IIT Bombay – Spoken Tutorial Project",
      date: "Nov 2025"
    },
    {
      name: "CPP Spoken Tutorial Certificate",
      org: "IIT Bombay – Spoken Tutorial Project",
      date: "May 2024"
    }
  ],

  education: [
    {
      degree: "B.Tech – Information Technology",
      institution:
        "K.K. Wagh Institute of Engineering Education and Research",
      location: "Nashik, India",
      period: "Jul 2023 – Jun 2027",
      score: "CGPA: 8.39",
      courses: [
        "Data Structures",
        "Analysis of Algorithms",
        "Operating Systems",
        "Databases",
        "Cloud Computing",
        "Big Data Analytics",
        "Machine Learning",
      ]
    },

    {
      degree:
        "Higher Secondary Certificate (Class XII)",
      institution:
        "Amro Junior College of Arts, Science & Commerce",
      location: "Nashik, India",
      period: "Jul 2022 – Mar 2023",
      score: "72.83%",
      courses: []
    },

    {
      degree:
        "Secondary School Certificate (Class X)",
      institution:
        "St. Lawrence High School & Jr. College",
      location: "Nashik, India",
      period: "Jun 2020 – May 2021",
      score: "80.00%",
      courses: []
    }
  ]
};


// ==========================================
// PORTFOLIO ROUTES
// ==========================================

app.get("/api/portfolio", (req, res) => {
  res.json(portfolioData);
});

app.get("/api/portfolio/hero", (req, res) => {
  res.json(portfolioData.hero);
});

app.get("/api/portfolio/skills", (req, res) => {
  res.json(portfolioData.skills);
});

app.get("/api/portfolio/projects", (req, res) => {
  res.json(portfolioData.projects);
});

app.get("/api/portfolio/experience", (req, res) => {
  res.json(portfolioData.experience);
});

app.get("/api/portfolio/achievements", (req, res) => {
  res.json(portfolioData.achievements);
});

app.get("/api/portfolio/education", (req, res) => {
  res.json(portfolioData.education);
});


// ==========================================
// RESUME
// ==========================================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

const resumeRoutes = require(
  "./routes/resumeRoutes"
);
const leetcodeRoutes = require("./routes/leetcodeRoutes");

app.use(
  "/api/resume",
  resumeRoutes
);
app.use(
  "/api/leetcode",
  leetcodeRoutes
);

// ==========================================
// ROOT
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message: "Vivek Portfolio API is running"
  });

  app.use((err, req, res, next) => {
    console.error("Unhandled server error:", err);
    res.status(500).json({ message: "Internal server error" });
  });
});


// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});
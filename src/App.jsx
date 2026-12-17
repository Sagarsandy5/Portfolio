import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Github, Linkedin, Mail, Phone, Download, ExternalLink, Menu, X, ChevronDown,
  ArrowUp, Send, CheckCircle2, MapPin, GraduationCap, Award, Terminal, Code2,
  Server, Database, Cloud, Wrench, Gamepad2, Activity, Wand2, Globe, Heart,
  Briefcase,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Content sourced from Sagar's resume — swap for API data later
// ---------------------------------------------------------------------------

const ROLES = [
  "Java Full Stack Developer",
  "React.js Developer",
  "Spring Boot Developer",
  "Generative AI Enthusiast",
];

const CONTACT = {
  phone: "+91 81055 42881",
  phoneHref: "tel:+918105542881",
  email: "sagarbarmapla@gmail.com",
  location: "Davangere, Karnataka",
  github: "https://github.com/sagarbarmapla",
  linkedin: "https://linkedin.com/in/sagar-barmapla-ab7b182a9",
};

const SOCIALS = [
  { name: "GitHub", icon: Github, href: CONTACT.github, external: true },
  { name: "LinkedIn", icon: Linkedin, href: CONTACT.linkedin, external: true },
  { name: "Email", icon: Mail, href: `mailto:${CONTACT.email}`, external: false },
];

const BADGES = ["CGPA 8.57", "AWS Certified", "500+ hrs Full Stack Training"];

const EDUCATION = [
  { year: "2022 – 2026", title: "B.E., Computer Science & Engineering", place: "Bapuji Institute of Engineering & Technology, Davangere", meta: "CGPA 8.57" },
  { year: "2020 – 2022", title: "Class XII (PCMB)", place: "Sri Sannidhi PU College, Kotturu", meta: "92.16%" },
  { year: "2019 – 2020", title: "Class X (SSLC)", place: "Sri Markandeshwara EM School, Hospet", meta: "68.8%" },
];

const EXPERIENCE = {
  title: "Java Full Stack Developer Intern",
  place: "JSpiders, Bengaluru",
  bullets: [
    "Completed 500+ hours of Java Full Stack training covering Core Java, Advanced Java, JDBC, Spring MVC, Servlets, JSP, HTML5, CSS3, and JavaScript.",
    "Followed Agile-style development with weekly code reviews, building strong DSA fundamentals for interview readiness.",
  ],
};

const SKILL_CATEGORIES = [
  { title: "Languages", icon: Terminal, items: [
    { name: "Java", level: 88 }, { name: "Advanced Java", level: 80 },
    { name: "Python", level: 72 }, { name: "C", level: 65 },
  ]},
  { title: "Web", icon: Code2, items: [
    { name: "HTML5", level: 92 }, { name: "CSS3", level: 88 },
    { name: "JavaScript", level: 82 }, { name: "Servlets & JSP", level: 75 },
  ]},
  { title: "Frameworks", icon: Server, items: [
    { name: "Spring Boot", level: 85 }, { name: "Spring MVC", level: 82 },
    { name: "JDBC", level: 85 }, { name: "Hibernate", level: 75 },
  ]},
  { title: "Databases", icon: Database, items: [
    { name: "MySQL", level: 85 }, { name: "SQL / RDBMS", level: 85 },
    { name: "MongoDB", level: 65 },
  ]},
  { title: "Cloud & DevOps", icon: Cloud, items: [
    { name: "AWS (EC2, S3, IAM)", level: 68 }, { name: "Git & GitHub", level: 90 },
    { name: "Maven", level: 78 }, { name: "AWS CLI", level: 65 },
  ]},
  { title: "Tools", icon: Wrench, items: [
    { name: "Eclipse IDE", level: 85 }, { name: "VS Code", level: 90 },
    { name: "XAMPP", level: 70 },
  ]},
];

const SOFT_SKILLS = ["Teamwork", "Critical Thinking", "Leadership"];

const CERTIFICATIONS = [
  { title: "Introduction to Generative AI", issuer: "AWS" },
  { title: "AWS CLI", issuer: "AWS" },
  { title: "DevOps Engineer", issuer: "Infosys Springboard" },
  { title: "Machine Learning with Python", issuer: "Infosys Springboard" },
];

const PROJECTS = [
  {
    title: "Dynamic Educational Optimization & Personalized Learning Path",
    tag: "Main Project",
    icon: GraduationCap,
    blurb: "An AI-powered learning platform that recommends skill-based content using an LLM and curated video resources.",
    tech: ["React.js", "REST APIs", "Groq LLM", "YouTube Data API", "HTML5", "CSS3"],
    features: [
      "Built responsive Login, Home, and Learning View pages in React.js",
      "Integrated REST APIs for user authentication and dynamic content rendering",
      "Leveraged Groq LLM and the YouTube Data API for skill-based recommendations",
      "Collaborated in a Git-based development workflow",
    ],
  },
  {
    title: "3D Maze Runner Game",
    tag: "Mini Project — Frontend",
    icon: Gamepad2,
    blurb: "An interactive in-browser 3D maze game rendered with Three.js and custom Blender models.",
    tech: ["Three.js", "Blender", "JavaScript ES6", "HTML5", "CSS3"],
    features: [
      "Rendered interactive 3D maze blocks in-browser at 60 FPS across 5 levels",
      "Integrated 8 Blender GLTF models into the scene",
      "Collision detection with under 100ms input response",
    ],
  },
  {
    title: "Hospital Management System",
    tag: "RDBMS Mini Project",
    icon: Activity,
    blurb: "A relational database system automating hospital scheduling and billing end to end.",
    tech: ["Java", "MySQL", "JDBC", "SQL", "Stored Procedures", "Triggers"],
    features: [
      "Designed a 3NF schema across 8 tables holding 500+ records",
      "Created 10+ stored procedures and triggers to automate scheduling and billing",
      "Reduced manual data entry by roughly 60%",
      "Tuned JDBC queries to execute in under 150ms",
    ],
  },
  {
    title: "Generative AI Applications",
    tag: "Mini Projects",
    icon: Wand2,
    blurb: "Two Generative AI-powered apps: a tourist spot suggestion tool and a Q&A assistant.",
    tech: ["Python", "Generative AI APIs", "REST APIs"],
    features: [
      "Built two AI-powered apps on top of Generative AI REST APIs",
      "Delivered personalised recommendations in under 3 seconds",
      "Achieved 85%+ relevance score on Q&A responses",
    ],
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// ---------------------------------------------------------------------------

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const sectionRefs = useRef({});

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = deleting ? 35 : 70;
    const t = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else if (displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % ROLES.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIndex]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollTop = h.scrollTop || document.body.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setScrollPct(height > 0 ? (scrollTop / height) * 100 : 0);
      setShowTop(scrollTop > 500);

      let current = "home";
      Object.entries(sectionRefs.current).forEach(([id, el]) => {
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => e.key === "Escape" && setSelectedProject(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const registerRef = (id) => (el) => { sectionRefs.current[id] = el; };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (form.phone && !/^[0-9+\-\s()]{7,15}$/.test(form.phone)) errs.phone = "Enter a valid phone number.";
    if (!form.subject.trim()) errs.subject = "Subject is required.";
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = "Message should be at least 10 characters.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      }, 2800);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-x-hidden">
      <style>{`
        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.08); }
          66% { transform: translate(-25px, 25px) scale(0.94); }
        }
        .blob-a { animation: floatBlob 14s ease-in-out infinite; }
        .blob-b { animation: floatBlob 18s ease-in-out infinite; animation-delay: -6s; }
        .blob-c { animation: floatBlob 16s ease-in-out infinite; animation-delay: -10s; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeInUp 0.7s ease-out both; }
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-start infinite; }
        @keyframes splashPulse { 0%, 100% { opacity: 0.5; transform: scale(0.96); } 50% { opacity: 1; transform: scale(1.02); } }
        .splash-pulse { animation: splashPulse 1s ease-in-out infinite; }
        @keyframes toastIn { from { opacity: 0; transform: translate(-50%, 12px); } to { opacity: 1; transform: translate(-50%, 0); } }
        .toast-in { animation: toastIn 0.25s ease-out both; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* ---------------- Loading splash ---------------- */}
      {loading && (
        <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
          <div className="splash-pulse font-mono text-2xl tracking-tight">
            <span className="text-indigo-500">&lt;</span>Sagar<span className="text-cyan-500">/&gt;</span>
          </div>
        </div>
      )}

      {/* ---------------- Scroll progress ---------------- */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* ---------------- Nav ---------------- */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollToSection("home")} className="font-mono font-semibold text-lg">
            <span className="text-indigo-500">&lt;</span>Sagar<span className="text-cyan-500">/&gt;</span>
          </button>

          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors duration-200 ${activeSection === item.id ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600"}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full text-slate-700"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white font-mono text-sm">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-6 py-3 ${activeSection === item.id ? "text-indigo-600" : "text-slate-500"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ---------------- Hero ---------------- */}
      <section
        id="home"
        ref={registerRef("home")}
        className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-indigo-200/40 blur-3xl blob-a pointer-events-none" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-violet-200/40 blur-3xl blob-b pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-cyan-200/30 blur-3xl blob-c pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10 w-full">
          {/* Left: intro */}
          <div className="fade-up">
            <p className="font-mono text-cyan-600 mb-4">Hi, I'm</p>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
              Sagar Barmapla
            </h1>
            <div className="font-mono text-lg sm:text-xl mb-6 h-8">
              <span className="text-slate-600">{displayed}</span>
              <span className="cursor-blink text-indigo-500">|</span>
            </div>
            <p className="max-w-md mb-6 leading-relaxed text-slate-600">
              CS Engineering graduate skilled in Java Full Stack development, JDBC, Spring Framework,
              MySQL, and Generative AI — seeking an entry-level Java / Full Stack Developer role.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {BADGES.map((b) => (
                <span key={b} className="text-xs font-mono px-3 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700">
                  {b}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => showToast("Link this button to your hosted resume PDF.")}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-medium hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
              >
                <Download size={16} /> Download Resume
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 font-medium hover:bg-slate-50 transition-colors"
              >
                Hire Me
              </button>
            </div>

            <div className="flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.name}
                  className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 transition-colors text-slate-700"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: signature terminal window */}
          <div className="fade-up" style={{ animationDelay: "0.15s" }}>
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-slate-50">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs font-mono text-slate-500">developer.json</span>
              </div>
              <pre className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
<code>
<span className="text-slate-400">{"{"}</span>{"\n"}
{"  "}<span className="text-cyan-600">"name"</span>: <span className="text-indigo-600">"Sagar Barmapla"</span>,{"\n"}
{"  "}<span className="text-cyan-600">"roles"</span>: [{"\n"}
{"    "}<span className="text-indigo-600">"Java Full Stack Developer"</span>,{"\n"}
{"    "}<span className="text-indigo-600">"React.js Developer"</span>,{"\n"}
{"    "}<span className="text-indigo-600">"Spring Boot Developer"</span>{"\n"}
{"  "}],{"\n"}
{"  "}<span className="text-cyan-600">"cgpa"</span>: <span className="text-violet-600">8.57</span>,{"\n"}
{"  "}<span className="text-cyan-600">"currentlyLearning"</span>: <span className="text-indigo-600">"applied Generative AI"</span>,{"\n"}
{"  "}<span className="text-cyan-600">"availableForHire"</span>: <span className="text-violet-600">true</span>{"\n"}
<span className="text-slate-400">{"}"}</span>
</code>
              </pre>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 rounded-full animate-bounce text-slate-400"
        >
          <ChevronDown size={22} />
        </button>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" ref={registerRef("about")} className="max-w-6xl mx-auto px-6 py-24">
        <SectionHeading eyebrow="About" title="A little more about me" />

        <div className="grid md:grid-cols-5 gap-12 mt-12">
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <div className="relative w-48 h-48 mb-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 blur-md opacity-40" />
              <div className="absolute inset-1 rounded-full flex items-center justify-center font-mono text-4xl font-bold bg-white text-slate-900 border border-slate-200">
                SB
              </div>
            </div>

            <div className="space-y-4 w-full">
              <InfoRow icon={MapPin} label="Location" value={CONTACT.location} />
              <InfoRow icon={Phone} label="Phone" value={CONTACT.phone} href={CONTACT.phoneHref} />
              <InfoRow icon={Mail} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
              <InfoRow icon={Globe} label="Languages" value="English, Kannada, Hindi" />
              <InfoRow icon={Heart} label="Interests" value="Gaming, Cricket, Rubik's Cube, Biking" />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xl font-semibold mb-3">Career Objective</h3>
            <p className="leading-relaxed mb-10 text-slate-600">
              CS Engineering graduate (CGPA 8.57) skilled in Java Full Stack development, JDBC,
              Spring Framework, MySQL, and Generative AI. Completed 500+ hours of Java Full Stack
              training at JSpiders, Bengaluru — AWS, Machine Learning, and DevOps certified.
              Seeking an entry-level Java / Full Stack Developer role.
            </p>

            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Briefcase size={18} className="text-indigo-500" /> Internship & Training
            </h3>
            <div className="rounded-2xl border border-slate-200 p-5 mb-10">
              <p className="font-medium">{EXPERIENCE.title}</p>
              <p className="text-sm text-cyan-600 font-mono mb-3">{EXPERIENCE.place}</p>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {EXPERIENCE.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-indigo-400 mt-1">›</span> {b}
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="text-xl font-semibold mb-6">Education</h3>
            <div className="space-y-6">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="w-3 h-3 rounded-full bg-indigo-500 mt-1.5" />
                    {i < EDUCATION.length - 1 && <span className="w-px flex-1 bg-slate-200" />}
                  </div>
                  <div className="pb-6 flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <p className="font-mono text-xs text-cyan-600">{edu.year}</p>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{edu.meta}</span>
                    </div>
                    <p className="font-medium mt-1">{edu.title}</p>
                    <p className="text-sm text-slate-500">{edu.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Skills ---------------- */}
      <section id="skills" ref={registerRef("skills")} className="px-6 py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="Skills" title="What I work with" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-md shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-100 to-cyan-100">
                    <cat.icon size={18} className="text-indigo-600" />
                  </div>
                  <h3 className="font-mono font-medium">{cat.title}</h3>
                </div>
                <div className="space-y-4">
                  {cat.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span>{skill.name}</span>
                        <span className="text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden bg-slate-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-mono text-slate-500 mr-1">Soft skills:</span>
            {SOFT_SKILLS.map((s) => (
              <span key={s} className="text-xs font-mono px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Certifications ---------------- */}
      <section id="certifications" className="max-w-6xl mx-auto px-6 py-24">
        <SectionHeading eyebrow="Certifications" title="Credentials I've earned" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {CERTIFICATIONS.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 p-5 text-center hover:shadow-md hover:border-indigo-200 transition-all duration-300">
              <div className="w-11 h-11 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center">
                <Award size={18} className="text-indigo-600" />
              </div>
              <p className="font-medium text-sm mb-1">{c.title}</p>
              <p className="text-xs font-mono text-slate-500">{c.issuer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Projects ---------------- */}
      <section id="projects" ref={registerRef("projects")} className="px-6 py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="Projects" title="Things I've built" />

          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            {PROJECTS.map((p) => (
              <button
                key={p.title}
                onClick={() => setSelectedProject(p)}
                className="text-left rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 group hover:shadow-md hover:border-indigo-200"
              >
                <div className="h-32 bg-gradient-to-br from-indigo-100 via-violet-100 to-cyan-100 flex items-center justify-center">
                  <p.icon size={36} className="text-indigo-600 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-mono text-cyan-600 mb-1">{p.tag}</p>
                  <h3 className="font-medium mb-2">{p.title}</h3>
                  <p className="text-sm mb-4 leading-relaxed text-slate-600">{p.blurb}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs font-mono px-2 py-1 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700">{t}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" ref={registerRef("contact")} className="max-w-6xl mx-auto px-6 py-24">
        <SectionHeading eyebrow="Contact" title="Let's build something" centered />

        <div className="grid lg:grid-cols-5 gap-10 mt-12">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-semibold mb-4">Reach me directly</h3>
              <div className="space-y-4">
                <InfoRow icon={Mail} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
                <InfoRow icon={Phone} label="Phone" value={CONTACT.phone} href={CONTACT.phoneHref} />
                <InfoRow icon={MapPin} label="Location" value={CONTACT.location} />
              </div>
              <div className="flex gap-3 mt-6">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    aria-label={s.name}
                    className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 transition-colors text-slate-700"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5" noValidate>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-400 transition-colors"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-400 transition-colors"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Phone (optional)" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-400 transition-colors"
                />
              </Field>
              <Field label="Subject" error={errors.subject}>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-400 transition-colors"
                />
              </Field>
            </div>

            <Field label="Message" error={errors.message}>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the project or role..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-400 transition-colors resize-none"
              />
            </Field>

            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-medium hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
            >
              {submitted ? <CheckCircle2 size={18} /> : <Send size={16} />}
              {submitted ? "Message sent" : "Send message"}
            </button>
            {submitted && (
              <p className="text-sm text-cyan-600 fade-up">
                Thanks — this preview form validates locally; the live site will save this to PostgreSQL and email you.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="px-6 py-10 border-t border-slate-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-mono text-slate-500">© {new Date().getFullYear()} Sagar Barmapla. Built with React & Tailwind.</p>
          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                aria-label={s.name}
                className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* ---------------- Back to top ---------------- */}
      {showTop && (
        <button
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg hover:opacity-90 transition-opacity"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* ---------------- Toast ---------------- */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 toast-in px-5 py-3 rounded-full border border-slate-200 bg-white font-mono text-sm shadow-lg text-slate-700">
          {toast}
        </div>
      )}

      {/* ---------------- Project modal ---------------- */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-2xl border border-slate-200 bg-white overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="h-32 bg-gradient-to-br from-indigo-100 via-violet-100 to-cyan-100 flex items-center justify-center relative">
              <selectedProject.icon size={36} className="text-indigo-600" />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 text-slate-700 hover:bg-white"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-mono text-cyan-600 mb-1">{selectedProject.tag}</p>
              <h3 className="text-lg font-semibold mb-2">{selectedProject.title}</h3>
              <p className="text-sm mb-5 leading-relaxed text-slate-600">{selectedProject.blurb}</p>

              <p className="font-mono text-xs text-cyan-600 mb-2">Tech stack</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="text-xs font-mono px-2 py-1 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700">{t}</span>
                ))}
              </div>

              <p className="font-mono text-xs text-cyan-600 mb-2">Highlights</p>
              <ul className="space-y-1.5 text-sm mb-6 text-slate-600">
                {selectedProject.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-indigo-400 mt-1">›</span> {f}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3">
                <button
                  onClick={() => showToast("Add this project's repo link here.")}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  <Github size={15} /> Code
                </button>
                <button
                  onClick={() => showToast("Add a live demo link here.")}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-medium text-sm hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={15} /> Live demo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small reusable bits
// ---------------------------------------------------------------------------

function SectionHeading({ eyebrow, title, centered }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="font-mono text-cyan-600 text-sm mb-2">// {eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-slate-100">
        <Icon size={15} className="text-indigo-600" />
      </div>
      <div>
        <p className="text-xs font-mono text-slate-500">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="hover:opacity-80 transition-opacity">{content}</a> : content;
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-sm font-mono mb-1.5 inline-block">{label}</span>
      {children}
      {error && <span className="block text-xs text-red-500 mt-1">{error}</span>}
    </label>
  );
}

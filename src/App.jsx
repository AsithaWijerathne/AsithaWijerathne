import React, { useState, useEffect, useRef, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import emailjs from "@emailjs/browser";
import { createClient } from "@supabase/supabase-js";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Layout,
  Server,
  Terminal,
  Cpu,
  MapPin,
  Phone,
  Smartphone,
  Monitor,
  MessageSquare,
  Send,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import "./App.css";

import studyMateImg from "./assets/studymate.jpg";
import budgetBuddyImg from "./assets/budgetbuddy.jpg";
import kineTownImg from "./assets/kinetown.jpg";
import subCounterImg from "./assets/subcounter.jpg";
import profileImg from "./assets/profile.jpg";

const supabaseUrl = "https://szbxoirdmwxqdznjmpgv.supabase.co";
const supabaseKey = "sb_publishable_lv859lgCHwg4yhbsN9ZGLA_MCjUsjBR";
const supabase = createClient(supabaseUrl, supabaseKey);

const NAV_ITEMS = ["Home", "About", "Projects", "Guestbook", "Contact"];

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  variant = "3d",
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant === "pop" ? "reveal-pop" : "reveal-3d";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base ${variantClass} ${
        isVisible ? "is-visible" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};

const Tilt3D = ({ children, className = "", intensity = 8 }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * intensity * 2;
    const rotateX = (0.5 - y) * intensity * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
    );
    setGlare({ x: x * 100, y: y * 100, opacity: 0.18 });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative preserve-3d ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(96, 165, 250, 0.45), transparent 60%)`,
        }}
      />
    </div>
  );
};

const TECH_STACK = [
  {
    icon: Code2,
    name: "Frontend",
    desc: "HTML, CSS, React, Tailwind, Vite",
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Smartphone,
    name: "Mobile App",
    desc: "Java, Android Studio, Room DB",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Monitor,
    name: "Desktop App",
    desc: ".NET 10, Avalonia UI, EF Core",
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  },
  {
    icon: Server,
    name: "Backend",
    desc: "Node.js, Express",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: Database,
    name: "Database",
    desc: "SQL, SQLite, Firebase",
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: Layout,
    name: "Design",
    desc: "Figma, UI/UX",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
];

const PROJECTS = [
  {
    title: "StudyMate",
    category: "Web Application",
    description:
      "A collaborative platform designed to help students share resources and study together. Features include real-time chat, file sharing, and group scheduling.",
    image: studyMateImg,
    imageAlt: "StudyMate Screenshot",
    tech: ["React", "Node.js", "Firebase DB", "Tailwind"],
    accentGlow: "bg-blue-600/20",
    links: [
      {
        label: "Source Code",
        href: "https://github.com/Dum1du/StudyMate",
        icon: "github",
      },
    ],
  },
  {
    title: "KineTown",
    category: "Group Project • Web Application",
    description:
      "A collaborative web platform dedicated to providing Sinhala subtitles for movies. The system automatically fetches subtitles from the web, translates them into Sinhala on the fly, or serves existing native Sinhala subtitles directly to the user for a seamless viewing experience.",
    image: kineTownImg,
    imageAlt: "KineTown Screenshot",
    tech: ["React", "Node.js", "API Integration", "Translation Processing"],
    accentGlow: "bg-indigo-500/20",
    links: [
      {
        label: "Source Code",
        href: "https://github.com/Dum1du/kinetown",
        icon: "github",
      },
      {
        label: "Live Demo",
        href: "https://kinetown.pages.dev/",
        icon: "external",
      },
    ],
  },
  {
    title: "BudgetBuddy",
    category: "Android Application",
    description:
      "An offline-first personal finance tracker built to manage daily incomes, expenses, and custom bank accounts. Features robust local data storage, dynamic monthly filtering, and full CRUD capabilities for seamless financial tracking.",
    image: budgetBuddyImg,
    imageAlt: "BudgetBuddy Screenshot",
    tech: ["Java", "Android SDK", "Room Database", "Material Design"],
    accentGlow: "bg-purple-600/20",
    links: [
      {
        label: "Source Code",
        href: "https://github.com/AsithaWijerathne/BudgetBuddy",
        icon: "github",
      },
      {
        label: "Download APK",
        href: "https://github.com/AsithaWijerathne/BudgetBuddy/releases/tag/v1.0.0",
        icon: "external",
      },
    ],
  },
  {
    title: "SubCounter",
    category: "Desktop Application",
    description:
      "An offline-first desktop Point of Sale (POS) and inventory management application built for retail shops and supermarkets. Features barcode scanning, multi-batch stock tracking, unit-aware billing, loyalty points, employee access control, and CSV sales reporting.",
    image: subCounterImg,
    imageAlt: "SubCounter POS Screenshot",
    tech: [".NET 10", "Avalonia UI", "EF Core", "SQLite"],
    accentGlow: "bg-teal-500/20",
    links: [
      {
        label: "Source Code",
        href: "https://github.com/AsithaWijerathne/SubCounter",
        icon: "github",
      },
    ],
  },
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [particlesReady, setParticlesReady] = useState(false);

  // Email Form States
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");

  // Guestbook States
  const [comments, setComments] = useState([]);
  const [commenterName, setCommenterName] = useState("");
  const [newComment, setNewComment] = useState("");
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [isPostingComment, setIsPostingComment] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const commentsPerPage = 5;
  const indexOfLastComment = currentPage * commentsPerPage;
  const indexOfFirstComment = indexOfLastComment - commentsPerPage;
  const currentComments = comments.slice(
    indexOfFirstComment,
    indexOfLastComment,
  );
  const totalPages = Math.ceil(comments.length / commentsPerPage);

  const particlesOptions = useMemo(
    () => ({
      background: { color: "#020617" },
      fullScreen: { enable: false },
      fpsLimit: 120,
      particles: {
        number: { value: 55, density: { enable: true } },
        color: { value: ["#3b82f6", "#a855f7", "#2dd4bf"] },
        shape: { type: "circle" },
        opacity: { value: 0.65 },
        size: { value: { min: 1, max: 2.5 } },
        links: {
          enable: true,
          distance: 150,
          color: "#334155",
          opacity: 0.4,
          width: 1,
        },
        move: { enable: true, speed: 0.85, outModes: "bounce" },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: "grab" } },
        modes: {
          grab: {
            distance: 150,
            links: { opacity: 0.75, color: "#3b82f6" },
          },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setParticlesReady(true);
    });

    fetchComments();
  }, []);

  const fetchComments = async () => {
    setIsLoadingComments(true);

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error fetching comments:", error);
    } else if (data) {
      setComments(data);
    }

    setIsLoadingComments(false);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setEmailError("");

    emailjs
      .sendForm(
        "service_c7thxps",
        "template_i8m864k",
        form.current,
        "OFspSliyhM5teeKqf",
      )
      .then(
        () => {
          setIsEmailSent(true);
          setIsSending(false);
          e.target.reset();
          setTimeout(() => setIsEmailSent(false), 4000);
        },
        (error) => {
          console.error(error.text);
          setIsSending(false);
          setEmailError("Could not send message right now. Please try again.");
        },
      );
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commenterName.trim() || !newComment.trim() || isPostingComment) return;

    setIsPostingComment(true);
    const newEntry = {
      name: commenterName.trim(),
      text: newComment.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    const { data, error } = await supabase
      .from("comments")
      .insert([newEntry])
      .select();

    if (error) {
      console.error("Error saving comment:", error);
      alert("Failed to post comment. Check console for details.");
    } else if (data) {
      setComments([data[0], ...comments]);
      setCommenterName("");
      setNewComment("");
      setCurrentPage(1);
    }
    setIsPostingComment(false);
  };

  return (
    <div className="relative min-h-screen text-slate-200 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* BACKGROUND */}
      {particlesReady && (
        <Particles
          id="tsparticles"
          className="fixed inset-0 -z-20 w-full h-full"
          options={particlesOptions}
        />
      )}

      {/* AMBIENT RADIAL GLOWS & FLOATING 3D ACCENTS */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-teal-500/10 blur-[140px]" />
        <div className="hidden lg:block absolute top-36 right-[12%] w-16 h-16 rounded-2xl border border-blue-400/20 bg-blue-500/5 backdrop-blur-sm animate-float-3d" />
        <div className="hidden lg:block absolute bottom-32 left-[6%] w-12 h-12 rounded-xl border border-teal-400/20 bg-teal-500/5 backdrop-blur-sm animate-float-3d" />
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/70 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
          <a
            href="#home"
            className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-teal-400 bg-clip-text text-transparent"
          >
            AMW<span className="animate-ping text-blue-400">_</span>
          </a>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative py-1 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/AsithaWijerathne"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600/90 hover:bg-blue-600 text-white transition-all shadow-md shadow-blue-500/20"
            >
              Hire Me
            </a>
          </div>

          <button
            className="md:hidden text-slate-300 p-2 rounded-lg hover:bg-slate-800/70 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        <div
          className={`md:hidden absolute left-0 right-0 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? "max-h-96 py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col items-center space-y-2 px-4 sm:px-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-300 hover:text-blue-400 font-medium w-full text-center py-2 rounded-lg hover:bg-slate-900/60 transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="flex items-center justify-center gap-3 w-full pt-3 mt-1 border-t border-slate-800/70">
              <a
                href="https://github.com/AsithaWijerathne"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-sm font-medium"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20 space-y-20 sm:space-y-28 md:space-y-32">
        {/* HERO */}
        <section
          id="home"
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center md:min-h-[68vh]"
        >
          {/* TEXT AREA */}
          <div className="space-y-5 sm:space-y-6 order-2 md:order-1 flex flex-col items-center text-center md:items-start md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wide border border-blue-500/25">
                <Sparkles size={13} />
                Software Engineering Undergraduate
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Code. Create. <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-teal-400 bg-clip-text text-transparent">
                Innovate.
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-lg leading-relaxed">
              I am{" "}
              <span className="text-slate-200 font-semibold">
                Asitha Wijerathne
              </span>
              , a Software Engineering Undergraduate. I build across web,
              mobile, and desktop—crafting responsive React apps, native Android
              solutions, and offline-first .NET software.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm sm:text-base font-semibold transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
              >
                View Work <ArrowUpRight size={18} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-slate-900/70 border border-slate-700/80 hover:border-slate-500 hover:bg-slate-800/80 text-slate-200 rounded-xl text-sm sm:text-base font-semibold transition-all"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3 pt-1">
              <a
                href="https://github.com/AsithaWijerathne"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/asitha-wijerathne-252b83253/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:wijerathneasitha@gmail.com"
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/40 transition-all"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* IMAGE AREA (3D TILT + FLOATING BADGE) */}
          <div className="relative flex justify-center md:justify-end order-1 md:order-2 perspective-1000">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/25 via-indigo-500/20 to-teal-400/20 blur-[90px] rounded-full" />
            <Tilt3D intensity={10} className="group">
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-blue-500/40 via-slate-700/40 to-teal-400/30 shadow-2xl">
                <div className="w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-slate-900 rounded-[20px] overflow-hidden">
                  <img
                    src={profileImg}
                    alt="Asitha Wijerathne"
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950/85 backdrop-blur-md border border-blue-500/30 shadow-xl absolute -bottom-4 -left-6 pop-z-md animate-float-slow">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                <span className="text-xs font-mono text-slate-200">
                  Web • Mobile • Desktop
                </span>
              </div>
            </Tilt3D>
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section>
          <ScrollReveal variant="pop">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                  Capabilities
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
                  <Terminal size={22} className="text-blue-500" /> Technical
                  Arsenal
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Tools &amp; technologies I build with across platforms
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {TECH_STACK.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <ScrollReveal key={tech.name} variant="pop" delay={idx * 75}>
                  <Tilt3D intensity={6} className="h-full">
                    <div className="h-full p-5 sm:p-6 bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl hover:border-blue-500/40 hover:bg-slate-900/80 transition-colors duration-300 group shadow-lg shadow-black/20">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform pop-z-sm ${tech.accent}`}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="font-bold text-slate-100 text-lg mb-1">
                        {tech.name}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {tech.desc}
                      </p>
                    </div>
                  </Tilt3D>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects">
          <ScrollReveal variant="pop">
            <div className="mb-10 sm:mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-1 mb-4">
                Featured Projects
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-teal-400 rounded-full" />
            </div>
          </ScrollReveal>

          <div className="space-y-16 sm:space-y-20 md:space-y-24">
            {PROJECTS.map((project, index) => {
              const isReversed = index % 2 === 1;

              return (
                <ScrollReveal key={project.title} variant="3d">
                  <div className="grid md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
                    {/* IMAGE COLUMN */}
                    <div
                      className={`md:col-span-6 lg:col-span-7 relative perspective-1000 ${
                        isReversed ? "order-1 md:order-2" : "order-1"
                      }`}
                    >
                      <div
                        className={`absolute inset-0 ${project.accentGlow} rounded-2xl transform ${
                          isReversed ? "-rotate-2" : "rotate-2"
                        } transition-all duration-300 blur-[4px]`}
                      />
                      <Tilt3D intensity={7} className="group">
                        <div className="relative bg-slate-900 border border-slate-800/90 rounded-2xl overflow-hidden aspect-video shadow-2xl">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                          />
                        </div>
                      </Tilt3D>
                    </div>

                    {/* DETAILS COLUMN */}
                    <div
                      className={`md:col-span-6 lg:col-span-5 flex flex-col ${
                        isReversed
                          ? "order-2 md:order-1 md:items-end md:text-right items-start text-left"
                          : "order-2 items-start text-left"
                      }`}
                    >
                      <span className="text-blue-400 font-mono text-xs uppercase tracking-wider mb-1.5 sm:mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
                        {project.title}
                      </h3>
                      <div className="bg-slate-900/75 p-4 sm:p-6 rounded-xl backdrop-blur-md border border-slate-800/90 mb-5 sm:mb-6 shadow-xl relative z-10">
                        <p className="text-slate-300 text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      <div
                        className={`flex flex-wrap gap-2 mb-5 sm:mb-6 ${
                          isReversed ? "md:justify-end" : ""
                        }`}
                      >
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono font-medium text-slate-300 bg-slate-800/70 border border-slate-700/60 px-2.5 py-1 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-5">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
                          >
                            {link.icon === "github" ? (
                              <Github size={18} />
                            ) : (
                              <ExternalLink size={18} />
                            )}
                            <span>{link.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ABOUT & EDUCATION GRID */}
        <section id="about" className="grid lg:grid-cols-3 gap-6 md:gap-8">
          <ScrollReveal variant="3d" className="lg:col-span-2">
            <div className="h-full bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                  Background
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mt-1 mb-5 sm:mb-6">
                  About Me
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                  <p>
                    I am a Software Engineering Undergraduate at the Open
                    University of Sri Lanka. My journey in tech is driven by a
                    curiosity to understand how things work under the hood.
                  </p>
                  <p>
                    I pride myself on my{" "}
                    <strong className="text-slate-200">adaptability</strong> and{" "}
                    <strong className="text-slate-200">rapid learning</strong>{" "}
                    capabilities. Whether it&apos;s learning a new framework,
                    building offline-first desktop tools, or debugging complex
                    issues, I enjoy the challenge.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 pt-6 border-t border-slate-800/80">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    4+
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Featured Projects
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    3
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Target Platforms
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-400">
                    BSE
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    OUSL Undergraduate
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="3d" delay={120}>
            <div className="h-full bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
                <Cpu size={20} className="text-blue-500" /> Education
              </h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:w-0.5 before:bg-slate-800">
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <h3 className="text-slate-100 font-bold">BSE (Reading)</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Open University of SL
                  </p>
                  <span className="inline-block text-xs font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded mt-2">
                    Present
                  </span>
                </div>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-600" />
                  <h3 className="text-slate-200 font-bold">G.C.E A/L</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    St. Thomas&apos; College
                  </p>
                  <span className="inline-block text-xs font-mono text-slate-400 bg-slate-800/70 px-2 py-0.5 rounded mt-2">
                    2021
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* GUESTBOOK SECTION */}
        <section id="guestbook" className="max-w-3xl mx-auto py-4 sm:py-8">
          <ScrollReveal variant="pop">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                Community
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-3 flex items-center justify-center gap-2.5">
                <MessageSquare className="text-blue-500" /> Guestbook
                {!isLoadingComments && (
                  <span className="text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700 px-2.5 py-0.5 rounded-full">
                    {comments.length}
                  </span>
                )}
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Leave a comment, feedback, or just say hi!
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="3d" delay={80}>
            <form
              onSubmit={handleAddComment}
              className="bg-slate-900/60 p-5 sm:p-6 rounded-2xl border border-slate-800/90 mb-8 backdrop-blur-md shadow-xl"
            >
              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={commenterName}
                  onChange={(e) => setCommenterName(e.target.value)}
                  required
                  className="bg-slate-950/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm sm:text-base text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <textarea
                  placeholder="Write your message..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  rows="3"
                  className="bg-slate-950/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm sm:text-base text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={isPostingComment}
                  className="w-full sm:w-auto sm:self-end bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-2.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
                >
                  {isPostingComment ? "Posting..." : "Post"} <Send size={16} />
                </button>
              </div>
            </form>
          </ScrollReveal>

          <div className="space-y-4">
            {isLoadingComments ? (
              <div className="text-center py-10 text-slate-400 bg-slate-900/30 rounded-2xl border border-dashed border-slate-700">
                <div className="animate-pulse flex flex-col items-center gap-3">
                  <MessageSquare className="text-blue-500/50" size={28} />
                  <span className="font-medium tracking-wide">
                    Loading comments...
                  </span>
                </div>
              </div>
            ) : comments.length === 0 ? (
              <div className="text-center py-10 text-slate-500 bg-slate-900/30 rounded-2xl border border-dashed border-slate-700">
                <p>No comments yet. Be the first to say hi!</p>
              </div>
            ) : (
              <>
                {currentComments.map((comment) => {
                  const initial = comment.name
                    ? comment.name.trim().charAt(0).toUpperCase()
                    : "?";

                  return (
                    <div
                      key={comment.id}
                      className="bg-slate-900/45 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-slate-800/70 transition-all hover:bg-slate-900/70 hover:border-slate-700/80"
                    >
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 shrink-0 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold flex items-center justify-center">
                            {initial}
                          </div>
                          <span className="font-semibold text-slate-100 truncate">
                            {comment.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-slate-400 bg-slate-950/80 border border-slate-800 px-2.5 py-1 rounded-md">
                          {comment.date}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed sm:pl-11 break-words">
                        {comment.text}
                      </p>
                    </div>
                  );
                })}

                {totalPages > 1 && (
                  <div className="flex justify-between items-center gap-2 pt-6 mt-4 border-t border-slate-800/60">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft size={16} /> Previous
                    </button>

                    <span className="text-slate-400 text-xs sm:text-sm font-mono">
                      Page {currentPage} / {totalPages}
                    </span>

                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-8 sm:py-12 max-w-2xl mx-auto">
          <ScrollReveal variant="3d">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1 mb-4">
                Let&apos;s Connect
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mb-8">
                I&apos;m currently looking for new opportunities. Whether you
                have a question or just want to say hi, send me a message!
              </p>

              <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8 sm:mb-10 text-xs sm:text-sm">
                <a
                  href="mailto:wijerathneasitha@gmail.com"
                  className="w-full sm:w-auto justify-center flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:border-blue-500/40 hover:text-white transition-colors break-all"
                >
                  <Mail size={16} className="text-blue-400 shrink-0" />
                  <span>wijerathneasitha@gmail.com</span>
                </a>
                <a
                  href="tel:+94703937054"
                  className="flex-1 sm:flex-initial justify-center flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:border-blue-500/40 hover:text-white transition-colors"
                >
                  <Phone size={16} className="text-blue-400 shrink-0" />
                  <span>070 3937054</span>
                </a>
                <div className="flex-1 sm:flex-initial justify-center flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300">
                  <MapPin size={16} className="text-blue-400 shrink-0" />
                  <span>Matale, LK</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="3d" delay={100}>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="bg-slate-900/75 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-8 shadow-2xl"
            >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your name"
                  required
                  className="w-full bg-slate-950/90 border border-slate-700/80 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  required
                  className="w-full bg-slate-950/90 border border-slate-700/80 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows="4"
                  className="w-full bg-slate-950/90 border border-slate-700/80 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              {emailError && (
                <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2.5">
                  {emailError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all flex justify-center items-center gap-2 shadow-lg shadow-blue-600/25"
              >
                {isEmailSent ? (
                  <>
                    <CheckCircle2 size={18} /> Message Sent!
                  </>
                ) : isSending ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
          </ScrollReveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/70 bg-slate-950/60 backdrop-blur-md py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} Asitha Wijerathne. Built with React &amp;
            Tailwind.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/AsithaWijerathne"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/asitha-wijerathne-252b83253/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#home"
              className="hover:text-blue-400 transition-colors font-medium"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

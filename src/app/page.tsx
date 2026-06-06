"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handlePageClick = (e: React.MouseEvent) => {
    const newRipple = {
      id: Date.now(),
      x: e.pageX,
      y: e.pageY,
    };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      const robotElement = document.getElementById("hero-robot-eye-container");
      if (robotElement) {
        const rect = robotElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const angle = Math.atan2(dy, dx);
        
        const distance = Math.min(Math.sqrt(dx * dx + dy * dy), 200);
        const maxDistance = 7; // max offset in px
        const offsetX = Math.cos(angle) * (distance / 200) * maxDistance;
        const offsetY = Math.sin(angle) * (distance / 200) * maxDistance;
        
        setEyeOffset({ x: offsetX, y: offsetY });
      }
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText("jayian.vasquez@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div onClick={handlePageClick} className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-teal-500 selection:text-neutral-950 relative overflow-x-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-800/50 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center font-bold text-neutral-950 text-sm">
              IT
            </div>
            <span className="font-semibold tracking-wider text-sm text-neutral-200">PORTFOLIO</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
            <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
            <a href="#achievements" className="hover:text-teal-400 transition-colors">Achievements</a>
          </nav>
          <div>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800 hover:border-neutral-600 text-xs font-semibold tracking-wide transition-all"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-32">
        {/* Hero Section */}
        <section id="about" className="flex flex-col md:flex-row items-center justify-between gap-12 pt-8">
          <div className="flex flex-col gap-6 md:max-w-xl">
            {/* Profile Picture */}
            <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-br from-teal-500 to-blue-500 shadow-xl shadow-teal-500/15 overflow-hidden group/avatar select-none transition-all duration-300 hover:scale-105 active:scale-95">
              <div className="w-full h-full rounded-full bg-neutral-950 overflow-hidden relative">
                <Image
                  src="/jay_ian.png"
                  alt="Jay Ian O. Vasquez"
                  width={112}
                  height={112}
                  className="w-full h-full object-cover transition-all duration-500 group-hover/avatar:scale-110"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-teal-400 border-2 border-neutral-950 animate-pulse" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-semibold w-fit transition-all duration-300 hover:scale-105">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Available for Internships & Developer Roles
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 via-neutral-100 to-neutral-400 leading-none">
              Hi, I&apos;m <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-400">Jay Ian O. Vasquez</span>.
            </h1>
            <p className="text-2xl sm:text-3xl font-semibold text-neutral-300">
              BSIT Student & DevOps Engineer
            </p>

            <p className="text-neutral-400 text-lg leading-relaxed">
              Studying Information Technology at <strong className="text-neutral-200">Agusan del Sur State University (ADSSU)</strong>. 
              I specialize in structuring clean database systems, designing layered business architectures, and automating secure production-ready deployment pipelines.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-neutral-950 font-bold hover:shadow-lg hover:shadow-teal-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border border-neutral-800 bg-neutral-900/35 hover:bg-neutral-900 hover:scale-[1.02] active:scale-[0.98] text-neutral-300 transition-all text-sm"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Interactive Background/Hero AI Robot */}
          <div className="relative w-full max-w-[280px] md:max-w-[320px] aspect-square flex items-center justify-center border border-neutral-800/60 rounded-3xl bg-neutral-900/10 backdrop-blur-xs p-6 select-none shadow-xl overflow-hidden shrink-0 group">
            {/* Background cyber grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
            <div className="absolute top-4 left-4 text-[10px] font-mono text-neutral-600 tracking-wider">AI_UNIT_TRACKER // ACTIVE</div>
            
            {/* Robot Container */}
            <div className="relative w-full h-full flex items-center justify-center animate-float">
              <svg className="w-48 h-48 text-neutral-400 group-hover:text-teal-400/80 transition-colors duration-500" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Antennas & Receiver */}
                <line x1="100" y1="50" x2="100" y2="25" stroke="currentColor" strokeWidth="3" strokeDasharray="2 2" />
                <circle cx="100" cy="22" r="5" className="fill-teal-500 animate-ping" />
                <circle cx="100" cy="22" r="4" className="fill-teal-400" />
                
                <path d="M75 35L90 48M125 35L110 48" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="75" cy="35" r="2" className="fill-neutral-500" />
                <circle cx="125" cy="35" r="2" className="fill-neutral-500" />

                {/* Head Shell (Glassmorphic Outer Face) */}
                <rect x="50" y="50" width="100" height="90" rx="30" stroke="currentColor" strokeWidth="3" className="fill-neutral-950/60" />
                
                {/* Ears */}
                <rect x="42" y="80" width="8" height="30" rx="4" stroke="currentColor" strokeWidth="2" className="fill-neutral-900" />
                <rect x="150" y="80" width="8" height="30" rx="4" stroke="currentColor" strokeWidth="2" className="fill-neutral-900" />
                <circle cx="46" cy="95" r="1.5" className="fill-teal-400" />
                <circle cx="154" cy="95" r="1.5" className="fill-teal-400" />

                {/* Cybernetic Face Plate Inner */}
                <rect x="62" y="65" width="76" height="50" rx="15" className="fill-neutral-900" stroke="currentColor" strokeWidth="1.5" />

                {/* Eye Tracks & Pupils (Follow Cursor) */}
                <g id="hero-robot-eye-container">
                  {/* Left Eye Socket */}
                  <circle cx="82" cy="88" r="12" className="fill-neutral-950" stroke="currentColor" strokeWidth="1.5" />
                  {/* Left Pupil (Translates) */}
                  <g style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`, transition: "transform 0.05s ease-out" }}>
                    <circle cx="82" cy="88" r="5" className="fill-teal-400 animate-glow-pulse" />
                    <circle cx="80" cy="86" r="1.5" className="fill-white" />
                  </g>

                  {/* Right Eye Socket */}
                  <circle cx="118" cy="88" r="12" className="fill-neutral-950" stroke="currentColor" strokeWidth="1.5" />
                  {/* Right Pupil (Translates) */}
                  <g style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`, transition: "transform 0.05s ease-out" }}>
                    <circle cx="118" cy="88" r="5" className="fill-teal-400 animate-glow-pulse" />
                    <circle cx="116" cy="86" r="1.5" className="fill-white" />
                  </g>
                </g>

                {/* Mouth Display */}
                <path d="M85 122C90 125 110 125 115 122" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="88" y1="123" x2="112" y2="123" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 1.5" />
                
                {/* Neck & Collars */}
                <rect x="85" y="140" width="30" height="15" rx="2" stroke="currentColor" strokeWidth="2" className="fill-neutral-900" />
                <path d="M60 170C60 155 140 155 140 170" stroke="currentColor" strokeWidth="2" />
                
                {/* Circuit board decals on body */}
                <line x1="100" y1="155" x2="100" y2="175" stroke="currentColor" strokeWidth="2" />
                <line x1="100" y1="165" x2="80" y2="165" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="80" cy="165" r="2.5" className="fill-teal-400" />
                <line x1="100" y1="170" x2="120" y2="170" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="120" cy="170" r="2.5" className="fill-teal-400" />
              </svg>
            </div>
            
            {/* Corner brackets for tech UI feel */}
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-neutral-800" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-neutral-800" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-teal-500/60" />
          </div>
        </section>

        {/* Education Highlight Card */}
        <section className="relative p-8 rounded-2xl border border-neutral-800/80 bg-neutral-900/20 backdrop-blur-sm overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-[60px] pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">Academic Background</span>
              <h2 className="text-2xl font-bold text-neutral-50">Bachelor of Science in Information Technology</h2>
              <p className="text-neutral-400 text-sm">
                Agusan del Sur State University (ADSSU) • Bunawan, Agusan del Sur, Philippines
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-neutral-950/80 border border-neutral-800 text-center md:text-right">
              <span className="block text-xs text-neutral-500">Graduation Target</span>
              <span className="text-sm font-semibold text-neutral-200">Class of 2027</span>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-50">Featured Projects</h2>
            <p className="text-neutral-400 text-sm">A selection of my desktop application design and web infrastructure works.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1: ADSSU Intramurals Scoring System */}
            <div className="group flex flex-col justify-between p-6 rounded-2xl border border-neutral-800 bg-neutral-900/10 hover:-translate-y-1.5 hover:border-teal-500/35 hover:bg-neutral-900/20 hover:shadow-2xl hover:shadow-teal-500/5 active:scale-[0.99] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-violet-500/10 text-violet-400 text-xs font-bold tracking-wide uppercase">
                    VB.NET WinForms
                  </span>
                  <span className="text-xs text-neutral-500">Academic Project</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-teal-400 transition-colors">
                  ADSSU Intramurals Scoring System
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Developed the official desktop scoring application for Agusan del Sur State University intramural games. Features multi-role dashboards, match bracketing logic, a secure Data Access Layer (DAL), and seeded SQL connections.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">WinForms</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">VB.NET</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">MS SQL</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">BLL/DAL</span>
                </div>
              </div>
              <div className="border-t border-neutral-800/80 mt-6 pt-4 flex items-center justify-between text-xs text-neutral-500">
                <span>Enterprise Architecture</span>
                <span className="font-semibold text-neutral-300">Final Release</span>
              </div>
            </div>

            {/* Project 2: Next.js Cloud Infrastructure */}
            <div className="group flex flex-col justify-between p-6 rounded-2xl border border-neutral-800 bg-neutral-900/10 hover:-translate-y-1.5 hover:border-teal-500/35 hover:bg-neutral-900/20 hover:shadow-2xl hover:shadow-teal-500/5 active:scale-[0.99] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-teal-500/10 text-teal-400 text-xs font-bold tracking-wide uppercase">
                    Next.js + CI/CD
                  </span>
                  <span className="text-xs text-neutral-500">DevOps Infrastructure</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-100 group-hover:text-teal-400 transition-colors">
                  Next.js Web Portfolio & DevOps Setup
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Built the portfolio architecture using React, Next.js (App Router), and Tailwind CSS. Configured an automated CI/CD pipeline, SSL/TLS proxy settings in Cloudflare (Full Strict), and custom domain record deployment on Vercel.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">Next.js 16</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">GitHub Actions</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">Vercel</span>
                  <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-xs text-neutral-300">Cloudflare</span>
                </div>
              </div>
              <div className="border-t border-neutral-800/80 mt-6 pt-4 flex items-center justify-between text-xs text-neutral-500">
                <span>Automated Dev Pipeline</span>
                <span className="font-semibold text-neutral-300">Live Status: Active</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-50">Technical Skills</h2>
            <p className="text-neutral-400 text-sm">Software developer capabilities and tools I use frequently.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl border border-neutral-800/50 bg-neutral-900/10 space-y-2 hover:-translate-y-1 hover:border-teal-500/25 hover:bg-neutral-900/20 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 select-none">
              <h4 className="font-bold text-neutral-200">Programming</h4>
              <p className="text-neutral-400 text-xs">TypeScript, JavaScript, SQL, VB.NET, C#</p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-800/50 bg-neutral-900/10 space-y-2 hover:-translate-y-1 hover:border-teal-500/25 hover:bg-neutral-900/20 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 select-none">
              <h4 className="font-bold text-neutral-200">DevOps & Platforms</h4>
              <p className="text-neutral-400 text-xs">GitHub Actions, Vercel, Netlify, Cloudflare DNS</p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-800/50 bg-neutral-900/10 space-y-2 hover:-translate-y-1 hover:border-teal-500/25 hover:bg-neutral-900/20 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 select-none">
              <h4 className="font-bold text-neutral-200">Web Engineering</h4>
              <p className="text-neutral-400 text-xs">React, Next.js, HTML5/CSS3, Tailwind CSS</p>
            </div>
            <div className="p-5 rounded-xl border border-neutral-800/50 bg-neutral-900/10 space-y-2 hover:-translate-y-1 hover:border-teal-500/25 hover:bg-neutral-900/20 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 select-none">
              <h4 className="font-bold text-neutral-200">Architecture Patterns</h4>
              <p className="text-neutral-400 text-xs">Three-Tier (BLL/DAL) architecture, REST APIs</p>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-50">Achievements</h2>
            <p className="text-neutral-400 text-sm">Key milestones showcasing my skills in software engineering.</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-5 rounded-xl border border-neutral-800 bg-neutral-900/5">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 font-bold shrink-0">
                01
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-100">ADSSU Intramurals Official Scoring System Release</h4>
                <p className="text-neutral-400 text-xs">
                  Shipped the final build of the WinForms desktop scoring app to university sports coordinators. Effectively managed tournaments with multi-tier architecture patterns (Data Access Layer separates DB calls, Business Logic Layer handles state computations).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border border-neutral-800 bg-neutral-900/5">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 font-bold shrink-0">
                02
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-100">Automated Web Project CI/CD & Security Setup</h4>
                <p className="text-neutral-400 text-xs">
                  Configured automated testing and Next.js builds on code push. Successfully implemented strict HTTPS redirection and edge WAF rules to protect the platform.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border border-neutral-800 bg-neutral-900/5">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 font-bold shrink-0">
                03
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-100">BSIT Academic Excellence</h4>
                <p className="text-neutral-400 text-xs">
                  Demonstrated advanced capabilities in database design, object-oriented software development, and systems integration inside the Agusan del Sur State University BSIT department.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative p-8 md:p-12 rounded-2xl border border-neutral-800 bg-neutral-900/10 text-center space-y-6">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent rounded-2xl pointer-events-none" />
          <h2 className="text-3xl font-bold text-neutral-50">Let&apos;s build something together</h2>
          <p className="text-neutral-400 text-sm max-w-md mx-auto">
            Looking for a detail-oriented intern, software developer, or systems administrator? I&apos;m always open to discussing new projects and roles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={copyToClipboard}
              className="px-6 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm hover:border-neutral-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              {copiedEmail ? "Email Copied!" : "Copy Email"}
            </button>
            <a
              href="mailto:jayian.vasquez@gmail.com"
              className="px-6 py-3 rounded-xl bg-teal-500 text-neutral-950 font-bold text-sm hover:bg-teal-400 transition-colors"
            >
              Email Me Directly
            </a>
          </div>
        </section>
      </main>

      {/* Floating AI Robot */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 group">
        {/* Speech Bubble */}
        <div className="max-w-xs bg-neutral-900/90 border border-neutral-800 text-xs text-neutral-300 p-3 rounded-2xl shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none transition-all duration-300 backdrop-blur-sm select-none">
          <p className="font-bold text-teal-400 mb-1">Portfolio Bot v1.0</p>
          <p>Hi, I&apos;m Jay Ian O. Vasquez! Feel free to copy my email and reach out to build something amazing!</p>
        </div>
        {/* Robot Body */}
        <div className="w-16 h-16 rounded-2xl bg-neutral-900/80 border border-neutral-800 backdrop-blur-sm shadow-lg flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 hover:border-teal-500/50 hover:shadow-teal-500/10 active:scale-95 animate-float">
          {/* SVG Robot representation */}
          <svg className="w-10 h-10 text-neutral-300 group-hover:text-teal-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {/* Antennas */}
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2m-4-2.5l1.5 1.5M16 3.5L14.5 5" />
            <circle cx={12} cy={3.5} r={0.75} className="fill-teal-400" />
            <circle cx={8} cy={3.5} r={0.75} className="fill-teal-400" />
            <circle cx={16} cy={3.5} r={0.75} className="fill-teal-400" />
            
            {/* Head */}
            <rect x={5} y={6} width={14} height={10} rx={2.5} strokeWidth={1.5} className="fill-neutral-950" />
            
            {/* Eyes */}
            <rect x={8} y={9} width={2.5} height={1.5} rx={0.5} className="fill-teal-400 animate-glow-pulse" />
            <rect x={13.5} y={9} width={2.5} height={1.5} rx={0.5} className="fill-teal-400 animate-glow-pulse" />
            
            {/* Mouth */}
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6" className="group-hover:stroke-teal-400" />
            
            {/* Body / Neck base */}
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 16.5h6v1.5a1 1 0 01-1 1h-4a1 1 0 01-1-1v-1.5z" />
          </svg>
          {/* Glowing power dot */}
          <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-teal-400 border border-neutral-900 animate-ping" />
          <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-teal-400 border border-neutral-900" />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-12 text-center text-xs text-neutral-600">
        <p>© {new Date().getFullYear()} IT Engineering Portfolio. All rights reserved.</p>
        <p className="mt-2 text-neutral-700">Built using Next.js 16, React 19, and Tailwind CSS v4.</p>
      </footer>

      {/* Click Ripples */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute w-12 h-12 bg-teal-500/10 border border-teal-400/35 rounded-full pointer-events-none z-50 animate-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </div>
  );
}


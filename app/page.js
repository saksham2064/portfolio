'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Wrench, ExternalLink  } from 'lucide-react';
import {
  FaLinkedin,
  FaGithub,
  FaBehance,
  FaInstagram,
} from "react-icons/fa";

export default function Page() {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const skills = [
    { name: 'Artificial Intelligence (AI)', percentage: 85 },
    { name: 'Web Development', percentage: 90 },
    { name: 'Web Designing', percentage: 70 },
    { name: 'Mobile App Development', percentage: 50 }
  ];

  // const projects = [
  //   { title: 'eBidhyalaya', category: 'Web development', link: '#' },
  //   { title: 'GuffGPT', category: 'Artificial Intelligence (AI)', link: 'https://guffgpt.com' }
  // ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen p-3 text-white sm:p-4 lg:p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="relative flex flex-col gap-4 sm:gap-6 lg:flex-row max-w-7xl mx-auto min-h-[calc(100vh-1.5rem)] lg:h-[calc(100vh-3rem)]">

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 blur-3xl opacity-20 bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500"></div>

        {/* LEFT SIDEBAR */}
        <aside className="w-full border shadow-2xl lg:w-80 xl:w-96 lg:shrink-0 lg:overflow-y-auto bg-gray-800/60 backdrop-blur-xl border-gray-700/40 rounded-3xl shadow-black/40">
          <div className="p-4 space-y-4 sm:p-5 sm:space-y-5">

            <div className="text-center">
             <div className="mx-auto overflow-hidden w-28 h-28 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-br from-orange-400 to-orange-600">
  // <img 
  //   // src="/logo2.png" 
  //   alt="logo, featuring the brand name and a clean, confident professional design" 
  //   className="object-cover w-full h-full"
  // />
</div>


               <h1 className="mt-6 text-2xl font-bold">Saksham Paudel</h1>
  <p className="mt-2 text-sm text-orange-400">
    FullStack Developer | Flutter Mobile App Developer
  </p>
  <div className="flex justify-center gap-4 mt-5">

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/saksham777/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="flex items-center justify-center w-11 h-11 text-[#0A66C2] transition-all duration-300 bg-gray-700/40 border border-gray-600/40 rounded-xl hover:bg-[#0A66C2] hover:text-white hover:-translate-y-1 hover:shadow-lg"
  >
    <FaLinkedin size={21} />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/saksham2064"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="flex items-center justify-center text-white transition-all duration-300 border w-11 h-11 bg-gray-700/40 border-gray-600/40 rounded-xl hover:bg-white hover:text-gray-900 hover:-translate-y-1 hover:shadow-lg"
  >
    <FaGithub size={21} />
  </a>

  {/* Behance */}
  <a
    href="https://www.behance.net/sakshampaudel7"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Behance"
    className="flex items-center justify-center w-11 h-11 text-[#1769FF] transition-all duration-300 bg-gray-700/40 border border-gray-600/40 rounded-xl hover:bg-[#1769FF] hover:text-white hover:-translate-y-1 hover:shadow-lg"
  >
    <FaBehance size={21} />
  </a>

  {/* Instagram */}
  <a
    // href="https://www.instagram.com/YOUR-USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="flex items-center justify-center w-11 h-11 text-[#E4405F] transition-all duration-300 bg-gray-700/40 border border-gray-600/40 rounded-xl hover:bg-[#E4405F] hover:text-white hover:-translate-y-1 hover:shadow-lg"
  >
    <FaInstagram size={21} />
  </a>

</div>

            </div>

             <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 transition-all bg-gray-700/30 rounded-xl hover:bg-gray-700/50">
                <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20">
                  <Mail className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="mb-1 text-xs tracking-wide text-gray-400 uppercase">Email</p>
                  <a href="mailto:[email protected]" className="text-sm break-all transition-colors hover:text-orange-400">
                    sakshampaudel58@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 transition-all bg-gray-700/30 rounded-xl hover:bg-gray-700/50">
                <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20">
                  <Phone className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="mb-1 text-xs tracking-wide text-gray-400 uppercase">Phone</p>
                  <a href="tel:+9779815210614" className="text-sm transition-colors hover:text-orange-400">
                    +977 9761489588
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 transition-all bg-gray-700/30 rounded-xl hover:bg-gray-700/50">
                <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="mb-1 text-xs tracking-wide text-gray-400 uppercase">Location</p>
                  <p className="text-sm">Kathmandu, Nepal</p>
                </div>
              </div>
            </div>

            <button className="w-full py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-orange-500 to-orange-600">
              Download CV
            </button>

          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="w-full min-w-0 flex-1 min-h-[60vh] lg:min-h-0 lg:overflow-y-auto border shadow-2xl bg-gray-800/60 backdrop-blur-xl border-gray-700/40 rounded-3xl shadow-black/40">
          <div className="p-5 sm:p-6 lg:p-8 xl:p-10">

            {/* NAVIGATION */}
            <nav className="flex flex-wrap gap-2 mb-8 sm:gap-3 lg:gap-4 sm:mb-10">
              {['about', 'resume', 'projects', 'tools', 'contact'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-5 lg:px-6 py-2 text-sm sm:text-base rounded-xl capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-orange-500'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>

 
{/* ABOUT */}
{activeTab === 'about' && (
  <div className="space-y-8">
    {/* About Me Text */}
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-orange-400 animate-fadeIn">
        About Me
      </h2>

      <p className="leading-relaxed text-gray-300 delay-100 animate-fadeIn">
        Hi! I'm <span className="font-semibold text-orange-400">Saksham Paudel</span>,
        a creative technologist based in Kathmandu, Nepal. I work across
        <span className="font-semibold text-orange-400"> mobile app development, web development, graphic design, and digital marketing</span>,
        combining creativity and technology to build meaningful digital experiences.
      </p>

      <p className="leading-relaxed text-gray-300 delay-200 animate-fadeIn">
        My experience includes working with <span className="font-semibold text-orange-400">Flutter, WordPress, graphic design, and digital marketing</span>.
        I'm also exploring modern web technologies and currently learning the
        <span className="font-semibold text-orange-400"> MERN stack</span> to strengthen my full-stack development skills.
      </p>

      <p className="leading-relaxed text-gray-300 delay-300 animate-fadeIn">
        Currently pursuing my <span className="font-semibold text-orange-400">BSc. CSIT</span>,
        I'm focused on improving my technical skills through practical projects,
        continuous learning, and experimentation. I enjoy turning ideas into
        useful products and creating digital experiences that make a difference.
      </p>
    </div>

    {/* What I Do Cards */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[
        {
          title: "App Development",
          desc: "Flutter and Dart, mobile application development, UI implementation, Firebase basics, and API integration.",
          // icon: "📱",
        },
        {
          title: "Web Development",
          desc: "WordPress websites, responsive layouts, HTML, CSS, and exploring modern full-stack technologies.",
          // icon: "💻",
        },
        {
          title: "Digital Marketing",
          desc: "SEO, social media marketing, content strategy, online promotion, and digital growth.",
          // icon: "📈",
        },
        {
          title: "Graphic Design",
          desc: "Brand identity, logo design, social media creatives, UI mockups, and visual communication.",
          // icon: "🎨",
        },
        {
          title: "Multimedia",
          desc: "Video editing, promotional content, short-form videos, reels, and engaging visual storytelling.",
          // icon: "🎬",
        },
        {
          title: "Tools & Collaboration",
          desc: "Figma, Adobe Illustrator, Photoshop, Canva, CapCut, Git, GitHub, and VS Code.",
          // icon: "🛠️",
        },
      ].map((card, idx) => (
        <div
          key={idx}
          className="p-5 transition transform bg-gray-800 shadow-lg rounded-xl hover:scale-105 hover:shadow-2xl animate-fadeIn"
          style={{ animationDelay: `${0.1 * idx}s` }}
        >
          <div className="mb-3 text-4xl">{card.icon}</div>
          <h3 className="mb-2 text-xl font-semibold text-orange-400">
            {card.title}
          </h3>
          <p className="text-sm text-gray-300">{card.desc}</p>
        </div>
      ))}
    </div>
  </div>
)}


{activeTab === 'resume' && (
  <div className="space-y-20">

    {/* ================= EDUCATION ================= */}
    <div>
      <h2 className="mb-10 text-3xl font-bold text-orange-400">
        Education
      </h2>

      <div className="relative ml-4 space-y-12 border-l-2 border-gray-700">
        {[
          {
            title: "Academia International College",
            subtitle: "Bachelor of Science in Computer Science and Information Technology (BSc. CSIT)",
            years: "November 2024 – November 2028",
            status: "Currently studying · 5th Semester",
          },
          {
            title: "Shree Bhanu Jana Secondary School",
            subtitle: "Grade 12 – Civil Engineering",
            years: "Completion year to be confirmed",
          },
          {
            title: "Shree Bhanu Jana Secondary School",
            subtitle: "Secondary Education Examination (SEE) – Civil Engineering",
            years: "2016 – 2024",
          },
          // {
          //   title: "IT Academy Taplejung",
          //   subtitle: "Graphic Design Training",
          //   years: "June 2024 – January 2025",
          // },
        ].map((item, idx) => (
          <div key={idx} className="relative pl-8">

            <span className="absolute -left-[11px] top-3 w-4 h-4 bg-orange-500 rounded-full border-4 border-gray-900"></span>

            <div className="p-6 transition bg-gray-800/60 rounded-xl backdrop-blur-md hover:bg-gray-800">
              <h3 className="text-lg font-semibold text-orange-400">
                {item.title}
              </h3>

              <p className="text-sm text-gray-400">
                {item.subtitle}
              </p>

              <span className="block mt-2 text-xs text-gray-500">
                {item.years}
              </span>

              {item.status && (
                <span className="inline-block mt-3 text-xs text-green-400">
                  {item.status}
                </span>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>

    {/* ================= EXPERIENCE ================= */}
    <div>
      <h2 className="mb-10 text-3xl font-bold text-orange-400">
        Experience
      </h2>

      <div className="relative ml-4 space-y-12 border-l-2 border-gray-700">
        {[
          {
            title: "Graphic Design Trainee",
            subtitle: "IT Academy Taplejung",
            years: "May 2024 – Present",
            description: [
              "Worked on graphic design and visual communication tasks.",
              "Practiced website development and WordPress customization.",
              "Explored mobile application development using Flutter.",
              "Created digital graphics and promotional content.",
            ],
          },
          {
            title: "Freelance Designer & Developer",
            subtitle: "Independent · Remote",
            years: "2023 – Present",
            description: [
              "Designed logos, branding materials, banners and thumbnails.",
              "Created WordPress websites, portfolios and landing pages.",
              "Edited promotional videos and social media content.",
              "Worked on basic SEO and digital marketing activities.",
            ],
          },
        ].map((item, idx) => (
          <div key={idx} className="relative pl-8">

            <span className="absolute -left-[11px] top-3 w-4 h-4 bg-orange-500 rounded-full border-4 border-gray-900"></span>

            <div className="p-6 transition bg-gray-800/60 rounded-xl backdrop-blur-md hover:bg-gray-800">
              <h3 className="text-lg font-semibold text-orange-400">
                {item.title}
              </h3>

              <p className="text-sm text-gray-400">
                {item.subtitle}
              </p>

              <span className="block mt-2 text-xs text-gray-500">
                {item.years}
              </span>

              <ul className="mt-5 space-y-3">
                {item.description.map((desc, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-gray-300"
                  >
                    <span className="text-orange-400">•</span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>
    </div>

    {/* ================= CERTIFICATIONS ================= */}
    <div>
      <h2 className="mb-10 text-3xl font-bold text-orange-400">
        Certifications
      </h2>

      <div className="relative ml-4 space-y-12 border-l-2 border-gray-700">
        {[
          {
            title: "Website Design and Development",
            issuer: "Academia International College",
            year: "March 2025",
            skills: "HTML, CSS and Web Development",
          },
          {
            title: "Flutter App Development",
            issuer: "CodeIT",
            year: "January 2025",
            credential: "CION-10567",
            skills: "Mobile Application Development and APIs",
          },
          {
            title: "Digital Marketing",
            issuer: "CodeIT",
            year: "June 10, 2025",
            credential: "CION-12946",
            skills: "SEO, Social Media Marketing, Content Creation and Analytics",
          },
          {
            title: "Graphic Design – IT Academy – HPF",
            issuer: "Learnio",
            year: "February 2025",
            credential: "219b9e4e4832",
            skills: "Typography, Adobe Illustrator and Graphic Design",
            link: "https://certificate.learnio.eu/verify/219b9e4e4832",
          },
        ].map((cert, idx) => (
          <div key={idx} className="relative pl-8">

            <span className="absolute -left-[11px] top-3 w-4 h-4 bg-orange-500 rounded-full border-4 border-gray-900"></span>

            <div className="p-6 transition bg-gray-800/60 rounded-xl backdrop-blur-md hover:bg-gray-800">
              <h3 className="text-lg font-semibold text-orange-400">
                {cert.title}
              </h3>

              <p className="text-sm text-gray-400">
                {cert.issuer}
              </p>

              <span className="block mt-2 text-xs text-gray-500">
                {cert.year}
              </span>

              <p className="mt-4 text-sm text-gray-300">
                {cert.skills}
              </p>

              {cert.credential && (
                <p className="mt-3 text-xs text-gray-500">
                  Credential ID: {cert.credential}
                </p>
              )}

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 mt-4 text-sm font-medium text-white transition bg-orange-500 rounded-lg hover:bg-orange-600"
                >
                  Verify Credential ↗
                </a>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>

    {/* ================= SKILLS ================= */}
    <div>
      <h2 className="mb-4 text-3xl font-bold text-orange-400">
        Skills & Tools
      </h2>

      <p className="mb-8 text-sm text-gray-400">
        Technologies and creative tools I have worked with or am currently learning.
      </p>

      <div className="pb-4 overflow-x-auto">
        <div className="flex gap-8 w-max">

          {[
            // ===== App Development =====
            {
              name: "Flutter",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
            },
            {
              name: "Dart",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
            },
            {
              name: "Firebase",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
            },

            // ===== Frontend =====
            {
              name: "React",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
            },
            {
              name: "Next.js",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
            },
            {
              name: "HTML5",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
            },
            {
              name: "CSS3",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
            },
            {
              name: "Tailwind CSS",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
            },

            // ===== Backend - Currently Learning =====
            {
              name: "Node.js",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
            },
            {
              name: "Express.js",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
            },
            {
              name: "MongoDB",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
            },

            // ===== CMS =====
            {
              name: "WordPress",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
            },

            // ===== Design =====
            {
              name: "Figma",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
            },
            {
              name: "Photoshop",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
            },
            {
              name: "Illustrator",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
            },
            {
              name: "Canva",
              icon: "https://cdn.simpleicons.org/canva",
            },

            // ===== Video Editing =====
            {
              name: "CapCut",
              icon: "https://cdn.simpleicons.org/capcut",
            },
            {
              name: "DaVinci Resolve",
              icon: "https://cdn.simpleicons.org/davinciresolve",
            },

            // ===== Marketing =====
            {
              name: "SEO",
              icon: "https://cdn.simpleicons.org/google",
            },
            {
              name: "Meta Ads",
              icon: "https://cdn.simpleicons.org/meta",
            },
            {
              name: "Google Ads",
              icon: "https://cdn.simpleicons.org/googleads",
            },

            // ===== Tools =====
            {
              name: "GitHub",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
            },
            {
              name: "Git",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
            },
            {
              name: "VS Code",
              icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
            },
          ].map((tool, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center min-w-[120px] p-6 transition bg-gray-800/60 rounded-2xl backdrop-blur-md hover:scale-110 hover:bg-gray-800"
            >
              <img
                src={tool.icon}
                alt={tool.name}
                className="object-contain w-12 h-12 mb-3"
              />

              <span className="text-sm text-gray-300">
                {tool.name}
              </span>
            </div>
          ))}

        </div>
      </div>
    </div>

  </div>
)}


{/* ================= PROJECTS ================= */}
{activeTab === 'projects' && (
  <div className="space-y-10">

    {/* HEADER */}
    <div>
      <h2 className="text-3xl font-bold text-orange-400 animate-fadeIn">
        My Projects
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-gray-400">
        A collection of projects and digital experiences I've worked on,
        combining development, creativity and technology.
      </p>
    </div>

    {/* PROJECT FILTERS */}
    <div className="flex flex-wrap gap-3">
      {['All', 'Web Development', 'AI & Technology', 'Personal'].map(
        (category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 text-sm rounded-lg transition-all ${
              selectedCategory === category
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {category}
          </button>
        )
      )}
    </div>

    {/* PROJECT DATA */}
    {(() => {
      const projects = [
        {
  title: 'Flutter eCommerce App',
  category: 'Mobile App Development',
  description:
    'A full-stack mobile eCommerce application built with Flutter and Firebase. Features include Firebase authentication, product management, shopping cart, checkout, order history, and user profiles.',
  technologies: [
    'Flutter',
    'Dart',
    'Firebase Auth',
    'Cloud Firestore',
    'Firebase Storage',
  ],
  link: "https://github.com/saksham2064/ecommerce-app",
  status: 'Repository Project',
  image: "/projects/ecommerce.png",
  icon: '🛒',
},
       {
  title: 'SaveMoney',
  category: 'Mobile App Development',
  description:
    'A Flutter-based personal finance application that helps users track income and expenses, set financial goals, and visualize spending patterns. Built with Firebase for secure authentication and real-time data storage, with support for Android, iOS, and Web.',
  technologies: [
    'Flutter',
    'Dart',
    'Firebase Authentication',
    'Cloud Firestore',
  ],
  link: "https://github.com/saksham2064/savemoney",
  status: 'Personal Project',
  image: "/projects/savemoney.png",
  icon: '💰',
},
      {
  title: 'College Finder',
  category: 'Web Development',
  description:
    'A web-based college discovery platform that helps students search, filter, and explore colleges by name, location, courses, streams, faculties, and rankings. Includes student authentication, a dashboard, and detailed college information such as available courses, fees, and contact details.',
  technologies: [
    'PHP',
    'HTML',
    'CSS',
    'JavaScript',
  ],
  link: "https://github.com/saksham2064/college-finder",
  status: 'Personal Project',
  image: "/projects/ecommerce.png",
  icon: '🎓',
},
      ];

      const filteredProjects =
        selectedCategory === 'All'
          ? projects
          : projects.filter(
              (project) => project.category === selectedCategory
            );

     

return (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
    {filteredProjects.map((project, idx) => (
      <div
        key={project.title}
        className="relative overflow-hidden transition-all duration-300 border group border-gray-700/60 bg-gray-800/60 rounded-2xl hover:border-orange-500/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5 animate-fadeIn"
        style={{ animationDelay: `${0.1 * idx}s` }}
      >
      
{/* PROJECT PREVIEW IMAGE */}
<div className="relative flex items-center justify-center w-full h-40 overflow-hidden sm:h-44 bg-gray-900/80">
  {project.image ? (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      className="object-contain w-full h-full p-2 transition-transform duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="flex items-center justify-center w-full h-full text-5xl text-gray-500">
      {project.icon}
    </div>
  )}

  {/* PROJECT STATUS */}
  <span className="absolute px-3 py-1 text-xs text-orange-400 border rounded-full top-3 right-3 bg-gray-900/90 border-orange-500/30 backdrop-blur-md">
    {project.status}
  </span>
</div>


        {/* PROJECT DETAILS */}
        <div className="p-6">

          {/* CATEGORY */}
          <p className="mb-2 text-xs font-medium tracking-wider text-orange-400 uppercase">
            {project.category}
          </p>

          {/* TITLE */}
          <h3 className="mb-3 text-xl font-semibold text-white transition group-hover:text-orange-400">
            {project.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="text-sm leading-relaxed text-gray-400">
            {project.description}
          </p>

          {/* TECHNOLOGIES */}
          <div className="flex flex-wrap gap-2 mt-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs text-gray-300 bg-gray-700/70 border border-gray-600/40 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* PROJECT LINK */}
          <div className="pt-5 mt-6 border-t border-gray-700/70">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 transition hover:text-orange-300"
              >
                Visit Project <span>↗</span>
              </a>
            ) : (
              <span className="text-sm text-gray-500">
                Project details coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>
);


    })()}

    {/* BOTTOM NOTE */}
    <div className="p-6 border border-gray-700/50 bg-gray-800/40 rounded-2xl">
      <p className="text-sm leading-relaxed text-gray-400">
        I'm continuously working on new ideas and improving my skills
        through practical projects. More work will be added here as
        I build and explore new technologies.
      </p>
    </div>

  </div>
)}





            {/* CONTACT */}
            {activeTab === 'contact' && (
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-orange-400">Contact</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full p-3 bg-gray-700 outline-none rounded-xl"
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full p-3 bg-gray-700 outline-none rounded-xl"
                  />

                  <textarea
                    rows={5}
                    placeholder="Your Message"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full p-3 bg-gray-700 outline-none rounded-xl"
                  />

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-orange-500 rounded-xl"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </div>
            )}


           {/* TOOLS */}
{activeTab === 'tools' && (
  <div className="space-y-8">
    <div>
      <h2 className="text-3xl font-bold text-orange-400">My Tools</h2>
      <p className="mt-2 text-gray-400">
        A collection of useful tools and web applications I've built
        to make everyday tasks easier.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

      {/* Tool Card */}
      <a
        href="https://tools.saksham-paudel.com.np"
        target="_blank"
        rel="noopener noreferrer"
        className="block p-6 transition-all duration-300 bg-gray-800 border border-gray-700 group rounded-2xl hover:border-orange-400"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-orange-500/10 rounded-xl">
            <Wrench className="w-6 h-6 text-orange-400" />
          </div>

          <ExternalLink className="w-5 h-5 text-gray-500 transition group-hover:text-orange-400" />
        </div>

        <h3 className="mb-2 text-xl font-semibold text-white">
          Saksham Tools
        </h3>

        <p className="text-sm leading-relaxed text-gray-400">
          Explore a collection of handy online tools designed
          to simplify tasks, improve productivity, and make
          everyday digital work easier.
        </p>

        <span className="inline-block mt-5 text-sm font-medium text-orange-400">
          Explore Tools →
        </span>
      </a>

    </div>
  </div>
)}

          </div>
        </main>

      </div>
    </div>
  );
}

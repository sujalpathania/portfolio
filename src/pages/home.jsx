import React, { useState, useEffect } from 'react';
import { Github, Linkedin, ExternalLink, Mail, Code2, Wrench, Database, Layers, Send, ArrowRight, Sparkles } from 'lucide-react';

export default function Portfolio() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState(null);


  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

 const techStack = {
  frontend: [
    { name: 'HTML5', icon: '🌐', color: 'from-cyan-500 to-purple-500' },
    { name: 'CSS3', icon: '🎨', color: 'from-cyan-500 to-purple-500' },
    { name: 'JavaScript', icon: '⚡', color: 'from-cyan-500 to-purple-500' },
    { name: 'React.js', icon: '⚛️', color: 'from-cyan-500 to-purple-500' },
    { name: 'Tailwind CSS', icon: '💨', color: 'from-cyan-500 to-purple-500' },
    { name: 'Bootstrap', icon: '🅱️', color: 'from-cyan-500 to-purple-500' },
    { name: 'Framer Motion', icon: '🎭', color: 'from-cyan-500 to-purple-500' }
  ],

  backend: [
    { name: 'Node.js', icon: '🟢', color: 'from-cyan-500 to-purple-500' },
    { name: 'Express.js', icon: '🚂', color: 'from-cyan-500 to-purple-500' },
    { name: 'REST APIs', icon: '🔌', color: 'from-cyan-500 to-purple-500' },
    { name: 'JWT Auth', icon: '🔐', color: 'from-cyan-500 to-purple-500' },
    { name: 'Middleware', icon: '⚙️', color: 'from-cyan-500 to-purple-500' }
  ],

  database: [
    { name: 'MongoDB', icon: '🍃', color: 'from-cyan-500 to-purple-500' },
    { name: 'Mongoose', icon: '🦡', color: 'from-cyan-500 to-purple-500' },
    { name: 'SQL', icon: '🗃️', color: 'from-cyan-500 to-purple-500' },
    { name: 'NoSQL', icon: '📊', color: 'from-cyan-500 to-purple-500' }
  ],

  tools: [
    { name: 'Git & GitHub', icon: '🐙', color: 'from-cyan-500 to-purple-500' },
    { name: 'VS Code', icon: '💻', color: 'from-cyan-500 to-purple-500' },
    { name: 'Postman', icon: '📮', color: 'from-cyan-500 to-purple-500' },
    { name: 'Render', icon: '🚀', color: 'from-cyan-500 to-purple-500' },
    { name: 'Vercel', icon: '▲', color: 'from-cyan-500 to-purple-500' },
    { name: 'Cloudinary', icon: '☁️', color: 'from-cyan-500 to-purple-500' }
  ]
};


  const devTools = [
    {
      title: 'VS Code',
      description: 'Main IDE for full-stack projects with custom extensions & shortcuts.',
      icon: '💻',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      title: 'Git / GitHub',
      description: 'Version control and collaborative development environment.',
      icon: '🐙',
      gradient: 'from-gray-700 to-gray-900'
    },
    {
      title: 'Docker / Postman',
      description: 'Testing, containerization, and API workflow debugging.',
      icon: '🐳',
      gradient: 'from-cyan-500 to-blue-600'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const showOngoing = (sectionId) => {
  setActiveSection(sectionId);
};


 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) {
    setFormStatus("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.success) {
      setFormStatus("Message saved successfully ✅");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setFormStatus("Failed to save ❌");
    }
  } catch (error) {
    setFormStatus("Server error ❌",error);
  }

  setTimeout(() => setFormStatus(""), 3000);
};


 const scrollToSection = (sectionId) => {
  setActiveSection(sectionId);   // 👈 this line is important
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white font-sans overflow-x-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

   

      {/* Mouse Follower Glow */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
      + <section id="home"  className="flex items-center justify-center py-12 mb-10">
          <div className="relative border border-cyan-500/20 rounded-3xl p-8 md:p-12 backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-black/90 w-full shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500">
            {/* Animated border gradient */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-20 blur-xl"></div>
            
            <div className="relative flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                    Hello! 👋
                  </h1>
                  <span className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 rounded-full text-sm border border-green-500/50 shadow-lg shadow-green-500/20">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                    <span className="w-2 h-2 bg-green-400 rounded-full absolute"></span>
                    Available for work
                  </span>
                </div>
                
                <p className="text-gray-300 text-xl leading-relaxed">
                  I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">Sujal Pathania</span>, a BTech Computer Science Engineering student and MERN stack developer passionate about building full-stack web applications. I love working with modern tech stacks, combining what I learn academically with real-world development experience to create reliable, user-friendly solutions.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a 
                    href="https://github.com/sujalpathania" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 rounded-xl transition-all duration-300 border border-gray-700 shadow-lg hover:shadow-cyan-500/20 hover:scale-105"
                  >
                    <Github size={20} className="group-hover:rotate-12 transition-transform" />
                    GitHub
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/sujal-pathania-921284316" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-105"
                  >
                    <Linkedin size={20} className="group-hover:rotate-12 transition-transform" />
                    LinkedIn
                  </a>
                  <a 
                    href="mailto:sujalpathania04@gmail.com" 
                    className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-xl transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105"
                  >
                    <Mail size={20} className="group-hover:rotate-12 transition-transform" />
                    Email Me
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

             
            </div>
          </div>
        </section>

        {/* Tech Stack & Links Section */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {/* Tech Stack */}
          <div className="lg:col-span-2 relative border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-black/90 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-50 blur-xl"></div>
            
            <div className="relative">
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <Sparkles className="text-cyan-400" />
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Tech Stack</span>
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-cyan-400 font-semibold mb-4 flex items-center gap-2 text-lg">
                    <Layers size={20} /> Frontend
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {techStack.frontend.map((tech, idx) => (
                      <span key={idx} className={`group px-5 py-3 bg-gradient-to-r ${tech.color} rounded-xl text-sm font-medium text-white shadow-lg hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer border border-white/20`}>
                        <span className="group-hover:scale-125 inline-block transition-transform">{tech.icon}</span> {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-purple-400 font-semibold mb-4 flex items-center gap-2 text-lg">
                    <Wrench size={20} /> Backend
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {techStack.backend.map((tech, idx) => (
                      <span key={idx} className={`group px-5 py-3 bg-gradient-to-r ${tech.color} rounded-xl text-sm font-medium text-white shadow-lg hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer border border-white/20`}>
                        <span className="group-hover:scale-125 inline-block transition-transform">{tech.icon}</span> {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-pink-400 font-semibold mb-4 flex items-center gap-2 text-lg">
                    <Database size={20} /> Database
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {techStack.database.map((tech, idx) => (
                      <span key={idx} className={`group px-5 py-3 bg-gradient-to-r ${tech.color} rounded-xl text-sm font-medium text-white shadow-lg hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer border border-white/20`}>
                        <span className="group-hover:scale-125 inline-block transition-transform">{tech.icon}</span> {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-yellow-400 font-semibold mb-4 flex items-center gap-2 text-lg">
                    <Wrench size={20} /> Tools & Platforms
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {techStack.tools.map((tech, idx) => (
                      <span key={idx} className={`group px-5 py-3 bg-gradient-to-r ${tech.color} rounded-xl text-sm font-medium text-white shadow-lg hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer border border-white/20`}>
                        <span className="group-hover:scale-125 inline-block transition-transform">{tech.icon}</span> {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="relative border border-purple-500/20 rounded-3xl p-8 backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-black/90 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-50 blur-xl"></div>
            
            <div className="relative">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <span className="text-3xl">🔗</span>
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Links</span>
              </h2>
              
              <div className="space-y-4">
              <button 
  onClick={() => showOngoing('about')}
  className="w-full group flex items-center justify-between p-5 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/20"
>
  <span className="font-medium text-lg flex items-center gap-2">
    About Me
    {activeSection === 'about' && (
      <span className="text-sm px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
        🚧 Ongoing
      </span>
    )}
  </span>

  <ExternalLink
    size={20}
    className="text-gray-400 group-hover:text-cyan-400 group-hover:rotate-45 transition-all"
  />
</button>

<button 
  onClick={() => showOngoing('projects')}
  className="w-full group flex items-center justify-between p-5 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl hover:border-purple-500/50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/20"
>
  <span className="font-medium text-lg flex items-center gap-2">
    Projects
    {activeSection === 'projects' && (
      <span className="text-sm px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
        🚧 Ongoing
      </span>
    )}
  </span>

  <ExternalLink
    size={20}
    className="text-gray-400 group-hover:text-purple-400 group-hover:rotate-45 transition-all"
  />
</button>


                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full group flex items-center justify-between p-5 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl hover:border-pink-500/50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-pink-500/20"
                >
                  <span className="font-medium text-lg">Contact</span>
                  <ExternalLink size={20} className="text-gray-400 group-hover:text-pink-400 group-hover:rotate-45 transition-all" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Daily Development Stack */}
        <section id="projects" className="relative border border-cyan-500/20 rounded-3xl p-8 md:p-12 backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-black/90 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 mb-20">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-50 blur-xl"></div>
          
          <div className="relative">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
              <h2 className="text-4xl font-bold flex items-center gap-3">
                <span className="text-3xl">🔧</span>
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Daily Development Stack</span>
              </h2>
              <span className="text-gray-500 text-sm mt-2 md:mt-0"># tools & workflow</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {devTools.map((tool, idx) => (
                <div key={idx} className={`group relative p-6 bg-gradient-to-br ${tool.gradient} rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer shadow-xl border border-white/20`}>
                  <div className="absolute inset-0 bg-black/50 rounded-2xl group-hover:bg-black/30 transition-all"></div>
                  <div className="relative">
                    <div className="text-4xl mb-4 group-hover:scale-125 transition-transform inline-block">{tool.icon}</div>
                    <h3 className="text-xl font-bold mb-3 text-white">{tool.title}</h3>
                    <p className="text-gray-200 text-sm leading-relaxed">{tool.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center space-y-3">
              <p className="text-gray-300 italic text-2xl font-light">"Write. Debug. Improve. Repeat."</p>
              <p className="text-gray-500 text-sm">— my everyday dev cycle</p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="relative border border-purple-500/20 rounded-3xl p-8 md:p-12 backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-black/90 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 mb-20">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-50 blur-xl"></div>
          
          <div className="relative">
            <h2 className="text-4xl font-bold mb-3 flex items-center gap-3">
              <Mail className="text-purple-400" />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Get In Touch</span>
            </h2>
            <p className="text-gray-300 mb-8 text-lg">Have a project in mind? Let's work together!</p>

            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
              <div className="group">
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-5 py-4 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all text-white placeholder-gray-500"
                  placeholder="enter name"
                />
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-purple-400 transition-colors">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-5 py-4 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500"
                  placeholder="abc@gmail.com"
                />
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-pink-400 transition-colors">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-full px-5 py-4 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all text-white resize-none placeholder-gray-500"
                  placeholder="Tell me about your project..."
                />
              </div>

              {formStatus && (
                <div className="text-cyan-400 text-sm bg-cyan-500/10 border border-cyan-500/20 rounded-lg px-4 py-3">
                  {formStatus}
                </div>
              )}

              <button
                type="submit"
                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-purple-500/50 hover:scale-105"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                Send Message
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-12 border-t border-gray-800">
          <p className="text-gray-400 mb-6 text-lg">
            Built with <span className="text-red-500 animate-pulse"></span> using React.js & Tailwind CSS
          </p>
          <p className="text-gray-500 mb-6">© 2024 Sujal Pathania. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a 
              href="mailto:sujalpathania04@gmail.com" 
              className="text-gray-400 hover:text-cyan-400 transition-all hover:scale-125 transform"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a 
              href="https://github.com/sujalpathania" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-all hover:scale-125 transform"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/sujal-pathania-921284316" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-400 transition-all hover:scale-125 transform"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
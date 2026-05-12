import React, { useState, useEffect } from 'react';
import { ChevronDown, ExternalLink, Mail, Phone, MapPin, Code, Brain, Smartphone, Video, Server, Database, Cpu, Globe, MessageSquare, Menu, X } from 'lucide-react';

const Github = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    console.log('Form submitted:', formData);
    alert('Message sent successfully! (This is a demo - check console for data)');
    setFormData({ name: '', email: '', message: '' });
  };

  const skills = [
    { category: 'Frontend', icon: <Code className="w-6 h-6" />, items: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', icon: <Server className="w-6 h-6" />, items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs'] },
    { category: 'Database', icon: <Database className="w-6 h-6" />, items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase'] },
    { category: 'AI/ML', icon: <Brain className="w-6 h-6" />, items: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'LangChain'] },
    { category: 'Mobile', icon: <Smartphone className="w-6 h-6" />, items: ['Flutter', 'React Native', 'iOS', 'Android', 'Cross-platform'] },
    { category: 'Tools', icon: <Cpu className="w-6 h-6" />, items: ['Git', 'Docker', 'AWS', 'Vercel', 'VS Code'] }
  ];

  const projects = [
    {
      name: 'Marine Service Website',
      description: 'Built responsive client-focused business website with modern landing page. Integrated WhatsApp communication functionality for better customer interaction. Developed API-based web features and improved responsive user experience. Successfully delivered project with strong client satisfaction and modern UI design.',
      tech: ['React.js', 'Tailwind CSS', 'WhatsApp API', 'Responsive Design', 'Modern UI'],
      github: 'https://github.com/Yuvraj1327',
      demo: 'https://marine-service-demo.vercel.app'
    },
    {
      name: 'AI Content Generator',
      description: 'Advanced AI-powered content creation platform using GPT-4 and custom fine-tuned models. Features real-time content generation, multi-language support, and intelligent content optimization.',
      tech: ['React.js', 'Node.js', 'OpenAI API', 'MongoDB', 'TensorFlow'],
      github: 'https://github.com/Yuvraj1327',
      demo: 'https://ai-content-demo.vercel.app'
    },
    {
      name: 'Smart Code Reviewer',
      description: 'Intelligent code review system powered by machine learning that analyzes code quality, suggests improvements, and detects potential bugs automatically.',
      tech: ['Python', 'FastAPI', 'PyTorch', 'React.js', 'PostgreSQL'],
      github: 'https://github.com/Yuvraj1327',
      demo: 'https://smart-code-reviewer.netlify.app'
    },
    {
      name: 'AI Voice Assistant',
      description: 'Multi-modal AI assistant with voice recognition, natural language processing, and task automation capabilities. Integrates with popular productivity tools.',
      tech: ['Python', 'Speech Recognition', 'NLP', 'Flask', 'React Native'],
      github: 'https://github.com/Yuvraj1327',
      demo: 'https://ai-voice-assistant-demo.herokuapp.com'
    }
  ];

  const navItems = ['home', 'about', 'skills', 'projects', 'contact'];

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              YG
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-cyan-400 transition-colors ${
                    activeSection === section ? 'text-cyan-400' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-cyan-400" />
              ) : (
                <Menu className="w-6 h-6 text-gray-300" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2">
              {navItems.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`w-full text-left px-4 py-2 rounded-lg capitalize transition-colors ${
                    activeSection === section
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Yuvraj Gupta
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 font-light">
              WEB & APP DEVELOPER | AI Master & Full Stack Innovator
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12">
              <div className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30 backdrop-blur-sm">
                <span className="text-sm font-medium">🤖 AI Specialist</span>
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-sm">
                <span className="text-sm font-medium">💻 Full Stack Dev</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => scrollToSection('about')}
            className="group flex items-center justify-center mx-auto space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full hover:from-cyan-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
          >
            <span className="text-lg font-semibold">Explore My Work</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 px-4 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-2xl border border-cyan-500/20 backdrop-blur-sm">
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">
                  Passionate web and app developer focused on building responsive modern applications and websites using React, Flutter, JavaScript, Python, and Tailwind CSS. Strong interest in frontend engineering, app development, UI/UX, GitHub workflows, and AI-powered tools.
                </p>
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">
                  Fast learner with modern development mindset and clean UI design approach. I specialize in creating seamless user experiences while leveraging the power of artificial intelligence to build smarter, more efficient applications that solve real-world problems.
                </p>
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                  As a content creator, I share my knowledge through YouTube tutorials and technical writing, helping others navigate the exciting intersection of web development and AI technology. Based in Bhopal, Madhya Pradesh, India.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20 text-center">
                <Code className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                <h3 className="text-xl font-semibold mb-2">Frontend</h3>
                <p className="text-gray-400 text-sm">React & Tailwind</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20 text-center">
                <Brain className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h3 className="text-xl font-semibold mb-2">AI/ML</h3>
                <p className="text-gray-400 text-sm">Intelligent solutions</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-xl border border-pink-500/20 text-center">
                <Smartphone className="w-12 h-12 mx-auto mb-4 text-pink-400" />
                <h3 className="text-xl font-semibold mb-2">Mobile</h3>
                <p className="text-gray-400 text-sm">Flutter Apps</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20 text-center">
                <Video className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                <h3 className="text-xl font-semibold mb-2">Content</h3>
                <p className="text-gray-400 text-sm">YouTube & Writing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 px-4 bg-gradient-to-br from-gray-900/50 to-black transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-cyan-500/20 backdrop-blur-sm hover:border-cyan-500/40 transition-all duration-300 group">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg mr-4 group-hover:from-cyan-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-400">{skill.category}</h3>
                </div>
                <div className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mr-3"></div>
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 px-4 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-xl border border-cyan-500/20 overflow-hidden hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full text-xs font-medium border border-purple-500/30">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 sm:space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-600 rounded-lg hover:from-gray-600 hover:to-gray-500 transition-all duration-300"
                    >
                      <Github />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-4 bg-gradient-to-br from-gray-900/50 to-black transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-cyan-500/20">
                <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Let's Connect</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  I'm always excited to collaborate on innovative projects, especially those involving AI and cutting-edge web technologies. Let's build something amazing together!
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email</p>
                      <p className="text-white text-sm sm:text-base break-all">realyuvraj1327@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg">
                      <Phone className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Phone</p>
                      <p className="text-white text-sm sm:text-base">+91 7587919536</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-lg">
                      <MapPin className="w-5 h-5 text-pink-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Location</p>
                      <p className="text-white text-sm sm:text-base">Bhopal, Madhya Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-cyan-500/20 p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none text-white placeholder-gray-400"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none text-white placeholder-gray-400"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none text-white placeholder-gray-400 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Yuvraj Gupta
            </h3>
            <p className="text-gray-400">Building the future with AI and code</p>
          </div>
          <div className="flex justify-center gap-3 sm:gap-6 mb-8 flex-wrap">
            <a href="https://github.com/Yuvraj1327" target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg hover:from-cyan-500/30 hover:to-purple-500/30 transition-all duration-300">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/yuvraj-gupta-89a883337/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300">
              <Globe className="w-6 h-6" />
            </a>
            <a href="#" className="p-3 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-lg hover:from-pink-500/30 hover:to-cyan-500/30 transition-all duration-300">
              <Video className="w-6 h-6" />
            </a>
          </div>
          <div className="text-gray-500 text-sm">
            <p>&copy; 2025 Yuvraj Gupta. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
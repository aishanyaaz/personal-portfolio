 import React, { useState, useEffect, useRef } from 'react';
import { Code, Github, Linkedin, Mail, ExternalLink, Award, Briefcase, Terminal, Sparkles, ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
  const [typedText, setTypedText] = useState('');
  const [currentRole, setCurrentRole] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const canvasRef = useRef(null);
  
  const roles = [
    'Aisha',
    'ML & Data Science Enthusiast',
    'Front-End Developer',
    'Problem Solver',
    'Tech Explorer'
  ];

  // Mouse tracking for custom cursor effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typing animation
  useEffect(() => {
    const currentText = roles[currentRole];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentText.length) {
          setTypedText(currentText.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRole((currentRole + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentRole]);

  // Grid matrix background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const columns = Math.floor(canvas.width / 20);
    const drops = Array(columns).fill(1);

    function drawMatrix() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#ff006620';
      ctx.font = '15px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const text = String.fromCharCode(Math.random() * 128);
        ctx.fillText(text, i * 20, drops[i] * 20);
        
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(drawMatrix, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const projects = [
    {
      title: 'AI-Powered Analytics',
      description: 'Real-time data visualization with ML predictions and interactive dashboards',
      tags: ['Python', 'TensorFlow', 'React', 'D3.js'],
      icon: '🤖'
    },
    {
      title: 'Smart Recommender',
      description: 'Personalized content engine using collaborative filtering algorithms',
      tags: ['ML', 'Python', 'Flask', 'PostgreSQL'],
      icon: '🎯'
    },
    {
      title: 'Data Explorer',
      description: 'Dynamic visualization tool for complex datasets and insights',
      tags: ['React', 'TypeScript', 'Plotly', 'MongoDB'],
      icon: '📊'
    },
    {
      title: 'Neural Style Transfer',
      description: 'Transform images using deep learning and artistic AI',
      tags: ['PyTorch', 'CV', 'FastAPI', 'Docker'],
      icon: '🎨'
    },
    {
      title: 'AutoML Pipeline',
      description: 'End-to-end machine learning with automated model selection',
      tags: ['Scikit-learn', 'Pandas', 'Airflow', 'AWS'],
      icon: '⚡'
    }
  ];

  const skills = [
    { name: 'Python', level: 95 },
    { name: 'JavaScript/TypeScript', level: 90 },
    { name: 'React & Next.js', level: 88 },
    { name: 'Machine Learning', level: 85 },
    { name: 'Data Science', level: 87 },
    { name: 'TensorFlow/PyTorch', level: 82 },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Matrix Background */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-40" />
      
      {/* Custom Cursor */}
      <div 
        className="fixed w-6 h-6 border-2 border-pink-500 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: cursorVariant === 'hover' ? 'scale(2)' : 'scale(1)'
        }}
      />
      <div 
        className="fixed w-2 h-2 bg-pink-500 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          left: mousePosition.x - 4,
          top: mousePosition.y - 4,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-black/50 backdrop-blur-xl border-b border-pink-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-mono font-bold flex items-center gap-2">
            <Terminal className="text-pink-500" size={24} />
            <span className="text-pink-500">{'<'}</span>
            Aisha
            <span className="text-pink-500">{'/>'}</span>
          </div>
          <div className="hidden md:flex gap-8 font-mono text-sm">
            {['about', 'skills', 'projects', 'experience'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="relative group"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <span className="text-gray-400 group-hover:text-white transition-colors">
                  {item}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center z-10">
          <div className="space-y-8">
            <div className="inline-block">
              <div className="text-sm font-mono text-pink-500 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
                AVAILABLE FOR OPPORTUNITIES
              </div>
              <div className="text-lg font-mono text-gray-400 mb-2">Hey, I am</div>
              <h1 className="text-7xl lg:text-8xl font-bold mb-4 font-mono">
                <span className="text-white">{typedText}</span>
                <span className="text-pink-500 animate-pulse">_</span>
              </h1>
            </div>
            
            <p className="text-xl text-gray-400 leading-relaxed max-w-xl font-light">
              Crafting intelligent systems and pixel-perfect interfaces. 
              I transform complex data into actionable insights and elegant code into impactful experiences.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#contact" 
                className="group relative px-8 py-4 bg-pink-500 text-black font-mono font-bold overflow-hidden"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <span className="relative z-10 flex items-center gap-2">
                  LET'S TALK
                  <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                </span>
                <div className="absolute inset-0 bg-white transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </a>
              <a 
                href="#projects" 
                className="group px-8 py-4 border-2 border-pink-500 font-mono font-bold hover:bg-pink-500/10 transition-all duration-300 flex items-center gap-2"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                VIEW PROJECTS
                <Code size={20} />
              </a>
            </div>

            <div className="flex gap-4 pt-8">
              {[
                { icon: Github, href: 'https://github.com' },
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Mail, href: 'mailto:aisha@email.com' }
              ].map(({ icon: Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  className="group relative w-12 h-12 border border-gray-700 flex items-center justify-center overflow-hidden"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Icon className="relative z-10 group-hover:text-black transition-colors" size={20} />
                  <div className="absolute inset-0 bg-pink-500 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Glitch Photo Effect */}
          <div className="relative">
            <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
              {/* Main Image Container */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center text-8xl transform hover:scale-105 transition-transform duration-500">
                  👩‍💻
                </div>
                {/* Glitch layers */}
                <div className="absolute inset-0 bg-pink-500 mix-blend-screen opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              {/* Corner Accents */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-pink-500"></div>
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-pink-500"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-pink-500"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-pink-500"></div>
              
              {/* Floating elements */}
              <div className="absolute -z-10 top-1/4 -right-12 w-24 h-24 border border-pink-500/30 animate-spin-slow"></div>
              <div className="absolute -z-10 bottom-1/4 -left-12 w-32 h-32 border border-pink-500/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto z-10 relative">
          <div className="mb-16">
            <div className="font-mono text-pink-500 mb-2 flex items-center gap-2">
              <span className="text-2xl">{'<'}</span>
              <span>03. FEATURED WORK</span>
              <span className="text-2xl">{'/>'}</span>
            </div>
            <h2 className="text-6xl font-bold">Selected Projects</h2>
          </div>
          
          <div className="space-y-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group relative border border-gray-800 hover:border-pink-500/50 transition-all duration-500 overflow-hidden"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/5 to-pink-500/0 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                
                <div className="relative p-8 flex flex-col lg:flex-row items-start lg:items-center gap-6">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-2xl font-bold font-mono group-hover:text-pink-500 transition-colors">
                        {project.title}
                      </h3>
                      <span className="font-mono text-sm text-gray-600">0{idx + 1}</span>
                    </div>
                    
                    <p className="text-gray-400 mb-4 max-w-2xl">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 border border-gray-800 font-mono text-xs hover:border-pink-500 hover:text-pink-500 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="p-3 border border-gray-800 hover:border-pink-500 hover:bg-pink-500/10 transition-all">
                      <Github size={20} />
                    </button>
                    <button className="p-3 border border-gray-800 hover:border-pink-500 hover:bg-pink-500/10 transition-all">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 font-mono text-gray-600">
            <p className="flex items-center justify-center gap-2">
              <Sparkles size={16} />
              MORE COMING SOON
              <Sparkles size={16} />
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-6 bg-gradient-to-b from-black via-pink-500/5 to-black">
        <div className="max-w-7xl mx-auto z-10 relative">
          <div className="mb-16">
            <div className="font-mono text-pink-500 mb-2 flex items-center gap-2">
              <span className="text-2xl">{'<'}</span>
              <span>02. EXPERTISE</span>
              <span className="text-2xl">{'/>'}</span>
            </div>
            <h2 className="text-6xl font-bold mb-8">Technical Skills</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {skills.map((skill, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between mb-3 font-mono">
                    <span className="text-lg">{skill.name}</span>
                    <span className="text-pink-500">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-gray-900 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-pink-500 to-pink-300 transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${skill.level}%`,
                        transform: 'translateX(-100%)',
                        animation: `slideIn 1s ease-out ${idx * 0.1}s forwards`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="border border-gray-800 p-8 hover:border-pink-500/50 transition-all duration-300 group">
                <h3 className="font-mono text-pink-500 mb-4 flex items-center gap-2">
                  <Code size={20} />
                  LANGUAGES
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'].map(lang => (
                    <span key={lang} className="px-4 py-2 bg-gray-900 font-mono text-sm group-hover:bg-pink-500/10 group-hover:text-pink-500 transition-colors">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-gray-800 p-8 hover:border-pink-500/50 transition-all duration-300 group">
                <h3 className="font-mono text-pink-500 mb-4 flex items-center gap-2">
                  <Terminal size={20} />
                  TOOLS & FRAMEWORKS
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Next.js', 'TensorFlow', 'PyTorch', 'Docker', 'AWS'].map(tool => (
                    <span key={tool} className="px-4 py-2 bg-gray-900 font-mono text-sm group-hover:bg-pink-500/10 group-hover:text-pink-500 transition-colors">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto z-10 relative">
          <div className="mb-16">
            <div className="font-mono text-pink-500 mb-2 flex items-center gap-2">
              <span className="text-2xl">{'<'}</span>
              <span>04. BACKGROUND</span>
              <span className="text-2xl">{'/>'}</span>
            </div>
            <h2 className="text-6xl font-bold">Experience</h2>
          </div>
          
          <div className="space-y-12 border-l-2 border-gray-800 pl-8">
            <div className="relative group">
              <div className="absolute -left-[41px] top-0 w-4 h-4 bg-pink-500 rotate-45 group-hover:scale-150 transition-transform"></div>
              <div className="font-mono text-sm text-pink-500 mb-2">2023 - PRESENT</div>
              <h3 className="text-2xl font-bold mb-2">Software Engineer</h3>
              <p className="text-gray-500 mb-4">Company Name</p>
              <p className="text-gray-400">Building scalable ML solutions and modern web applications</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[41px] top-0 w-4 h-4 bg-pink-500 rotate-45 group-hover:scale-150 transition-transform"></div>
              <div className="font-mono text-sm text-pink-500 mb-2">2023</div>
              <h3 className="text-2xl font-bold mb-2">Machine Learning Certification</h3>
              <p className="text-gray-500 mb-4">Platform Name</p>
              <p className="text-gray-400">Advanced ML algorithms and deployment strategies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto z-10 relative text-center">
          <div className="font-mono text-pink-500 mb-8">{'<GET IN TOUCH />'}</div>
          <h2 className="text-6xl lg:text-7xl font-bold mb-8">
            Let's Create
            <br />
            Something
            <br />
            <span className="text-pink-500">Amazing</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Open to new opportunities, collaborations, and conversations about tech, ML, and building the future.
          </p>
          
          <a 
            href="mailto:aisha@email.com"
            className="inline-flex items-center gap-3 px-12 py-6 border-2 border-pink-500 font-mono font-bold text-lg hover:bg-pink-500 hover:text-black transition-all duration-300 group"
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            SAY HELLO
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-gray-600 text-sm">
            © 2024 Aisha. Designed & Built with ❤️
          </p>
          <div className="flex gap-6">
            {['GitHub', 'LinkedIn', 'Email'].map(social => (
              <a 
                key={social}
                href="#" 
                className="font-mono text-sm text-gray-600 hover:text-pink-500 transition-colors"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideIn {
          to {
            transform: translateX(0);
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
import React, { useState, useEffect } from 'react';
import { Play, Info, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Award, Code, Briefcase, X, ExternalLink, Star } from 'lucide-react';

const NetflixPortfolio = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'experience', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveNav(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredProject = {
    title: "AI-Powered Analytics Platform",
    description: "A comprehensive machine learning platform that transforms raw data into actionable insights. Built with scalable architecture, real-time processing capabilities, and advanced visualization tools for enterprise-level data analysis.",
    longDescription: "This platform revolutionizes how businesses interact with their data by providing real-time analytics, predictive modeling, and interactive dashboards. Features include automated data pipelines, custom ML model deployment, and collaborative workspace for data teams.",
    tags: ['Python', 'TensorFlow', 'React', 'AWS', 'Docker', 'PostgreSQL'],
    image: "🤖",
    category: "Machine Learning",
    github: "#",
    demo: "#"
  };

  const projectCategories = {
    "Machine Learning Projects": [
      {
        title: "Smart Recommendation Engine",
        description: "Personalized content recommendation using collaborative filtering and deep learning",
        tags: ['Python', 'Scikit-learn', 'Flask', 'Redis'],
        image: "🎯",
        github: "#",
        demo: "#"
      },
      {
        title: "Neural Style Transfer App",
        description: "Transform images with artistic AI-powered style transfer using CNN",
        tags: ['PyTorch', 'Computer Vision', 'FastAPI'],
        image: "🎨",
        github: "#",
        demo: "#"
      },
      {
        title: "Predictive Analytics Dashboard",
        description: "Time-series forecasting for business intelligence and decision making",
        tags: ['Python', 'LSTM', 'Pandas', 'Plotly'],
        image: "📈",
        github: "#",
        demo: "#"
      },
      {
        title: "NLP Sentiment Analyzer",
        description: "Real-time sentiment analysis on social media data streams",
        tags: ['BERT', 'Transformers', 'Python', 'Kafka'],
        image: "💬",
        github: "#",
        demo: "#"
      },
      {
        title: "Image Classification API",
        description: "Production-ready image classification service with 99% accuracy",
        tags: ['ResNet', 'FastAPI', 'Docker', 'AWS'],
        image: "🖼️",
        github: "#",
        demo: "#"
      }
    ],
    "Web Development": [
      {
        title: "Interactive Data Dashboard",
        description: "Real-time data visualization with custom charts and analytics",
        tags: ['React', 'D3.js', 'TypeScript', 'WebSocket'],
        image: "📊",
        github: "#",
        demo: "#"
      },
      {
        title: "E-commerce Platform",
        description: "Full-stack shopping experience with payment integration",
        tags: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind'],
        image: "🛒",
        github: "#",
        demo: "#"
      },
      {
        title: "Real-time Chat Application",
        description: "Instant messaging platform with video call support",
        tags: ['React', 'Socket.io', 'Node.js', 'WebRTC'],
        image: "💬",
        github: "#",
        demo: "#"
      },
      {
        title: "Portfolio Generator",
        description: "AI-powered portfolio builder with smart templates",
        tags: ['React', 'OpenAI API', 'Tailwind', 'Firebase'],
        image: "✨",
        github: "#",
        demo: "#"
      }
    ],
    "Data Science": [
      {
        title: "Customer Churn Prediction",
        description: "Predict and prevent customer churn with ensemble ML models",
        tags: ['Python', 'XGBoost', 'Pandas', 'Streamlit'],
        image: "📉",
        github: "#",
        demo: "#"
      },
      {
        title: "Financial Market Analyzer",
        description: "Stock market prediction using deep learning and technical indicators",
        tags: ['Python', 'LSTM', 'TensorFlow', 'Alpha Vantage'],
        image: "💹",
        github: "#",
        demo: "#"
      },
      {
        title: "Health Data Insights",
        description: "Medical data analysis for pattern recognition and diagnostics",
        tags: ['R', 'Python', 'Tableau', 'SQL'],
        image: "🏥",
        github: "#",
        demo: "#"
      },
      {
        title: "Climate Data Visualization",
        description: "Interactive visualization of global climate change data",
        tags: ['Python', 'Plotly', 'GeoPandas', 'APIs'],
        image: "🌍",
        github: "#",
        demo: "#"
      }
    ]
  };

  const aboutMe = {
    intro: "Hi! I'm Aisha, a passionate software engineer specializing in Machine Learning and Front-End Development.",
    background: "I blend the art of creating beautiful user interfaces with the science of building intelligent systems. With a strong foundation in both ML algorithms and modern web technologies, I create solutions that are not just functional, but transformative.",
    passion: "I'm driven by curiosity and the desire to solve real-world problems. Whether it's training neural networks or crafting pixel-perfect interfaces, I approach every project with enthusiasm and attention to detail.",
    currentFocus: "Currently exploring the intersection of AI and web technologies, building applications that make machine learning accessible and interactive for everyone."
  };

  const skills = {
    "Programming Languages": [
      { name: "Python", icon: "🐍", level: 95 },
      { name: "JavaScript", icon: "💛", level: 90 },
      { name: "TypeScript", icon: "💙", level: 88 },
      { name: "SQL", icon: "🗃️", level: 85 }
    ],
    "ML & Data Science": [
      { name: "TensorFlow", icon: "🧠", level: 90 },
      { name: "PyTorch", icon: "🔥", level: 88 },
      { name: "Scikit-learn", icon: "📊", level: 92 },
      { name: "Pandas & NumPy", icon: "🐼", level: 95 }
    ],
    "Frontend Development": [
      { name: "React", icon: "⚛️", level: 93 },
      { name: "Next.js", icon: "▲", level: 87 },
      { name: "Tailwind CSS", icon: "🎨", level: 90 },
      { name: "Three.js", icon: "🎮", level: 75 }
    ],
    "Tools & Cloud": [
      { name: "Docker", icon: "🐳", level: 85 },
      { name: "AWS", icon: "☁️", level: 80 },
      { name: "Git", icon: "📦", level: 95 },
      { name: "MongoDB", icon: "🍃", level: 88 }
    ]
  };

  const experience = [
    {
      title: "Senior ML Engineer",
      company: "Tech Innovations Inc.",
      period: "Jan 2023 - Present",
      location: "San Francisco, CA",
      description: "Leading machine learning initiatives and building scalable AI solutions for enterprise clients. Architecting end-to-end ML pipelines and mentoring junior engineers.",
      achievements: [
        "Developed production ML models serving 1M+ users",
        "Reduced model inference time by 60% through optimization",
        "Led team of 5 engineers on AI-powered analytics platform"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Startup Ventures",
      period: "Jun 2021 - Dec 2022",
      location: "Remote",
      description: "Built and deployed multiple web applications using modern tech stack. Collaborated with cross-functional teams to deliver high-quality products.",
      achievements: [
        "Shipped 3 major features increasing user engagement by 40%",
        "Implemented CI/CD pipeline reducing deployment time by 70%",
        "Mentored 2 junior developers through code reviews"
      ]
    },
    {
      title: "Data Science Intern",
      company: "Data Analytics Corp",
      period: "Jan 2021 - May 2021",
      location: "New York, NY",
      description: "Analyzed large datasets to extract meaningful insights and built predictive models for business forecasting.",
      achievements: [
        "Created dashboards used by 50+ stakeholders",
        "Improved forecast accuracy by 25% using ensemble methods"
      ]
    }
  ];

  const certifications = [
    {
      name: "AWS Machine Learning Specialty",
      issuer: "Amazon Web Services",
      year: "2024",
      id: "AWS-ML-2024",
      description: "Advanced certification covering ML implementation and deployment on AWS"
    },
    {
      name: "TensorFlow Developer Certificate",
      issuer: "Google",
      year: "2023",
      id: "TF-DEV-2023",
      description: "Demonstrates proficiency in building and training neural networks with TensorFlow"
    },
    {
      name: "Professional Data Scientist",
      issuer: "DataCamp",
      year: "2023",
      id: "DC-DS-2023",
      description: "Comprehensive data science track covering statistics, ML, and visualization"
    },
    {
      name: "Advanced React Developer",
      issuer: "Meta",
      year: "2022",
      id: "META-REACT-2022",
      description: "Deep dive into React patterns, performance optimization, and testing"
    },
    {
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      year: "2022",
      id: "DL-AI-2022",
      description: "5-course specialization covering CNNs, RNNs, and practical ML deployment"
    },
    {
      name: "Docker & Kubernetes",
      issuer: "Linux Foundation",
      year: "2023",
      id: "LF-K8S-2023",
      description: "Container orchestration and microservices deployment"
    }
  ];

  const scroll = (category, direction) => {
    const container = document.getElementById(`scroll-${category}`);
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="relative">
          <div className="text-[20rem] font-bold text-red-600 animate-pulse leading-none">
            A
          </div>
          <div className="absolute inset-0 text-[20rem] font-bold text-red-600 blur-2xl opacity-50 leading-none">
            A
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Netflix Header */}
      <header className="fixed top-0 w-full z-40 transition-all duration-300 bg-gradient-to-b from-black via-black/80 to-transparent">
        <div className="flex items-center justify-between px-4 md:px-12 py-6">
          <div className="flex items-center gap-8 md:gap-12">
            <h1 className="text-red-600 text-3xl md:text-4xl font-bold tracking-wider">AISHA</h1>
            <nav className="hidden md:flex gap-6 text-sm">
              {['Home', 'About', 'Projects', 'Skills', 'Experience', 'Certifications', 'Contact'].map(item => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`hover:text-gray-300 transition ${activeNav === item.toLowerCase() ? 'text-white font-semibold' : 'text-gray-400'}`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" className="hover:text-red-600 transition"><Github size={20} /></a>
            <a href="https://linkedin.com" className="hover:text-red-600 transition"><Linkedin size={20} /></a>
            <a href="mailto:aisha@email.com" className="hover:text-red-600 transition"><Mail size={20} /></a>
          </div>
        </div>
      </header>

      {/* Hero/Featured Section */}
      <section id="home" className="relative h-screen">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
        
        <div className="absolute inset-0 flex items-center justify-center text-[20rem] opacity-10">
          {featuredProject.image}
        </div>

        <div className="relative z-20 h-full flex items-center px-6 md:px-12 max-w-4xl">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 bg-red-600 font-bold">FEATURED PROJECT</span>
              <span className="text-gray-400">{featuredProject.category}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">{featuredProject.title}</h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
              {featuredProject.description}
            </p>

            <div className="flex flex-wrap gap-3">
              {featuredProject.tags.map(tag => (
                <span key={tag} className="px-4 py-2 bg-gray-800 rounded text-sm">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setSelectedProject(featuredProject)}
                className="flex items-center gap-3 px-8 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition"
              >
                <Play size={24} fill="black" />
                View Demo
              </button>
              <button 
                onClick={() => setSelectedProject(featuredProject)}
                className="flex items-center gap-3 px-8 py-3 bg-gray-700/80 font-bold rounded hover:bg-gray-600 transition"
              >
                <Info size={24} />
                More Info
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <ChevronRight className="rotate-90 text-gray-400" size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-30 px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>{aboutMe.intro}</p>
              <p>{aboutMe.background}</p>
              <p>{aboutMe.passion}</p>
              <p className="text-red-500 font-semibold">{aboutMe.currentFocus}</p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-red-600/20 to-gray-900 rounded-lg flex items-center justify-center text-9xl">
                👩‍💻
              </div>
              <div className="absolute -inset-4 bg-red-600/10 rounded-lg -z-10 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Categories */}
      <section id="projects" className="relative z-30 px-6 md:px-12 py-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">My Projects</h2>
        {Object.entries(projectCategories).map(([category, projects]) => (
          <div key={category} className="mb-16">
            <h3 className="text-2xl font-bold mb-6 text-gray-200">{category}</h3>
            
            <div className="relative group">
              <button 
                onClick={() => scroll(category, 'left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 p-4 rounded-full opacity-0 group-hover:opacity-100 transition hover:scale-110 hidden md:block"
              >
                <ChevronLeft size={24} />
              </button>

              <div 
                id={`scroll-${category}`}
                className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
              >
                {projects.map((project, idx) => (
                  <div
                    key={idx}
                    className="min-w-[280px] md:min-w-[320px] group/card cursor-pointer flex-shrink-0"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative aspect-video bg-gray-900 rounded overflow-hidden transform group-hover/card:scale-105 transition-transform duration-300">
                      <div className="absolute inset-0 flex items-center justify-center text-7xl bg-gradient-to-br from-gray-800 to-gray-900">
                        {project.image}
                      </div>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition">
                          <Play size={20} fill="black" />
                        </button>
                        <button className="p-3 bg-gray-700 rounded-full hover:scale-110 transition">
                          <Info size={20} />
                        </button>
                      </div>
                    </div>
                    <h4 className="mt-3 font-semibold text-lg group-hover/card:text-white transition">
                      {project.title}
                    </h4>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs text-gray-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => scroll(category, 'right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 p-4 rounded-full opacity-0 group-hover:opacity-100 transition hover:scale-110 hidden md:block"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 md:px-12 py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Technical Skills</h2>
          
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="mb-12">
              <h3 className="text-2xl font-bold mb-6 text-red-500">{category}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {skillList.map((skill, idx) => (
                  <div 
                    key={idx}
                    className="bg-gray-900 p-6 rounded hover:bg-gray-800 transition cursor-pointer group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                    <div className="relative z-10">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                        {skill.icon}
                      </div>
                      <h4 className="font-semibold mb-2">{skill.name}</h4>
                      <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-red-600 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-6 md:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Professional Experience</h2>
          
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div 
                key={idx}
                className="bg-gray-900 rounded-lg p-8 hover:bg-gray-800 transition border-l-4 border-red-600 group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-red-500 transition">{exp.title}</h3>
                    <p className="text-xl text-gray-300 mb-1">{exp.company}</p>
                    <p className="text-sm text-gray-500">{exp.location}</p>
                  </div>
                  <span className="text-red-500 font-semibold mt-2 md:mt-0">{exp.period}</span>
                </div>
                
                <p className="text-gray-400 mb-4">{exp.description}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-300">Key Achievements:</p>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <Star className="text-red-600 flex-shrink-0 mt-1" size={14} fill="currentColor" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="px-6 md:px-12 py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Certifications & Achievements</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div 
                key={idx}
                className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition group border border-gray-800 hover:border-red-600"
              >
                <div className="flex items-start justify-between mb-4">
                  <Award className="text-red-600 flex-shrink-0" size={32} />
                  <span className="text-red-500 font-bold text-lg">{cert.year}</span>
                </div>
                
                <h3 className="font-bold text-xl mb-2 group-hover:text-red-500 transition">
                  {cert.name}
                </h3>
                
                <p className="text-gray-400 mb-3">{cert.issuer}</p>
                
                <p className="text-sm text-gray-500 mb-4">{cert.description}</p>
                
                <div className="text-xs text-gray-600 font-mono">
                  ID: {cert.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 md:px-12 py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Let's Collaborate</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            I'm always open to exciting opportunities, innovative projects, and conversations about technology, machine learning, and building the future.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="mailto:aisha@email.com"
              className="flex items-center gap-3 px-8 py-4 bg-red-600 rounded font-bold hover:bg-red-700 transition"
            >
              <Mail size={20} />
              Get In Touch
            </a>
            <a 
              href="https://github.com"
              className="flex items-center gap-3 px-8 py-4 bg-gray-800 rounded font-bold hover:bg-gray-700 transition"
            >
              <Github size={20} />
              View GitHub
            </a>
            <a 
              href="https://linkedin.com"
              className="flex items-center gap-3 px-8 py-4 bg-gray-800 rounded font-bold hover:bg-gray-700 transition"
            >
              <Linkedin size={20} />
              LinkedIn Profile
            </a>
          </div>

          <div className="mt-16 text-gray-500">
            <p className="mb-4">Or reach out through social media</p>
            <div className="flex justify-center gap-6">
              <a href="https://twitter.com" className="hover:text-red-600 transition">Twitter</a>
              <a href="https://instagram.com" className="hover:text-red-600 transition">Instagram</a>
              <a href="https://medium.com" className="hover:text-red-600 transition">Medium</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2024 Aisha. All rights reserved.</p>
          <p>Designed & Developed with ❤️ and lots of ☕</p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto" 
          onClick={() => setSelectedProject(null)}
        >
          <div className="max-w-5xl w-full bg-gray-900 rounded-lg overflow-hidden my-8" onClick={e => e.stopPropagation()}>
            <div className="relative aspect-video bg-gray-800 flex items-center justify-center text-9xl">
              {selectedProject.image}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black transition"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-red-600 text-sm font-bold">PROJECT</span>
                {selectedProject.category && (
                  <span className="text-gray-400 text-sm">{selectedProject.category}</span>
                )}
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">{selectedProject.title}</h2>
              <p className="text-gray-400 mb-4">{selectedProject.description}</p>
              
              {selectedProject.longDescription && (
                <p className="text-gray-500 mb-6 text-sm">{selectedProject.longDescription}</p>
              )}
              
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 bg-gray-800 rounded text-sm">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a 
                  href={selectedProject.github}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded font-bold hover:bg-gray-300 transition"
                >
                  <Github size={20} />
                  View Code
                </a>
                <a 
                  href={selectedProject.demo}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 rounded font-bold hover:bg-red-700 transition"
                >
                  <Play size={20} />
                  Live Demo
                </a>
                <a 
                  href="#"
                  className="flex items-center gap-2 px-6 py-3 bg-gray-800 rounded font-bold hover:bg-gray-700 transition"
                >
                  <ExternalLink size={20} />
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default NetflixPortfolio;
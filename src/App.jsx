import React, { useState, useEffect } from 'react';
import { Play, Info, ChevronLeft, ChevronRight, Github, Linkedin, Mail, X, Plus, ThumbsUp, Volume2, VolumeX, Image } from 'lucide-react';

const NetflixPortfolio = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [heroTypedText, setHeroTypedText] = useState('');
  const [heroTypingComplete, setHeroTypingComplete] = useState(false);
  const heroFullText = "Hi, I'm Aisha";

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typing animation for hero section only
  useEffect(() => {
    if (showSplash || heroTypingComplete) return;
    
    const timeout = setTimeout(() => {
      if (heroTypedText.length < heroFullText.length) {
        setHeroTypedText(heroFullText.slice(0, heroTypedText.length + 1));
      } else {
        setHeroTypingComplete(true);
      }
    }, 150);

    return () => clearTimeout(timeout);
  }, [heroTypedText, showSplash, heroTypingComplete]);

  // ABOUT ME (Hero Section)
  const aboutMe = {
    name: "Aisha",
    tagline: "AI/ML Enthusiast • Front-End Developer • Problem Solver",
    shortBio: "Building intelligent systems and beautiful interfaces. Learning, coding, and exploring AI.",
    fullBio: "Hi! I'm Aisha, a 3rd year B.Tech student passionate about Machine Learning and Front-End Development. I love blending the art of creating beautiful user interfaces with the science of building intelligent systems.\n\nI'm driven by curiosity and the desire to learn and build real-world solutions. Currently working on research projects and preparing for my upcoming summer internship, I'm constantly exploring new technologies and improving my skills.\n\nMy goal is to create applications that make machine learning accessible and user-friendly for everyone. Always excited to learn, collaborate, and take on new challenges!",
    image: "👩‍💻",
    stats: {
      projects: "12+",
      experience: "2 Years",
      certifications: "5"
    }
  };

  // PROJECTS (Like Continue Watching)
  const projects = [
    {
      title: "Student Performance Predictor",
      description: "ML model predicting student outcomes using classification algorithms",
      thumbnail: "📚",
      isImage: false,
      category: "Machine Learning",
      year: "2024",
      duration: "3 months",
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
      match: "95% Match",
      type: "Academic Project"
    },
    {
      title: "Movie Recommendation System",
      description: "Collaborative filtering based recommendation engine",
      thumbnail: "🎬",
      isImage: false,
      category: "Machine Learning",
      year: "2024",
      duration: "2 months",
      techStack: ['Python', 'NumPy', 'Pandas', 'Streamlit'],
      match: "92% Match",
      type: "Personal Project"
    },
    {
      title: "Portfolio Website",
      description: "Interactive Netflix-style portfolio with smooth animations",
      thumbnail: "💼",
      isImage: false,
      category: "Web Development",
      year: "2024",
      duration: "1 month",
      techStack: ['React', 'Tailwind CSS', 'JavaScript'],
      match: "98% Match",
      type: "Personal Project"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather app with beautiful UI and API integration",
      thumbnail: "🌤️",
      isImage: false,
      category: "Web Development",
      year: "2023",
      duration: "2 weeks",
      techStack: ['React', 'API Integration', 'CSS'],
      match: "88% Match",
      type: "Learning Project"
    },
    {
      title: "Sentiment Analysis Tool",
      description: "NLP-based sentiment classifier for social media text",
      thumbnail: "💬",
      isImage: false,
      category: "Natural Language Processing",
      year: "2024",
      duration: "2 months",
      techStack: ['Python', 'NLTK', 'TextBlob', 'Matplotlib'],
      match: "90% Match",
      type: "Research Project"
    },
    {
      title: "Task Manager App",
      description: "Full-stack CRUD application with authentication",
      thumbnail: "✅",
      isImage: false,
      category: "Web Development",
      year: "2023",
      duration: "1 month",
      techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
      match: "87% Match",
      type: "Learning Project"
    }
  ];

  // SKILLS (Like TV Shows category)
  const skills = [
    {
      name: "Python",
      description: "Core language for ML projects, data analysis, and backend development",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/python.png",
      isImage: true,
      level: "Intermediate",
      experience: "2 years",
      projects: "10+",
      category: "Programming Language"
    },
    {
      name: "Machine Learning",
      description: "Classification, regression, clustering with scikit-learn and basics of deep learning",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/ml.png",
      isImage: true,
      level: "Learning",
      experience: "1.5 years",
      projects: "8+",
      category: "AI & ML"
    },
    {
      name: "React",
      description: "Building modern web apps with hooks, state management, and component design",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/react.png",
      isImage: true,
      level: "Intermediate",
      experience: "1.5 years",
      projects: "12+",
      category: "Frontend"
    },
    {
      name: "Data Analysis",
      description: "Pandas, NumPy, Matplotlib for data manipulation and visualization",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/data.png",
      isImage: true,
      level: "Intermediate",
      experience: "2 years",
      projects: "10+",
      category: "Data Science"
    },
    {
      name: "JavaScript",
      description: "Frontend development and interactive web experiences",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/js.png",
      isImage: true,
      level: "Intermediate",
      experience: "2 years",
      projects: "15+",
      category: "Programming Language"
    },
    {
      name: "HTML & CSS",
      description: "Responsive design, Tailwind CSS, modern UI/UX",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/html.png",
      isImage: true,
      level: "Intermediate",
      experience: "2.5 years",
      projects: "20+",
      category: "Frontend"
    },
    {
      name: "Git & GitHub",
      description: "Version control, collaboration, and project management",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/git.png",
      isImage: true,
      level: "Intermediate",
      experience: "2 years",
      projects: "All Projects",
      category: "Tools"
    },
    {
      name: "SQL",
      description: "Database queries, data management, and MySQL",
      thumbnail: "https://raw.githubusercontent.com/aishaanyaz/personal-portfolio/main/sql.png",
      isImage: true,
      level: "Beginner",
      experience: "1 year",
      projects: "5+",
      category: "Database"
    }
  ];

  // CERTIFICATIONS (Like Movies category)
  const certifications = [
    {
      name: "Introduction to Machine Learning",
      issuer: "Kaggle",
      thumbnail: "🐍",
      isImage: false,
      year: "2025",
      description: "Comprehensive Python programming for data analysis and visualization",
      credentialId: "COURSERA-PY-2023",
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib']
    },
    {
      name: "Machine Learning Interpretability",
      issuer: "Kaggle",
      thumbnail: "🤖",
      isImage: false,
      year: "2025",
      description: "Supervised learning, unsupervised learning, and best practices",
      credentialId: "COURSERA-ML-2024",
      skills: ['ML Algorithms', 'Scikit-learn', 'Model Training']
    },
    {
      name: "Introduction to Generative AI",
      issuer: "AWS",
      thumbnail: "⚛️",
      isImage: false,
      year: "2025",
      description: "Modern React with hooks, context, and best practices",
      credentialId: "UDEMY-REACT-2023",
      skills: ['React', 'Hooks', 'Components']
    },
    {
      name: "Cloud 101",
      issuer: "AWS Educate",
      thumbnail: "🌐",
      isImage: false,
      year: "2025",
      description: "Full-stack web development fundamentals",
      credentialId: "UDEMY-WEB-2022",
      skills: ['HTML', 'CSS', 'JavaScript', 'Node.js']
    },
    {
      name: "Data Structures & Algorithms",
      issuer: "Coursera",
      thumbnail: "📚",
      isImage: false,
      year: "2023",
      description: "Core DSA concepts and problem-solving techniques",
      credentialId: "COURSERA-DSA-2023",
      skills: ['DSA', 'Python', 'Problem Solving']
    }
  ];

  // MISCELLANEOUS ACHIEVEMENTS
  const achievements = [
    {
      name: "Hackathon Winner",
      event: "Phaseshift - BMSCE Tech Fest 2025",
      thumbnail: "https://github.com/aishaanyaz/personal-portfolio/blob/main/vibeathon.png",
      isImage: true,
      year: "2025",
      description: "First place in hackathon with AI-powered solution",
      category: "Competition",
      details: "Built an ML-based and API based project recommendation system"
    },
    {
      name: "Git and Github Workshop Speaker",
      event: "Conducted Workshop",
      thumbnail: "https://github.com/aishaanyaz/personal-portfolio/blob/main/certificate.png",
      isImage: true,
      year: "2025",
      description: "Co-hosted a workshop for Git and Github",
      category: "Academic",
      details: "Taught juniors about version control and open source"
    },
    {
      name: "Open Source Contributor",
      event: "GirlScript Summer of Code",
      thumbnail: "💻",
      isImage: false,
      year: "2025",
      description: "Contributing to popular open-source ML libraries",
      category: "Community",
      details: "Multiple PRs merged in scikit-learn ecosystem"
    },
    {
      name: "Club Coordinator",
      event: "BMSCE UTSAV",
      thumbnail: "https://github.com/aishaanyaz/personal-portfolio/blob/main/cc2.png",
      isImage: true,
      year: "2025",
      description: "Organized technical and fun events for UTSAV 25",
      category: "Club",
      details: "Organised 2 events over 3 days and gained valuable leadership and communication skills"
    },
    {
      name: "Event Volunteer",
      event: "Phaseshift",
      thumbnail: "https://github.com/aishaanyaz/personal-portfolio/blob/main/eve.png",
      isImage: true,
      year: "2024",
      description: "Volunteered for event - AmongUS IRL",
      category: "Event",
      details: "Collaborated with club members to conduct the event"
    },
   
  ];

  // EXPERIENCE
  const experience = [
    {
      title: "PRSIM Research Intern - ML",
      company: "Samsung R&D Institute",
      period: "Aug 2025 - Present",
      location: "Remote",
      description: "Working on building a reader mode extension and extracting DOM for displaying LLM generated Table of Content",
      achievements: [
        "Contributing to ML research",
        "Learning advanced pipelining techniques",
        "Collaborating"
      ]
    },
    {
      title: "Research Intern - ML & Data Science",
      company: "B.M.S College of Engineering",
      period: "Apr 2025 - Present",
      location: "Hybrid",
      description: "Early Detection of Dementia using speech signals",
      achievements: [
        "Built predictive models for research datasets",
        "Conducted data preprocessing and feature engineering",
        "Presented findings to research team"
      ]
    },
    {
      title: "Summer Intern (Upcoming)",
      company: "Fidelity Investments",
      period: "Summer 2026",
      location: "Bengaluru, Karnataka",
      description: "Summer internship",
      achievements: [
        "Looking forward to learning from industry professionals"
      ]
    }
  ];

  const scroll = (id, direction) => {
    const container = document.getElementById(id);
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderThumbnail = (item, size = "text-7xl") => {
    if (item.isImage) {
      return (
        <img 
          src={item.thumbnail} 
          alt={item.name || item.title}
          className="w-full h-full object-cover"
        />
      );
    } else {
      return (
        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900`}>
          <div className={size}>{item.thumbnail}</div>
        </div>
      );
    }
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-[20rem] font-bold text-red-600 animate-pulse leading-none">A</div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Netflix Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrollY > 50 ? 'bg-black' : 'bg-gradient-to-b from-black to-transparent'}`}>
        <div className="flex items-center justify-between px-4 md:px-12 py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-red-600 font-bold tracking-wider text-3xl">
              AISHA NYAZ
            </h1>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#home" className="hover:text-gray-300 transition">Home</a>
              <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
              <a href="#skills" className="hover:text-gray-300 transition">Skills</a>
              <a href="#certifications" className="hover:text-gray-300 transition">Certifications</a>
              <a href="#achievements" className="hover:text-gray-300 transition">Achievements</a>
              <a href="#experience" className="hover:text-gray-300 transition">Experience</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" className="hover:text-red-600 transition"><Github size={20} /></a>
            <a href="https://linkedin.com" className="hover:text-red-600 transition"><Linkedin size={20} /></a>
            <a href="mailto:aisha@email.com" className="hover:text-red-600 transition"><Mail size={20} /></a>
          </div>
        </div>
      </header>

      {/* Hero/About Me Section */}
      <section id="home" className="relative h-screen">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
        
        <div className="absolute inset-0 flex items-center justify-end pr-12 md:pr-24 text-[15rem] md:text-[25rem] opacity-20">
          {aboutMe.image}
        </div>

        <div className="relative z-20 h-full flex items-center px-6 md:px-12 max-w-3xl">
          <div className="space-y-6">
            <div className="text-sm text-gray-400 uppercase tracking-widest mb-2">Now Watching</div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              {heroTypedText}
              {!heroTypingComplete && <span className="animate-pulse">|</span>}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300">
              {aboutMe.tagline}
            </p>

            <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
              {aboutMe.shortBio}
            </p>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-600">{aboutMe.stats.projects}</span>
                <span className="text-gray-400">Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-600">{aboutMe.stats.experience}</span>
                <span className="text-gray-400">Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-red-600">{aboutMe.stats.certifications}</span>
                <span className="text-gray-400">Certifications</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => window.location.href = '#projects'}
                className="flex items-center gap-3 px-8 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition"
              >
                <Play size={24} fill="black" />
                View Projects
              </button>
              <button 
                onClick={() => setSelectedItem({ type: 'about', data: aboutMe })}
                className="flex items-center gap-3 px-8 py-3 bg-gray-700/80 font-bold rounded hover:bg-gray-600 transition"
              >
                <Info size={24} />
                More Info
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-30 -mt-32 px-6 md:px-12 pb-12">
        <h2 className="text-2xl font-bold mb-6">My Projects</h2>
        
        <div className="relative group/section">
          <button 
            onClick={() => scroll('projects-scroll', 'left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronLeft size={32} />
          </button>

          <div 
            id="projects-scroll"
            className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth pb-12 pt-4"
          >
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 cursor-pointer transition-all duration-300 ease-in-out"
                style={{
                  width: hoveredItem === `project-${idx}` ? '400px' : '280px',
                  transform: hoveredItem === `project-${idx}` ? 'scale(1.2)' : 'scale(1)',
                  zIndex: hoveredItem === `project-${idx}` ? 50 : 1,
                  margin: hoveredItem === `project-${idx}` ? '0 60px' : '0 0'
                }}
                onMouseEnter={() => setHoveredItem(`project-${idx}`)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative aspect-video bg-gray-900 rounded overflow-hidden shadow-2xl">
                  <div className="absolute inset-0">
                    {renderThumbnail(project)}
                  </div>
                  
                  {hoveredItem === `project-${idx}` && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-4 animate-fadeIn">
                      <div className="space-y-2">
                        <h3 className="font-bold text-xl">{project.title}</h3>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-green-500 font-bold">{project.match}</span>
                          <span className="text-gray-400">{project.year}</span>
                          <span className="px-2 py-0.5 border border-gray-500 text-gray-400">{project.type}</span>
                        </div>
                        <p className="text-sm text-gray-300">{project.description}</p>
                        <div className="flex gap-2 pt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'project', data: project });
                            }}
                            className="p-2 bg-white rounded-full hover:bg-gray-300 transition"
                          >
                            <Play size={16} fill="black" className="text-black" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'project', data: project });
                            }}
                            className="p-2 border-2 border-gray-400 rounded-full hover:border-white transition"
                          >
                            <Plus size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'project', data: project });
                            }}
                            className="p-2 border-2 border-gray-400 rounded-full hover:border-white transition ml-auto"
                          >
                            <Info size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('projects-scroll', 'right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-30 px-6 md:px-12 py-12">
        <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
        
        <div className="relative group/section">
          <button 
            onClick={() => scroll('skills-scroll', 'left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronLeft size={32} />
          </button>

          <div 
            id="skills-scroll"
            className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth pb-12 pt-4"
          >
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 cursor-pointer transition-all duration-300 ease-in-out"
                style={{
                  width: hoveredItem === `skill-${idx}` ? '400px' : '280px',
                  transform: hoveredItem === `skill-${idx}` ? 'scale(1.2)' : 'scale(1)',
                  zIndex: hoveredItem === `skill-${idx}` ? 50 : 1,
                  margin: hoveredItem === `skill-${idx}` ? '0 60px' : '0 0'
                }}
                onMouseEnter={() => setHoveredItem(`skill-${idx}`)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative aspect-video bg-gray-900 rounded overflow-hidden shadow-2xl">
                  <div className="absolute inset-0">
                    {renderThumbnail(skill)}
                  </div>
                  
                  {hoveredItem === `skill-${idx}` && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-4 animate-fadeIn">
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg">{skill.name}</h3>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-green-500 font-bold">{skill.level}</span>
                          <span className="text-gray-400">{skill.experience}</span>
                          <span className="text-gray-400">{skill.projects} projects</span>
                        </div>
                        <p className="text-sm text-gray-400 line-clamp-2">{skill.description}</p>
                        <div className="flex gap-2 pt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'skill', data: skill });
                            }}
                            className="p-2 bg-white rounded-full hover:bg-gray-300 transition"
                          >
                            <Info size={16} className="text-black" />
                          </button>
                          <button className="p-2 border-2 border-gray-400 rounded-full hover:border-white transition">
                            <ThumbsUp size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('skills-scroll', 'right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="relative z-30 px-6 md:px-12 py-12">
        <h2 className="text-2xl font-bold mb-6">Certifications</h2>
        
        <div className="relative group/section">
          <button 
            onClick={() => scroll('certs-scroll', 'left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronLeft size={32} />
          </button>

          <div 
            id="certs-scroll"
            className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth pb-12 pt-4"
          >
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 cursor-pointer transition-all duration-300 ease-in-out"
                style={{
                  width: hoveredItem === `cert-${idx}` ? '400px' : '280px',
                  transform: hoveredItem === `cert-${idx}` ? 'scale(1.2)' : 'scale(1)',
                  zIndex: hoveredItem === `cert-${idx}` ? 50 : 1,
                  margin: hoveredItem === `cert-${idx}` ? '0 60px' : '0 0'
                }}
                onMouseEnter={() => setHoveredItem(`cert-${idx}`)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative aspect-video bg-gray-900 rounded overflow-hidden shadow-2xl">
                  <div className="absolute inset-0">
                    {renderThumbnail(cert)}
                  </div>
                  
                  {hoveredItem === `cert-${idx}` && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-4 animate-fadeIn">
                      <div className="space-y-2">
                        <h3 className="font-bold text-xl">{cert.name}</h3>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-gray-400">{cert.issuer}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-400">{cert.year}</span>
                        </div>
                        <p className="text-sm text-gray-300">{cert.description}</p>
                        <div className="flex gap-2 pt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'cert', data: cert });
                            }}
                            className="p-2 bg-white rounded-full hover:bg-gray-300 transition"
                          >
                            <Info size={16} className="text-black" />
                          </button>
                          <button className="p-2 border-2 border-gray-400 rounded-full hover:border-white transition">
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('certs-scroll', 'right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </section>

      {/* Miscellaneous Achievements Section */}
      <section id="achievements" className="relative z-30 px-6 md:px-12 py-12">
        <h2 className="text-2xl font-bold mb-6">Miscellaneous Achievements</h2>
        
        <div className="relative group/section">
          <button 
            onClick={() => scroll('achievements-scroll', 'left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronLeft size={32} />
          </button>

          <div 
            id="achievements-scroll"
            className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth pb-12 pt-4"
          >
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 cursor-pointer transition-all duration-300 ease-in-out"
                style={{
                  width: hoveredItem === `achievement-${idx}` ? '400px' : '280px',
                  transform: hoveredItem === `achievement-${idx}` ? 'scale(1.2)' : 'scale(1)',
                  zIndex: hoveredItem === `achievement-${idx}` ? 50 : 1,
                  margin: hoveredItem === `achievement-${idx}` ? '0 60px' : '0 0'
                }}
                onMouseEnter={() => setHoveredItem(`achievement-${idx}`)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative aspect-video bg-gray-900 rounded overflow-hidden shadow-2xl">
                  <div className="absolute inset-0">
                    {renderThumbnail(achievement)}
                  </div>
                  
                  {hoveredItem === `achievement-${idx}` && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-4 animate-fadeIn">
                      <div className="space-y-2">
                        <h3 className="font-bold text-xl">{achievement.name}</h3>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-gray-400">{achievement.event}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-400">{achievement.year}</span>
                        </div>
                        <p className="text-sm text-gray-300">{achievement.description}</p>
                        <div className="flex gap-2 pt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem({ type: 'achievement', data: achievement });
                            }}
                            className="p-2 bg-white rounded-full hover:bg-gray-300 transition"
                          >
                            <Info size={16} className="text-black" />
                          </button>
                          <button className="p-2 border-2 border-gray-400 rounded-full hover:border-white transition">
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('achievements-scroll', 'right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/80 px-4 opacity-0 group-hover/section:opacity-100 transition hidden md:flex items-center"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-6 md:px-12 py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Professional Experience</h2>
          
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div 
                key={idx}
                className="bg-gray-900 rounded-lg p-8 hover:bg-gray-800 transition border-l-4 border-red-600"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                    <p className="text-xl text-gray-300 mb-1">{exp.company}</p>
                    <p className="text-sm text-gray-500">{exp.location}</p>
                  </div>
                  <span className="text-red-500 font-semibold mt-2 md:mt-0">{exp.period}</span>
                </div>
                
                <p className="text-gray-400 mb-4">{exp.description}</p>
                
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                      <span className="text-red-600 mt-1">▸</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-gray-900">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h3 className="text-3xl font-bold">Let's Connect</h3>
          <p className="text-gray-400">Open to opportunities and collaborations</p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com" className="p-4 bg-gray-900 rounded-full hover:bg-red-600 transition">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" className="p-4 bg-gray-900 rounded-full hover:bg-red-600 transition">
              <Linkedin size={24} />
            </a>
            <a href="mailto:aisha@email.com" className="p-4 bg-gray-900 rounded-full hover:bg-red-600 transition">
              <Mail size={24} />
            </a>
          </div>
          <p className="text-gray-600 text-sm pt-6">© 2024 Aisha. All rights reserved.</p>
        </div>
      </footer>

      {/* Netflix-style Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 bg-black z-50 overflow-y-auto"
          onClick={() => setSelectedItem(null)}
        >
          <div className="min-h-screen flex items-start justify-center p-4 md:p-8">
            <div 
              className="relative bg-black border border-gray-800 rounded-lg max-w-5xl w-full mt-20 mb-8"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/80 rounded-full hover:bg-black transition"
              >
                <X size={24} />
              </button>

              {/* Modal Hero */}
              <div className="relative aspect-video bg-gray-800 rounded-t-lg overflow-hidden">
                <div className="absolute inset-0">
                  {selectedItem.type === 'about' ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-9xl">{selectedItem.data.image}</div>
                    </div>
                  ) : selectedItem.data.isImage ? (
                    <img 
                      src={selectedItem.data.thumbnail} 
                      alt={selectedItem.data.name || selectedItem.data.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-9xl">{selectedItem.data.thumbnail}</div>
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-8 space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold">
                    {selectedItem.type === 'about' ? selectedItem.data.name :
                     selectedItem.type === 'project' ? selectedItem.data.title :
                     selectedItem.type === 'skill' ? selectedItem.data.name :
                     selectedItem.type === 'achievement' ? selectedItem.data.name :
                     selectedItem.data.name}
                  </h2>
                  
                  <div className="flex flex-wrap gap-4">
                    {selectedItem.type === 'project' && (
                      <>
                        <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded hover:bg-gray-300 transition">
                          <Play size={20} fill="black" />
                          View Demo
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 bg-gray-700/80 font-bold rounded hover:bg-gray-600 transition">
                          <Github size={20} />
                          View Code
                        </button>
                      </>
                    )}
                    {selectedItem.type === 'about' && (
                      <>
                        <button 
                          onClick={() => window.location.href = 'mailto:aisha@email.com'}
                          className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded hover:bg-gray-300 transition"
                        >
                          <Mail size={20} />
                          Contact Me
                        </button>
                        <button 
                          onClick={() => window.location.href = '#projects'}
                          className="flex items-center gap-2 px-6 py-3 bg-gray-700/80 font-bold rounded hover:bg-gray-600 transition"
                        >
                          <Play size={20} />
                          View Projects
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-8 space-y-6">
                {/* Match/Stats Row */}
                <div className="flex items-center gap-4 text-sm">
                  {selectedItem.type === 'project' && (
                    <>
                      <span className="text-green-500 font-bold text-lg">{selectedItem.data.match}</span>
                      <span className="text-gray-400">{selectedItem.data.year}</span>
                      <span className="text-gray-400">{selectedItem.data.duration}</span>
                      <span className="px-3 py-1 border border-gray-600 text-gray-400">{selectedItem.data.type}</span>
                    </>
                  )}
                  {selectedItem.type === 'skill' && (
                    <>
                      <span className="text-green-500 font-bold text-lg">{selectedItem.data.level}</span>
                      <span className="text-gray-400">{selectedItem.data.experience}</span>
                      <span className="text-gray-400">{selectedItem.data.projects} projects</span>
                    </>
                  )}
                  {selectedItem.type === 'cert' && (
                    <>
                      <span className="text-gray-400">{selectedItem.data.issuer}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-400">{selectedItem.data.year}</span>
                    </>
                  )}
                  {selectedItem.type === 'achievement' && (
                    <>
                      <span className="text-gray-400">{selectedItem.data.event}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-400">{selectedItem.data.year}</span>
                      <span className="px-3 py-1 border border-gray-600 text-gray-400">{selectedItem.data.category}</span>
                    </>
                  )}
                </div>

                {/* Description */}
                <div>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    {selectedItem.type === 'about' ? selectedItem.data.fullBio :
                     selectedItem.data.description}
                  </p>
                </div>

                {/* Tech Stack / Skills */}
                {(selectedItem.type === 'project' || selectedItem.type === 'cert') && (
                  <div>
                    <h3 className="text-sm text-gray-400 mb-3">
                      {selectedItem.type === 'project' ? 'Tech Stack:' : 'Skills Covered:'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(selectedItem.type === 'project' ? selectedItem.data.techStack : selectedItem.data.skills).map((item, idx) => (
                        <span 
                          key={idx}
                          className="px-4 py-2 bg-gray-800 rounded text-sm hover:bg-gray-700 transition"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Achievement Details */}
                {selectedItem.type === 'achievement' && (
                  <div>
                    <h3 className="text-sm text-gray-400 mb-3">Details:</h3>
                    <p className="text-gray-300">{selectedItem.data.details}</p>
                  </div>
                )}

                {/* About Stats */}
                {selectedItem.type === 'about' && (
                  <div className="grid grid-cols-3 gap-6 pt-6">
                    <div className="text-center p-6 bg-gray-800 rounded">
                      <div className="text-3xl font-bold text-red-600 mb-2">{selectedItem.data.stats.projects}</div>
                      <div className="text-gray-400 text-sm">Projects Completed</div>
                    </div>
                    <div className="text-center p-6 bg-gray-800 rounded">
                      <div className="text-3xl font-bold text-red-600 mb-2">{selectedItem.data.stats.experience}</div>
                      <div className="text-gray-400 text-sm">Years Experience</div>
                    </div>
                    <div className="text-center p-6 bg-gray-800 rounded">
                      <div className="text-3xl font-bold text-red-600 mb-2">{selectedItem.data.stats.certifications}</div>
                      <div className="text-gray-400 text-sm">Certifications</div>
                    </div>
                  </div>
                )}

                {/* Category */}
                {(selectedItem.type === 'project' || selectedItem.type === 'skill') && (
                  <div className="pt-4 border-t border-gray-800">
                    <span className="text-gray-500 text-sm">Category: </span>
                    <span className="text-gray-300">{selectedItem.data.category}</span>
                  </div>
                )}

                {/* Credential ID for Certs */}
                {selectedItem.type === 'cert' && (
                  <div className="pt-4 border-t border-gray-800">
                    <span className="text-gray-500 text-sm">Credential ID: </span>
                    <span className="text-gray-300 font-mono text-sm">{selectedItem.data.credentialId}</span>
                  </div>
                )}

                {/* Category for Achievements */}
                {selectedItem.type === 'achievement' && (
                  <div className="pt-4 border-t border-gray-800">
                    <span className="text-gray-500 text-sm">Category: </span>
                    <span className="text-gray-300">{selectedItem.data.category}</span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6">
                  <button className="p-3 border-2 border-gray-600 rounded-full hover:border-white transition">
                    <ThumbsUp size={20} />
                  </button>
                  <button className="p-3 border-2 border-gray-600 rounded-full hover:border-white transition">
                    <Plus size={20} />
                  </button>
                  {selectedItem.type === 'project' && (
                    <>
                      <button className="p-3 border-2 border-gray-600 rounded-full hover:border-white transition">
                        <Github size={20} />
                      </button>
                      <button className="p-3 border-2 border-gray-600 rounded-full hover:border-white transition">
                        <Mail size={20} />
                      </button>
                    </>
                  )}
                </div>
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
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default NetflixPortfolio;
import { useEffect, useState } from 'react';
import { User, Phone, Mail, Calendar, Linkedin, Github, GraduationCap, Code, Target, Award, FileText, Lightbulb, Building2, Users, AlignCenterVertical as Certificate, Menu, X, Star, Briefcase, BookOpen, Download, Sparkles } from 'lucide-react';
// Removed unused handleGitHubClick declaration
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isSparkleActive, setIsSparkleActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const id = section.getAttribute('id');
        
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(id || '');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:mouleeswarik2004@gmail.com";
  };

  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/mouleeswarik/', '_blank');
  };

  const handleGitHubClick = () => {
    window.open('https://github.com/Mouleeswari07', '_blank');
  };

  const handleResumeClick = () => {
    window.open('/22EIR050_ MOULEESWARI K___.pdf', '_blank');
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: Target },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'experience', label: 'Experience', icon: Briefcase }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 font-sans">
      {/* Floating Navigation */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-white/10 backdrop-blur-lg rounded-full px-6 py-3 border border-white/20">
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="relative mb-8">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
              <img 
  src="/moulee.jpg"   // ✅ points to your photo in public/
  alt="Mouleeswari K" 
  className="w-full h-full object-cover rounded-full"
  onError={(e) => {
    e.currentTarget.style.display = 'none';
    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
  }}
/>
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center" style={{display: 'none'}}>
                  <User size={80} className="text-cyan-400" />
                </div>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <Star size={20} className="text-white" />
            </div>
          </div>

          {/* Name and Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">MOULEESWARI K</h2>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 font-light">
  Student,Electronics & Instrumentation Engineering <br />
  Kongu Engineering College, Perundurai
</p>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <Phone size={20} className="text-cyan-400 mx-auto mb-2" />
              <p className="text-white/90 text-sm">+91 8870169078</p>
            </div>
            <button 
              onClick={handleEmailClick}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer"
            >
              <Mail size={20} className="text-cyan-400 mx-auto mb-2" />
              <p className="text-white/90 text-xs break-all">mouleeswarik2004@gmail.com</p>
            </button>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <Calendar size={20} className="text-cyan-400 mx-auto mb-2" />
              <p className="text-white/90 text-sm">24 June 2004</p>
            </div>
            <button 
              onClick={handleLinkedInClick}
              className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Linkedin size={20} className="text-white mx-auto mb-2" />
              <p className="text-white text-sm font-medium">LinkedIn</p>
            </button>
            <button 
              onClick={handleGitHubClick}
              className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl p-4 hover:from-gray-800 hover:to-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Github size={20} className="text-white mx-auto mb-2" />
              <p className="text-white text-sm font-medium">GitHub</p>
            </button>
          </div>

          {/* Resume Button */}
          <div className="mb-12">
            <button 
              onClick={handleResumeClick}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-3 mx-auto"
            >
              <Download size={24} />
              <span className="text-lg">Download Resume</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-6 shadow-lg">
              <Target size={32} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Career Objective</h2>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-center font-light">
              To obtain a position that challenges me and provides me the opportunity to reach my full potential 
              professionally and personally, utilizing my abilities in the organization.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-6 shadow-lg">
              <GraduationCap size={32} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Education</h2>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/30 shadow-2xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">Kongu Engineering College</h3>
                  <p className="text-purple-300 font-semibold mb-2">B.E. Electronics & Instrumentation Engineering</p>
                  <p className="text-white/70 mb-4">2022 – 2026</p>
                  <div className="inline-flex items-center bg-gradient-to-r from-green-400 to-emerald-500 rounded-full px-4 py-2">
                    <Star size={16} className="text-white mr-2" />
                    <span className="text-white font-bold">CGPA: 9.17</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-4">Shree Swami Vivekanandha Matriculation Higher Secondary School, Perundurai</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-cyan-300 font-semibold mb-2">HSC (2021–2022)</p>
                      <div className="flex items-center">
                        <Star size={16} className="text-yellow-400 mr-2" />
                        <span className="text-white font-bold text-xl">90.66%</span>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-cyan-300 font-semibold mb-2">SSLC (2019–2020)</p>
                      <div className="flex items-center">
                        <Star size={16} className="text-yellow-400 mr-2" />
                        <span className="text-white font-bold text-xl">94.2%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl mb-6 shadow-lg">
              <Code size={32} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Skills & Expertise</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-lg rounded-3xl p-8 border border-emerald-500/30 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Code size={24} className="mr-3 text-emerald-400" />
                Technical Skills
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-emerald-300 mb-3">Programming Languages</h4>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">C</span>
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Java</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-emerald-300 mb-3">Tools & Software</h4>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Keil</span>
                    <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Proteus</span>
                    <span className="bg-gradient-to-r from-gray-700 to-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">GitHub</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/30 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Target size={24} className="mr-3 text-purple-400" />
                Areas of Interest
              </h3>
              <div className="space-y-4">
                {[
                  'Digital Logic Circuits',
                  'Embedded Systems',
                  'Electron Devices & Circuits'
                ].map((interest, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-white/10 rounded-2xl p-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                    <span className="text-white font-medium">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div 
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl mb-6 shadow-lg relative cursor-pointer"
              onMouseEnter={() => setIsSparkleActive(true)}
              onMouseLeave={() => setIsSparkleActive(false)}
            >
              <Award size={32} className="text-white" />
              {isSparkleActive && (
                <>
                  <Sparkles size={16} className="absolute -top-2 -right-2 text-yellow-300 animate-pulse" />
                  <Sparkles size={12} className="absolute -bottom-1 -left-1 text-orange-300 animate-pulse delay-150" />
                  <Sparkles size={14} className="absolute top-1 -left-3 text-yellow-400 animate-pulse delay-300" />
                </>
              )}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Achievements</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-3xl p-8 border border-yellow-500/30 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Academic Excellence</h3>
              <p className="text-yellow-300 font-medium">2023–24 & 2024–25</p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-3xl p-8 border border-green-500/30 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Academic Excellence</h3>
              <p className="text-green-300 text-sm">by KVITT</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-lg rounded-3xl p-8 border border-orange-500/30 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">3rd Prize</h3>
              <p className="text-orange-300 text-sm">Bio-Medical signals - Gyanit'24, NIT Puducherry</p>
            </div>

            <div className="bg-gradient-to-br from-gray-500/20 to-slate-500/20 backdrop-blur-lg rounded-3xl p-8 border border-gray-500/30 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-slate-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">2nd Prize</h3>
              <p className="text-gray-300 text-sm">Pothole Detection - KPR College, Coimbatore</p>
            </div>
          </div>

          {/* Papers & Projects */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <div className="flex items-center mb-6">
                <FileText size={24} className="text-blue-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Papers Presented</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 rounded-2xl p-4">
                  <h4 className="font-semibold text-white mb-1">Pothole Detection using Sensor Fusion Technology</h4>
                  <p className="text-blue-300 text-sm">Presented at IGNUZ'24, KPR College of Technology, Coimbatore</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <h4 className="font-semibold text-white mb-1">Monitoring the Textile Wastewater Treatment by Using Natural Resources</h4>
                  <p className="text-blue-300 text-sm">Presented at Yukta 2K24, PSG Institute of Technology, Coimbatore</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-3xl p-8 border border-green-500/30 shadow-2xl">
              <div className="flex items-center mb-6">
                <Lightbulb size={24} className="text-green-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Projects Presented</h3>
              </div>
              <div className="space-y-4">
  <div className="bg-white/10 rounded-2xl p-4">
    <h4 className="font-semibold text-white mb-1">Sun Saver: A Solar Energy Optimization System</h4>
    <p className="text-green-300 text-sm">KalaignarKarunanidhi Institute of Technology, Coimbatore</p>
  </div>
  <div className="bg-white/10 rounded-2xl p-4">
    <h4 className="font-semibold text-white mb-1">Real Time Monitoring of Sludge Moisture Content during Thermal Drying using Capacitive Sensors</h4>
    <p className="text-green-300 text-sm">Kongu Engineering College, Perundurai</p>
  </div>
  <div className="bg-white/10 rounded-2xl p-4">
    <h4 className="font-semibold text-white mb-1">Pothole Detection using Sensor Fusion Technology</h4>
    <p className="text-green-300 text-sm">KPR Institute of Technology, Coimbatore</p>
  </div>
  <div className="bg-white/10 rounded-2xl p-4">
    <h4 className="font-semibold text-white mb-1">Suction Based Toilet Flushing System</h4>
    <p className="text-green-300 text-sm">Smart India Hackathon PS NO: SIH1548, Kongu Engineering College, Perundurai</p>
  </div>
  <div className="bg-white/10 rounded-2xl p-4">
    <h4 className="font-semibold text-white mb-1">Full Stack: Fitness Tracker</h4>
    <p className="text-green-300 text-sm">Kongu Engineering College, Perundurai</p>
  </div>
</div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
              <Briefcase size={32} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience & More</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-lg rounded-3xl p-8 border border-indigo-500/30 shadow-2xl">
              <div className="flex items-center mb-6">
                <Building2 size={24} className="text-indigo-400 mr-3" />
                <h3 className="text-xl font-bold text-white">Industrial Training</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 rounded-2xl p-4">
                  <h4 className="font-semibold text-white">Agni Steels Private Limited</h4>
                  <p className="text-indigo-300 text-sm">5-days training, Ingur</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <h4 className="font-semibold text-white">Sakthi Sugars Limited</h4>
                  <p className="text-indigo-300 text-sm">9-days training, Erode</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-lg rounded-3xl p-8 border border-pink-500/30 shadow-2xl">
              <div className="flex items-center mb-6">
                <Users size={24} className="text-pink-400 mr-3" />
                <h3 className="text-xl font-bold text-white">Memberships</h3>
              </div>
              <div className="space-y-4">
                {['Skill Syntax Club - Additional Secretary','Rotaract Club', 'ISOI Student Chapter', 'ISTE Student Member'].map((membership, index) => (
                  <div key={index} className="bg-white/10 rounded-2xl p-4 text-center">
                    <p className="font-semibold text-white">{membership}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-lg rounded-3xl p-8 border border-teal-500/30 shadow-2xl">
  <div className="flex items-center mb-6">
    <Certificate size={24} className="text-teal-400 mr-3" />
    <h3 className="text-xl font-bold text-white">Certification</h3>
  </div>
  <div className="space-y-4">
    <div className="bg-white/10 rounded-2xl p-6 text-center">
      <h4 className="font-bold text-white mb-2">DCS & PLC Engineering</h4>
      <p className="text-teal-300 text-sm">by Yokogawa (International)</p>
    </div>
    <div className="bg-white/10 rounded-2xl p-6 text-center">
      <h4 className="font-bold text-white mb-2">Advanced PLC Programming using CODESYS</h4>
      <p className="text-teal-300 text-sm">(Non Formal Course)</p>
    </div>
  </div>
</div>
          
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <p className="text-white/70 text-lg">
              &copy;Mouleeswari K
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
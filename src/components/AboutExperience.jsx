import React, { useRef } from 'react';
import { Calendar, Briefcase, MapPin, Award, BookOpen } from 'lucide-react';

const AboutExperience = ({ themeStyles }) => {
  const containerRef = useRef(null);

  const experiences = [
    {
      role: 'Java Developer Intern',
      company: 'Eunous IT, Jaipur',
      period: 'Aug 2025 - March 2026',
      description: 'Integrated backend modules using Core Java and OOP principles. Implemented database connectivity and application logic for Java-based systems.',
    },
    {
      role: 'Java Developer Intern',
      company: 'North-Western Railways, HQ Jaipur',
      period: 'Jun 16 - Jul 31, 2025',
      description: 'Designed a Document Management System using Java and JDBC for railway project documentation. Implemented document tracking, version control, and workflow automation features. Designed database operations to store and retrieve document metadata.',
    },
  ];

  // Mouse move tracker for bento card glow effect
  const handleMouseMove = (e, cardRef) => {
    if (!cardRef) return;
    const rect = cardRef.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.style.setProperty('--mouse-x', `${x}px`);
    cardRef.style.setProperty('--mouse-y', `${y}px`);
  };

  const BentoCard = ({ children, className = '', glowOnHover = true }) => {
    const cardRef = useRef(null);
    return (
      <div
        ref={cardRef}
        onMouseMove={(e) => handleMouseMove(e, cardRef.current)}
        className={`glass-card bento-card p-6 flex flex-col justify-between ${
          glowOnHover ? themeStyles.glow : ''
        } ${className}`}
      >
        {children}
      </div>
    );
  };

  return (
    <section id="experience" ref={containerRef} className="py-24 bg-darkBg text-white px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="mb-16 text-left">
          <span className={`text-xs font-mono uppercase tracking-widest ${themeStyles.text}`}>
            01 // Profile & Timeline
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2">
            About & Experience
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* About Me Bento Card (Spans 2 cols on md) */}
          <BentoCard className="md:col-span-2 space-y-6">
            <div>
              <Award className={`mb-4 ${themeStyles.text}`} size={28} />
              <h3 className="text-xl md:text-2xl font-bold mb-3">Turning Logic into Code</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                I am a Computer Science Engineering student with a strong foundation in Java, Object-Oriented Programming (OOP), and database management. Experienced in building clean, functional backend code for web applications and enterprise systems, I look to bridge the gap between user requirements and optimized data systems.
              </p>
            </div>
            <div className="flex flex-wrap gap-8 pt-4 border-t border-white/5 font-mono text-sm">
              <div>
                <span className="text-gray-500 block text-xs">ACADEMIC CGPA</span>
                <span className="text-white text-lg font-bold">8.88 / 10</span>
              </div>
              <div>
                <span className="text-gray-500 block text-xs">STUDENTS MENTORED</span>
                <span className="text-white text-lg font-bold">500+ Active</span>
              </div>
              <div>
                <span className="text-gray-500 block text-xs">INTERNSHIPS</span>
                <span className="text-white text-lg font-bold">2 Completed</span>
              </div>
            </div>
          </BentoCard>

          {/* Location / Status Card */}
          <BentoCard className="space-y-6">
            <div className="flex items-center justify-between">
              <MapPin className={`text-gray-500`} size={24} />
              <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full ${themeStyles.badge}`}>
                Remote OK
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-1">Location</h3>
              <p className="text-gray-400 font-light">Based in Jaipur, Rajasthan, India. Willing to relocate for select opportunities.</p>
            </div>
            {/* Visual representation of radar */}
            <div className="relative h-24 w-full bg-white/5 rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#1f2937_1px,transparent_1px)] bg-[size:10px_10px] opacity-30" />
              <div className="relative flex items-center justify-center">
                <span className="relative flex h-6 w-6">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-35 ${themeStyles.dot}`}></span>
                  <span className={`relative inline-flex rounded-full h-6 w-6 opacity-20 ${themeStyles.dot}`}></span>
                  <span className={`absolute top-1.5 left-1.5 inline-flex rounded-full h-3 w-3 ${themeStyles.dot}`}></span>
                </span>
              </div>
            </div>
          </BentoCard>

          {/* Experience Timeline Card (Spans 3 cols on md) */}
          <BentoCard className="md:col-span-3 space-y-6">
            <div className="flex items-center space-x-2">
              <Briefcase className={themeStyles.text} size={24} />
              <h3 className="text-xl font-bold">Professional Timeline</h3>
            </div>
            <div className="space-y-8 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-10 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full border border-darkBg bg-gray-800 flex items-center justify-center transition-all duration-300 group-hover:scale-125">
                    <div className="w-2 h-2 rounded-full bg-gray-500 group-hover:bg-white transition-colors" />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-white group-hover:text-gray-200 transition-colors">
                        {exp.role}
                      </h4>
                      <span className="text-gray-400 text-sm font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-gray-500 font-mono text-xs mt-1 md:mt-0">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Education Card */}
          <BentoCard className="md:col-span-3 flex-row md:items-center space-y-0 md:space-x-6">
            <div className={`p-4 rounded-xl bg-white/5 border border-white/5 self-start md:self-auto`}>
              <BookOpen className={themeStyles.text} size={28} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-lg">Education History</h4>
              <div className="mt-3 space-y-3.5 text-sm font-light text-gray-400">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <div>
                    <span className="text-white font-medium">B.Tech in Computer Science Engineering</span>
                    <span className="block text-xs text-gray-500">Poornima College of Engineering, RTU</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500">2023 – Present | CGPA: 8.88</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between border-t border-white/5 pt-2">
                  <div>
                    <span className="text-white font-medium">Senior Secondary (Class XII – CBSE)</span>
                    <span className="block text-xs text-gray-500">Cambridge Court High School, Jaipur</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500">Completed 2023 | 74.6%</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between border-t border-white/5 pt-2">
                  <div>
                    <span className="text-white font-medium">Secondary (Class X – CBSE)</span>
                    <span className="block text-xs text-gray-500">Cambridge Court High School, Jaipur</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500">Completed 2021 | 89.4%</span>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default AboutExperience;

import React from 'react';
import { ExternalLink, Folder } from 'lucide-react';

const Projects = ({ themeStyles }) => {
  const projects = [
    {
      title: 'Railway Document Management System (DMS)',
      description: 'Developed a backend system to manage project documents for North-Western Railways with version control and workflow automation. Designed database schema and CRUD operations.',
      tech: ['Java', 'JDBC', 'MySQL', 'Git'],
      github: 'https://github.com/IshitaJain24',
      live: 'https://github.com/IshitaJain24',
      initials: 'RD',
      gradient: 'from-purple-500/20 to-indigo-500/10',
    },
    {
      title: 'Leave Management System',
      description: 'Built a full-stack web application to manage employee leave requests and approvals. Implemented backend role-based access control and DB integration.',
      tech: ['Java', 'JSP', 'Servlets', 'MySQL'],
      github: 'https://github.com/IshitaJain24',
      live: 'https://github.com/IshitaJain24',
      initials: 'LM',
      gradient: 'from-emerald-500/20 to-teal-500/10',
    },
    {
      title: 'Artisan Haven: Marketplace Platform',
      description: 'Architected a full-stack e-commerce prototype for local Indian artisans, featuring dynamic product management and structured JSON data exchange.',
      tech: ['Python', 'Flask', 'Firebase', 'HTML/CSS'],
      github: 'https://github.com/IshitaJain24',
      live: 'https://github.com/IshitaJain24',
      initials: 'AH',
      gradient: 'from-cyan-500/20 to-blue-500/10',
    },
    {
      title: 'Government Schemes Recommendation System',
      description: 'Developed an AI-based system to recommend suitable government schemes based on user attributes (age, income) using machine learning techniques.',
      tech: ['Python', 'Machine Learning', 'Pandas'],
      github: 'https://github.com/IshitaJain24',
      live: 'https://github.com/IshitaJain24',
      initials: 'GR',
      gradient: 'from-orange-500/20 to-amber-500/10',
    },
    {
      title: 'Pothole Detection using AI',
      description: 'Formulated a computer vision model using OpenCV and Python to accurately detect potholes from road images to assist municipal maintenance.',
      tech: ['Python', 'Computer Vision', 'OpenCV'],
      github: 'https://github.com/IshitaJain24',
      live: 'https://github.com/IshitaJain24',
      initials: 'PD',
      gradient: 'from-rose-500/20 to-orange-500/10',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-darkBg text-white px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="mb-16 text-left">
          <span className={`text-xs font-mono uppercase tracking-widest ${themeStyles.text}`}>
            03 // Selected Creations
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2">
            Featured Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className={`glass-card flex flex-col justify-between group h-full ${themeStyles.glow} relative overflow-hidden`}
            >
              {/* Project Card Header Visual (Glowing Abstract Mesh) */}
              <div className={`relative h-48 w-full bg-gradient-to-br ${proj.gradient} border-b border-white/5 flex items-center justify-center overflow-hidden`}>
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-40 pointer-events-none" />
                <div className="absolute w-24 h-24 rounded-full bg-white/5 blur-xl group-hover:scale-125 transition-transform duration-700" />
                <span className="font-mono text-5xl font-bold tracking-widest opacity-30 select-none group-hover:scale-110 transition-transform duration-500 text-white">
                  {proj.initials}
                </span>
                
                {/* Folder icon overlay */}
                <div className="absolute top-4 left-4 p-2 rounded-lg bg-black/40 border border-white/5 text-gray-400 group-hover:text-white transition-colors duration-300">
                  <Folder size={18} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>

                {/* Tech Pills & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono bg-white/5 border border-white/5 px-2.5 py-0.5 rounded text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-400 hover:text-white flex items-center gap-1.5 text-xs font-mono transition-colors duration-300"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                      <span>Codebase</span>
                    </a>
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center gap-1 text-xs font-mono transition-colors duration-300 ${themeStyles.text}`}
                    >
                      <span>Live Site</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

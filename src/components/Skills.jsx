import { Cpu, Terminal, Database, CheckCircle2 } from 'lucide-react';

const Skills = ({ themeStyles }) => {
  const categories = [
    {
      title: 'Core Programming',
      icon: <Cpu className="text-gray-400 group-hover:text-white transition-colors" size={24} />,
      skills: ['Java', 'Python', 'OOP Concepts', 'Data Structures', 'Algorithms', 'DBMS Concepts'],
    },
    {
      title: 'Backend Development',
      icon: <Terminal className="text-gray-400 group-hover:text-white transition-colors" size={24} />,
      skills: ['Spring Boot', 'Servlets', 'JSP', 'REST APIs', 'JDBC', 'Application Logic'],
    },
    {
      title: 'Databases & Tools',
      icon: <Database className="text-gray-400 group-hover:text-white transition-colors" size={24} />,
      skills: ['MySQL', 'MongoDB', 'Firebase', 'Git & GitHub', 'Maven', 'Apache Tomcat'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-darkBg text-white px-6 relative">
      {/* Background Accent Glow */}
      <div className={`absolute w-[300px] h-[300px] rounded-full blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none ${themeStyles.bg}`} />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <span className={`text-xs font-mono uppercase tracking-widest ${themeStyles.text}`}>
            02 // Tech Stack & Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-2">
            Skills & Capabilities
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, catIdx) => (
            <div
              key={catIdx}
              className={`glass-card p-6 flex flex-col justify-between group ${themeStyles.glow} relative overflow-hidden`}
            >
              {/* Top Row */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">{cat.title}</h3>
                </div>
                <div className="h-[1px] w-full bg-white/5 group-hover:bg-white/10 transition-colors" />
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/5 rounded-full px-3 py-1.5 hover:bg-white/10 hover:border-white/15 transition-all duration-300 text-sm font-light text-gray-300 cursor-default"
                  >
                    <CheckCircle2 size={12} className={themeStyles.text} />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

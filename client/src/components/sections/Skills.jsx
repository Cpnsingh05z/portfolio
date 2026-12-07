import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Tilt3D from '../ui/Tilt3D';

// Inline SVGs for icons not available on Simple Icons CDN with correct branding
const EXPRESS_SVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.858c-.013-.383-.013-.653-.013-.826zm1.12-.228c-.005.063 3.461.013 5.57.013 3.043 0 5.303-.007 5.303-.007-.051-3.18-2.18-5.303-5.136-5.202-3.015.103-5.734 2.417-5.737 5.196z" fill="#ffffff"/>
  </svg>
);

const JAVA_SVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639" fill="#ED8B00"/>
  </svg>
);

const JWT_SVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.616 1.68 6.48-1.08-1.08-3.216zM21.52 13.32l-6.48-1.08-2.616 1.68 1.8 2.496 6.376-1.896zm-6.216 3.096l-2.904-.96v3.072l3.816 5.136 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6-1.224l-2.904.96-3.816 5.136 2.928 2.136 3.792-5.16zm-2.904-.96L4.68 13.68l-6.48 1.08 1.08 3.216 6.376-1.896zm-2.616-3.072l2.616-1.68-1.8-2.496-6.376 1.896 1.08 3.216zm2.616-1.68l2.904.96V8.496L8.4 3.36 5.472 5.496z" fill="#FB015B"/>
  </svg>
);

const DSA_SVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="#a78bfa"/>
  </svg>
);

const REST_SVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 17.93V18a1 1 0 0 0-2 0v1.93A8 8 0 0 1 4.07 13H6a1 1 0 0 0 0-2H4.07A8 8 0 0 1 11 4.07V6a1 1 0 0 0 2 0V4.07A8 8 0 0 1 19.93 11H18a1 1 0 0 0 0 2h1.93A8 8 0 0 1 13 19.93z" fill="#60a5fa"/>
  </svg>
);

const ICON_COMPONENTS = {
  'Express.js': EXPRESS_SVG,
  Java: JAVA_SVG,
  'JWT Auth': JWT_SVG,
  'REST APIs': REST_SVG,
  'Data Structures & Algorithms': DSA_SVG,
};

const skillCategories = [
  {
    category: 'Frontend',
    accent: 'text-blue-400',
    border: 'border-blue-500/20',
    color: 'from-blue-500/10 to-cyan-500/10',
    skills: [
      { name: 'HTML5',        cdnSlug: 'html5',        hex: 'E34F26' },
      { name: 'CSS3',         cdnSlug: 'css',          hex: '1572B6' },
      { name: 'JavaScript',   cdnSlug: 'javascript',   hex: 'F7DF1E' },
      { name: 'React.js',     cdnSlug: 'react',        hex: '61DAFB' },
      { name: 'Tailwind CSS', cdnSlug: 'tailwindcss',  hex: '06B6D4' },
    ],
  },
  {
    category: 'Backend',
    accent: 'text-green-400',
    border: 'border-green-500/20',
    color: 'from-green-500/10 to-emerald-500/10',
    skills: [
      { name: 'Node.js',    cdnSlug: 'nodedotjs', hex: '5FA04E' },
      { name: 'Express.js', cdnSlug: null,         hex: null },
      { name: 'REST APIs',  cdnSlug: null,         hex: null },
      { name: 'JWT Auth',   cdnSlug: null,         hex: null },
    ],
  },
  {
    category: 'Database',
    accent: 'text-purple-400',
    border: 'border-purple-500/20',
    color: 'from-purple-500/10 to-violet-500/10',
    skills: [
      { name: 'MongoDB', cdnSlug: 'mongodb', hex: '47A248' },
    ],
  },
  {
    category: 'Programming & DSA',
    accent: 'text-yellow-400',
    border: 'border-yellow-500/20',
    color: 'from-yellow-500/10 to-orange-500/10',
    skills: [
      { name: 'Java',                           cdnSlug: null, hex: null },
      { name: 'Data Structures & Algorithms',    cdnSlug: null, hex: null },
    ],
  },
];

const toolsCategory = {
  category: 'Developer Tools & Productivity',
  accent: 'text-orange-400',
  border: 'border-orange-500/20',
  color: 'from-orange-500/10 to-amber-500/10',
  skills: [
    { name: 'Git',           cdnSlug: 'git',              hex: 'F05032' },
    { name: 'GitHub',        cdnSlug: 'github',           hex: 'ffffff' },
    { name: 'VS Code',       cdnSlug: 'visualstudiocode', hex: '007ACC' },
    { name: 'Thunder Client',cdnSlug: 'thunderclient',    hex: '7B44F2' },
    { name: 'Postman',       cdnSlug: 'postman',          hex: 'FF6C37' },
    { name: 'IntelliJ IDEA', cdnSlug: 'intellijidea',     hex: 'FE315D' },
    { name: 'Vite',          cdnSlug: 'vite',             hex: '646CFF' },
    { name: 'npm',           cdnSlug: 'npm',              hex: 'CB3837' },
    { name: 'Excel',         cdnSlug: 'microsoftexcel',   hex: '217346' },
    { name: 'Canva',         cdnSlug: 'canva',            hex: '00C4CC' },
  ],
};

const familiarWith = ['Socket.IO', 'Cloudinary', 'Multer', 'Zustand'];

function BrandIcon({ cdnSlug, hex, name, size = 18 }) {
  const InlineIcon = ICON_COMPONENTS[name];
  if (InlineIcon) return <InlineIcon />;
  if (!cdnSlug) return null;
  return (
    <img
      src={`https://cdn.simpleicons.org/${cdnSlug}/${hex}`}
      alt={name}
      width={size}
      height={size}
      style={{ minWidth: size }}
      onError={(e) => { e.target.style.display = 'none'; }}
    />
  );
}

function SkillRow({ name, cdnSlug, hex, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center gap-2.5 py-1.5"
    >
      <BrandIcon cdnSlug={cdnSlug} hex={hex} name={name} size={18} />
      <span className="text-slate-300 text-sm font-medium">{name}</span>
    </motion.div>
  );
}

function ToolBadge({ name, cdnSlug, hex, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -2, scale: 1.04 }}
      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-default"
    >
      <BrandIcon cdnSlug={cdnSlug} hex={hex} name={name} size={16} />
      <span className="text-slate-300 text-sm font-medium whitespace-nowrap">{name}</span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section id="skills" className="section-padding relative overflow-hidden border-t border-white/[0.06]">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">02 // What I Know</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-zinc-300 rounded-full mx-auto mt-4" />
          <p className="text-zinc-400 text-sm mt-4">Technologies I use to build applications</p>
        </motion.div>

        {/* Top 4 category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="h-full"
            >
              <Tilt3D maxTilt={7} scale={1.02} className="rounded-2xl">
                <div className={`h-full glass-card rounded-2xl p-5 border ${cat.border} bg-gradient-to-br ${cat.color} preserve-3d`}>
                  <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${cat.accent} depth-20`}>
                    {cat.category}
                  </h3>
                  <div className="flex flex-col divide-y divide-white/5 depth-10">
                    {cat.skills.map((skill, skillIdx) => (
                      <SkillRow
                        key={skill.name}
                        {...skill}
                        delay={catIdx * 0.1 + skillIdx * 0.05}
                      />
                    ))}
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          ))}
        </div>

        {/* Tools full-width card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-5"
        >
          <Tilt3D maxTilt={4} scale={1.01} className="rounded-2xl">
            <div className={`glass-card rounded-2xl p-6 border ${toolsCategory.border} bg-gradient-to-br ${toolsCategory.color} preserve-3d`}>
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-5 ${toolsCategory.accent} depth-20`}>
                {toolsCategory.category}
              </h3>
              <div className="flex flex-wrap gap-2 depth-10">
                {toolsCategory.skills.map((skill, i) => (
                  <ToolBadge key={skill.name} {...skill} delay={0.4 + i * 0.04} />
                ))}
              </div>
            </div>
          </Tilt3D>
        </motion.div>

        {/* Also Familiar With */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-card rounded-2xl p-6 border border-white/[0.06]"
        >
          <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-slate-400">
            Also Familiar With
          </h3>
          <div className="flex flex-wrap gap-2">
            {familiarWith.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs font-medium hover:text-white hover:border-sky-400/40 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

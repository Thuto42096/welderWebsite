import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CTABanner from '../components/sections/CTABanner';
import SectionHeader from '../components/ui/SectionHeader';

const CATEGORIES = ['All', 'Gate Fabrication', 'Burglar Bars', 'Carport', 'Structural', 'Custom Work'];

const PROJECTS = [
  { id: 1, title: 'Sliding Steel Gate', category: 'Gate Fabrication', desc: 'Heavy-duty sliding gate with automated motor-ready design.', size: 'large', icon: '🚪', bg: 'from-zinc-800 via-zinc-700 to-zinc-800' },
  { id: 2, title: 'Ornamental Swing Gate', category: 'Gate Fabrication', desc: 'Decorative swing gate with powder-coat finish.', size: 'small', icon: '🔩', bg: 'from-zinc-900 to-zinc-700' },
  { id: 3, title: 'Diamond Burglar Bars', category: 'Burglar Bars', desc: 'Diamond pattern bars powder-coated in matte black.', size: 'small', icon: '🔒', bg: 'from-zinc-800 to-zinc-900' },
  { id: 4, title: 'Double Steel Carport', category: 'Carport', desc: 'Double-bay carport with IBR roofing and galvanized frame.', size: 'large', icon: '🚗', bg: 'from-zinc-700 via-zinc-800 to-zinc-900' },
  { id: 5, title: 'Structural Building Frame', category: 'Structural', desc: 'Commercial building steel frame welded on-site.', size: 'small', icon: '🏗️', bg: 'from-zinc-900 to-zinc-800' },
  { id: 6, title: 'Custom Braai Stand', category: 'Custom Work', desc: 'Freestanding braai stand with wood holder, custom size.', size: 'small', icon: '🔥', bg: 'from-zinc-800 to-zinc-700' },
  { id: 7, title: 'Staircase Railings', category: 'Custom Work', desc: 'Modern flat-bar staircase railing for residential home.', size: 'large', icon: '⚙️', bg: 'from-zinc-700 to-zinc-900' },
  { id: 8, title: 'Security Door Frame', category: 'Burglar Bars', desc: 'Heavy-gauge security door with internal lock bars.', size: 'small', icon: '🛡️', bg: 'from-zinc-900 via-zinc-800 to-zinc-700' },
  { id: 9, title: 'Industrial Steel Shelving', category: 'Structural', desc: 'Heavy-duty warehouse steel shelving system.', size: 'small', icon: '📦', bg: 'from-zinc-800 to-zinc-900' },
  { id: 10, title: 'Single Carport', category: 'Carport', desc: 'Single-bay carport, Chromadek roofing, Roodepoort.', size: 'small', icon: '🚙', bg: 'from-zinc-700 to-zinc-800' },
  { id: 11, title: 'Driveway Gate Repair', category: 'Gate Fabrication', desc: 'Full restoration of damaged sliding gate, Soweto.', size: 'small', icon: '🔧', bg: 'from-zinc-900 to-zinc-700' },
  { id: 12, title: 'Custom Garden Furniture', category: 'Custom Work', desc: 'Steel garden bench and table set, powder-coated grey.', size: 'large', icon: '🌿', bg: 'from-zinc-800 via-zinc-700 to-zinc-800' },
];

function ProjectCard({ project, onClick, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      onClick={() => onClick(project)}
      className={`group relative rounded-xl overflow-hidden cursor-pointer border border-zinc-700 hover:border-orange-500 transition-all duration-300
        ${project.size === 'large' ? 'row-span-2' : 'row-span-1'}
        aspect-square`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.bg}`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-6xl opacity-15 group-hover:opacity-30 transition-opacity duration-300 group-hover:scale-110 transform">{project.icon}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-wider mb-1">{project.category}</span>
        <h3 className="text-white font-black text-base" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{project.title}</h3>
        <p className="text-gray-400 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.desc}</p>
      </div>
      <div className="absolute top-3 right-3">
        <div className="w-8 h-8 rounded-full bg-orange-500/0 group-hover:bg-orange-500/20 border border-transparent group-hover:border-orange-500/50 flex items-center justify-center transition-all duration-300">
          <span className="text-orange-400 text-sm opacity-0 group-hover:opacity-100">↗</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 metal-bg overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">Portfolio</span>
            <h1 className="section-heading text-5xl md:text-7xl mb-4">Our Projects</h1>
            <span className="block w-20 h-1 bg-orange-500 mx-auto mb-6" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of our welding and fabrication work across Johannesburg. Every project is built to last.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-zinc-950 border-b border-zinc-800 sticky top-16 md:top-20 z-20 backdrop-blur-sm bg-zinc-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200
                  ${active === cat ? 'bg-orange-500 text-white' : 'bg-zinc-800 text-gray-400 hover:text-white hover:bg-zinc-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} onClick={setSelected} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-zinc-950/95 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-md w-full p-8 relative"
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
              <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${selected.bg} flex items-center justify-center text-5xl mb-6 mx-auto`}>
                {selected.icon}
              </div>
              <span className="block text-orange-500 text-xs font-bold uppercase tracking-wider text-center mb-2">{selected.category}</span>
              <h2 className="text-white text-3xl font-black text-center mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{selected.title}</h2>
              <p className="text-gray-400 text-center text-sm leading-relaxed mb-6">{selected.desc}</p>
              <a
                href={`https://wa.me/${encodeURIComponent('27000000000')}?text=${encodeURIComponent(`Hi Karabo, I saw your ${selected.title} project and I'd like a similar one. Can I get a quote?`)}`}
                target="_blank" rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                💬 Quote a Similar Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTABanner title="Love What You See?" subtitle="Let's build your project. Get a free quote on WhatsApp in minutes." />
    </>
  );
}


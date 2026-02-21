import { motion } from 'framer-motion';
import CTABanner from '../components/sections/CTABanner';
import SectionHeader from '../components/ui/SectionHeader';
import { BUSINESS, STATS, WHATSAPP_URL } from '../data/siteData';

const VALUES = [
  { icon: '🎯', title: 'Precision', desc: 'Every weld is clean, measured and built to spec.' },
  { icon: '🤝', title: 'Integrity', desc: 'Honest pricing, honest communication, every time.' },
  { icon: '⚡', title: 'Speed', desc: 'Quick turnaround without compromising quality.' },
  { icon: '🛡️', title: 'Reliability', desc: 'Show up when we say we will. Every time.' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 metal-bg overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">Our Story</span>
            <h1 className="section-heading text-5xl md:text-7xl mb-4">About Karabo M</h1>
            <span className="block w-20 h-1 bg-orange-500 mx-auto mb-6" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Built on a foundation of hard work, skill, and a commitment to quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Avatar / Visual */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 aspect-square max-w-sm mx-auto">
                {/* Visual representation */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                  <div className="w-32 h-32 rounded-full bg-orange-500/20 border-4 border-orange-500/30 flex items-center justify-center">
                    <span className="text-6xl font-black text-orange-500" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>KM</span>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-black text-2xl" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>Karabo M</p>
                    <p className="text-orange-500 text-sm font-bold tracking-wider">Master Welder</p>
                    <p className="text-gray-500 text-xs mt-1">📍 Johannesburg, SA</p>
                  </div>
                </div>
                {/* Decorative corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-orange-500/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-orange-500/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-orange-500/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-orange-500/40" />
              </div>
              {/* Stats overlay */}
              <div className="absolute -bottom-6 -right-4 bg-orange-500 rounded-xl p-4 shadow-xl">
                <p className="text-white font-black text-3xl leading-none" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>10+</p>
                <p className="text-orange-100 text-xs font-bold">Years Experience</p>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-3 block">The Man Behind the Welds</span>
              <h2 className="section-heading text-4xl md:text-5xl mb-2">Karabo M</h2>
              <span className="block w-16 h-1 bg-orange-500 mt-3 mb-6" />
              <div className="space-y-4 text-gray-300 text-base leading-relaxed">
                <p>
                  Karabo M is a professional welder and metal fabricator based in Johannesburg with over
                  <strong className="text-white"> 10 years of hands-on experience</strong> in the trade.
                  Starting from humble beginnings, Karabo built his reputation weld by weld — delivering
                  quality work at fair prices across the city.
                </p>
                <p>
                  From custom sliding gates in Sandton to security upgrades in Soweto, Karabo brings the
                  same level of dedication and skill to every project. He works across all types of welding —
                  MIG, TIG, arc — handling mild steel, stainless, and galvanised materials.
                </p>
                <p>
                  <strong className="text-white">Reliability and quality</strong> are what set Karabo apart.
                  He shows up, he does the job right, and he doesn't leave until you're satisfied.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  💬 Chat with Karabo
                </a>
                <a href={`tel:${BUSINESS.phone}`} className="btn-outline">
                  📞 Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 metal-bg border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-black text-gradient-orange mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{stat.value}</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Core Values" title="How We Work" centered />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card-dark text-center"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 metal-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Coverage" title="Areas We Serve" subtitle="We cover all major areas around Johannesburg and can travel further on request." />
          <div className="mt-10 flex flex-wrap gap-3">
            {BUSINESS.serviceAreas.map(area => (
              <motion.span
                key={area}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-zinc-800 border border-zinc-700 hover:border-orange-500 text-gray-300 hover:text-orange-400 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              >
                📍 {area}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title="Let's Work Together" subtitle="Reach out via WhatsApp for a free quote. We're always ready to help." />
    </>
  );
}


import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import StatsBar from '../components/sections/StatsBar';
import CTABanner from '../components/sections/CTABanner';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/ui/ServiceCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { SERVICES, TESTIMONIALS, WHATSAPP_URL } from '../data/siteData';

// Mock project images using gradient placeholders
const FEATURED_PROJECTS = [
  { id: 1, title: 'Sliding Driveway Gate', category: 'Gate Fabrication', color: 'from-zinc-800 to-zinc-700' },
  { id: 2, title: 'Double Steel Carport', category: 'Carport Welding', color: 'from-zinc-900 to-zinc-800' },
  { id: 3, title: 'Security Burglar Bars', category: 'Burglar Bars', color: 'from-zinc-800 to-zinc-600' },
  { id: 4, title: 'Custom Braai Stand', category: 'Custom Metal Work', color: 'from-zinc-700 to-zinc-800' },
  { id: 5, title: 'Steel Staircase Railing', category: 'Custom Metal Work', color: 'from-zinc-900 to-zinc-700' },
  { id: 6, title: 'Structural Steel Frame', category: 'Structural Welding', color: 'from-zinc-800 to-zinc-900' },
];

function ProjectThumb({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className={`group relative aspect-square bg-gradient-to-br ${project.color} rounded-xl overflow-hidden cursor-pointer border border-zinc-700 hover:border-orange-500 transition-all duration-300`}
    >
      {/* Welding spark effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-5xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">⚙️</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
        <p className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-0.5">{project.category}</p>
        <p className="text-white font-bold text-sm">{project.title}</p>
      </div>
      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-orange-500/0 group-hover:bg-orange-500/20 border border-orange-500/0 group-hover:border-orange-500/50 flex items-center justify-center transition-all duration-300">
        <span className="text-orange-500 text-xs opacity-0 group-hover:opacity-100">+</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />

      {/* Services Overview */}
      <section className="py-24 metal-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="What We Do"
              title="Our Welding Services"
              subtitle="From residential gates to structural steel — precision welding for every project."
            />
            <Link to="/services" className="btn-outline text-sm py-2.5 px-6 whitespace-nowrap self-start md:self-auto">
              All Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Free Quote. Fast Response."
        subtitle="Send us a WhatsApp message and get a quote within hours. No obligation."
      />

      {/* Featured Projects */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="Our Work"
              title="Recent Projects"
              subtitle="Quality craftsmanship on every job — big or small."
            />
            <Link to="/projects" className="btn-outline text-sm py-2.5 px-6 whitespace-nowrap self-start md:self-auto">
              View All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {FEATURED_PROJECTS.map((project, i) => (
              <ProjectThumb key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 metal-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <SectionHeader
              eyebrow="Client Reviews"
              title="What Our Clients Say"
              subtitle="Real feedback from real customers across Johannesburg."
              centered
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABanner
        title="Let's Build Something Together"
        subtitle="Reliable & affordable welding services throughout Johannesburg. Tap below for an instant quote."
      />
    </>
  );
}


import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/ui/ServiceCard';
import CTABanner from '../components/sections/CTABanner';
import { SERVICES } from '../data/siteData';

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 metal-bg overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">
              What We Offer
            </span>
            <h1 className="section-heading text-5xl md:text-7xl mb-4">Our Services</h1>
            <span className="block w-20 h-1 bg-orange-500 mx-auto mb-6" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Professional welding and metal fabrication across Johannesburg.
              Every job is done with precision, quality materials, and a satisfaction guarantee.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 metal-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="The Karabo Difference"
            subtitle="Quality you can see and feel in every weld."
            centered
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Precision Welding', desc: 'Every weld is clean, strong, and built to last. We don\'t cut corners.' },
              { icon: '💰', title: 'Competitive Pricing', desc: 'Fair, transparent pricing with free quotes. No hidden costs.' },
              { icon: '⚡', title: 'Fast Turnaround', desc: 'Most jobs completed on schedule. Emergency repairs available.' },
              { icon: '📍', title: 'Mobile Service', desc: 'We come to you anywhere in Johannesburg and surrounding areas.' },
              { icon: '🛡️', title: 'Guaranteed Quality', desc: 'We stand behind every project. Not happy? We make it right.' },
              { icon: '💬', title: 'WhatsApp Ready', desc: 'Get quotes, updates, and communication fast via WhatsApp.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card-dark text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready for a Free Quote?"
        subtitle="Tap the button below to chat on WhatsApp. We'll get back to you fast."
      />
    </>
  );
}


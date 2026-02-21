import { motion } from 'framer-motion';
import { BUSINESS, WHATSAPP_URL, SERVICES } from '../data/siteData';

function ContactCard({ icon, title, value, href, subtext }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-dark hover:scale-105 transition-transform duration-300 text-center"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</h3>
      <p className="text-white font-black text-lg" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{value}</p>
      {subtext && <p className="text-gray-500 text-xs mt-1">{subtext}</p>}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return content;
}

export default function Contact() {
  const services = SERVICES.map(s => s.title);

  const buildWhatsAppLink = (service) => {
    const msg = encodeURIComponent(`Hi Karabo, I found your welding website and I'm interested in your ${service} service. Can I get a quote please?`);
    return `https://wa.me/${BUSINESS.whatsapp}?text=${msg}`;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 metal-bg overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">Get in Touch</span>
            <h1 className="section-heading text-5xl md:text-7xl mb-4">Contact Us</h1>
            <span className="block w-20 h-1 bg-orange-500 mx-auto mb-6" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The fastest way to reach us is WhatsApp. We respond quickly and provide free quotes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <ContactCard
              icon="💬"
              title="WhatsApp (Fastest)"
              value="Chat Now"
              href={WHATSAPP_URL}
              subtext="Pre-filled message ready to send"
            />
            <ContactCard
              icon="📞"
              title="Phone"
              value={BUSINESS.phone}
              href={`tel:${BUSINESS.phone}`}
              subtext="Tap to call on mobile"
            />
            <ContactCard
              icon="✉️"
              title="Email"
              value={BUSINESS.email}
              href={`mailto:${BUSINESS.email}`}
              subtext="For detailed enquiries"
            />
          </div>

          {/* Main CTA Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-2xl p-8 md:p-12 mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="section-heading text-3xl md:text-5xl mb-3">Get Your Free Quote</h2>
              <p className="text-gray-400">Select a service below and we'll open WhatsApp with a pre-filled message for you.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {services.map(service => (
                <a
                  key={service}
                  href={buildWhatsAppLink(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-zinc-800 hover:bg-orange-500/20 border border-zinc-700 hover:border-orange-500 text-gray-300 hover:text-orange-400 rounded-xl px-3 py-3 text-sm font-semibold text-center transition-all duration-200"
                >
                  {service}
                </a>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base py-4 px-8 justify-center"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Get a Quote on WhatsApp
              </a>
              <a href={`tel:${BUSINESS.phone}`} className="btn-outline text-base py-4 px-8 justify-center">
                📞 Call {BUSINESS.phone}
              </a>
            </div>
          </motion.div>

          {/* Service Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-white font-black text-2xl mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
              📍 Service Area
            </h3>
            <p className="text-gray-400 text-sm mb-4">We operate throughout Johannesburg and surrounding areas. Mobile service available.</p>
            <div className="flex flex-wrap gap-2">
              {BUSINESS.serviceAreas.map(area => (
                <span key={area} className="bg-zinc-800 text-gray-300 px-3 py-1 rounded-full text-xs font-semibold border border-zinc-700">
                  {area}
                </span>
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-4">📌 Based in Johannesburg, South Africa · Travelling to Pretoria and East Rand on request</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}


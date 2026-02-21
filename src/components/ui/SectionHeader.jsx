import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, subtitle, centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={centered ? 'text-center' : ''}
    >
      {eyebrow && (
        <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="section-heading">{title}</h2>
      <span className={`block w-16 h-1 bg-orange-500 mt-3 mb-4 ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`section-subheading ${centered ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </motion.div>
  );
}


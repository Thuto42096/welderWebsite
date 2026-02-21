import { motion } from 'framer-motion';
import { STATS } from '../../data/siteData';

export default function StatsBar() {
  return (
    <section className="border-y border-zinc-800 bg-zinc-900/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <p
                className="text-3xl md:text-4xl font-black text-gradient-orange mb-1"
                style={{ fontFamily: 'Barlow Condensed, Impact, sans-serif' }}
              >
                {stat.value}
              </p>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


import { motion } from 'framer-motion';

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-dark flex flex-col gap-4"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="text-orange-500 text-lg">★</span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-300 text-sm leading-relaxed flex-1 italic">
        "{testimonial.text}"
      </p>

      {/* Service tag */}
      <span className="inline-block text-xs font-bold text-orange-500 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full w-fit">
        {testimonial.service}
      </span>

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-zinc-700 pt-4">
        <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-500 font-black text-sm" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-white font-bold text-sm">{testimonial.name}</p>
          <p className="text-gray-500 text-xs">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}


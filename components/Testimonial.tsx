'use client';
import { motion } from 'framer-motion';

export default function Testimonial({ quote, author }: { quote: string; author: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-8 md:p-12 bg-white/60 shadow-sm">
      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-3xl md:text-4xl leading-snug"
      >
        “{quote}”
      </motion.blockquote>
      <p className="mt-4 text-sm text-neutral-600">— {author}</p>
    </div>
  );
}

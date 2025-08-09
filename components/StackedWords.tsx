'use client';
import { motion } from 'framer-motion';

export default function StackedWords({ words }: { words: string[] }) {
  return (
    <div className="py-20 md:py-28 text-center">
      <div className="inline-flex flex-col">
        {words.map((w, i) => (
          <motion.span
            key={w + i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="font-display text-6xl md:text-8xl leading-none"
          >
            {w}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function EditorialSection({ image, heading, copy, flip = false }: {
  image: string; heading: string; copy: string; flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className={`grid md:grid-cols-2 gap-10 items-center ${flip ? 'md:grid-flow-dense' : ''}`}>
      <motion.div style={{ y }} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 shadow">
        <Image src={image} alt="" fill />
      </motion.div>
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl"
        >
          {heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="prose-p mt-3"
        >
          {copy}
        </motion.p>
      </div>
    </div>
  );
}

'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="container-edge pt-16 md:pt-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-6xl leading-tight tracking-tight"
          >
            Hand‑painted stationery for modern celebrations.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="prose-p mt-4"
          >
            Bespoke watercolour invitations and day‑of details crafted with care in Sydney—made to be kept and cherished.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 flex gap-3"
          >
            <a className="btn" href="#work">See work</a>
            <a className="btn" href="/enquire">Enquire</a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 shadow"
        >
          <Image src="/images/hero.svg" alt="Watercolour details" fill priority />
        </motion.div>
      </div>
    </section>
  );
}

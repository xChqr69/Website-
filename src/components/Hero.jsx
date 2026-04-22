import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-4xl px-6 pt-20 text-center"
    >
      <div className="inline-flex items-center rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-sm text-brand-700">
        Smart comparison engine
      </div>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-neutral-900 md:text-6xl">
        Find the Best Price Instantly
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600">
        Compare across platforms and save money effortlessly.
      </p>
    </motion.section>
  );
}

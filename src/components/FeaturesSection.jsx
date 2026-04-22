import { motion } from 'framer-motion';
import { BarChart3, History, Link2, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Link2,
    title: 'Universal URL Detection',
    text: 'Paste links from Amazon, Flipkart, Myntra and other supported stores to auto-detect source platform.'
  },
  {
    icon: BarChart3,
    title: 'Smart Price Comparison',
    text: 'Structured comparison cards show product ratings, current prices, and exact savings differences.'
  },
  {
    icon: History,
    title: 'Recent & Historical Context',
    text: 'See your recent searches and optional history trends to decide the right time to buy.'
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Redirects',
    text: 'Go directly to the lowest-price listing with safe outbound links and confidence indicators.'
  }
];

export default function FeaturesSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mt-16 max-w-6xl px-6 pb-20"
    >
      <h2 className="text-center text-3xl font-semibold text-neutral-900">Built for fast, confident buying decisions</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {features.map((feature, idx) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.35 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-soft"
          >
            <feature.icon className="h-6 w-6 text-brand-600" />
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">{feature.title}</h3>
            <p className="mt-2 text-neutral-600">{feature.text}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Star, BadgeDollarSign } from 'lucide-react';
import SkeletonCard from './SkeletonCard';

const container = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.1,
      ease: [0.22, 1, 0.36, 1],
      duration: 0.35
    }
  }
};

const card = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 }
};

export default function ResultsSection({ loading, results }) {
  return (
    <section className="mx-auto mt-12 max-w-6xl px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-neutral-900">Comparison Results</h2>
        <p className="text-sm text-neutral-500">Real-time simulated demo data</p>
      </div>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {[...Array(3)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="results"
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-5 md:grid-cols-3"
          >
            {results.entries.map((entry, index) => {
              const savings = entry.price - results.best.price;
              const isBest = entry.price === results.best.price;
              return (
                <motion.article
                  variants={card}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  key={entry.platform}
                  className={`rounded-2xl border bg-white p-5 shadow-soft transition-shadow hover:shadow-lift ${
                    isBest ? 'border-accent-500' : 'border-neutral-200'
                  }`}
                >
                  <img src={results.image} alt={results.title} className="h-36 w-full rounded-xl object-cover" />
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <h3 className="font-medium text-neutral-800">{entry.platform}</h3>
                    {isBest && (
                      <motion.span
                        animate={{ boxShadow: ['0 0 0 0 rgba(22,163,74,0.25)', '0 0 0 8px rgba(22,163,74,0)'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="rounded-full bg-accent-500 px-2 py-1 text-xs font-semibold text-white"
                      >
                        Best Deal
                      </motion.span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-neutral-500 line-clamp-2">{results.title}</p>
                  <div className="mt-4 flex items-center gap-1 text-amber-500">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <span className="text-sm text-neutral-600">{entry.rating}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-2xl font-semibold text-neutral-900">₹{entry.price.toLocaleString('en-IN')}</p>
                    {index !== 0 && !isBest && (
                      <p className="text-sm text-rose-500">+₹{savings.toLocaleString('en-IN')}</p>
                    )}
                    {isBest && (
                      <p className="inline-flex items-center gap-1 text-sm font-medium text-accent-600">
                        <BadgeDollarSign className="h-4 w-4" />
                        Lowest price
                      </p>
                    )}
                  </div>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-100 py-2.5 font-medium text-neutral-700 transition-all duration-200 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                  >
                    View Deal <ExternalLink className="h-4 w-4" />
                  </motion.a>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

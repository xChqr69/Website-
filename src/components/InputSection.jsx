import { Loader2, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InputSection({ value, setValue, onCompare, loading, error, recentSearches }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-12 max-w-4xl px-6"
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
        <label htmlFor="url-input" className="text-sm font-medium text-neutral-600">
          Paste one or multiple product links (comma or new line separated)
        </label>
        <div className="mt-4 flex flex-col gap-4 md:flex-row">
          <motion.div whileFocus={{ scale: 1.01 }} className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-neutral-400" />
            <textarea
              id="url-input"
              rows={3}
              placeholder="https://www.amazon.in/..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={loading}
              className="w-full resize-none rounded-2xl border border-neutral-200 bg-neutral-50 py-3 pl-12 pr-4 text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-brand-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(79,70,229,0.12)]"
            />
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCompare}
            disabled={loading}
            className="inline-flex min-w-44 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-80"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {loading ? 'Comparing...' : 'Compare Prices'}
          </motion.button>
        </div>
        {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
          <span>Recent:</span>
          {recentSearches.map((item) => (
            <button
              key={item}
              onClick={() => setValue(item)}
              className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 transition-colors hover:bg-neutral-200"
            >
              {new URL(item).hostname}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import FeaturesSection from './components/FeaturesSection';
import { demoComparisons, recentSearches } from './data/demoResults';

const detectDomain = (url) => {
  try {
    const domain = new URL(url.trim()).hostname.replace('www.', '');
    return domain;
  } catch {
    return null;
  }
};

const createResult = (domain) => {
  const source = demoComparisons[domain] || demoComparisons.default;
  const sorted = [...source.entries].sort((a, b) => a.price - b.price);
  return {
    ...source,
    entries: sorted,
    best: sorted[0]
  };
};

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(() => createResult('amazon.in'));

  const placeholders = useMemo(
    () => ['amazon.in', 'flipkart.com', 'myntra.com', 'nykaa.com', 'ajio.com'],
    []
  );

  const handleCompare = async () => {
    const links = input
      .split(/[\n,]/)
      .map((v) => v.trim())
      .filter(Boolean);

    if (!links.length) {
      setError('Please paste at least one valid product URL to compare.');
      return;
    }

    const domains = links.map(detectDomain).filter(Boolean);
    if (!domains.length) {
      setError('We could not detect any valid URL. Please check your links and try again.');
      return;
    }

    setError('');
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1400));

    setResults(createResult(domains[0]));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-brand-50/70 to-transparent" />
      <main className="relative">
        <Hero />
        <InputSection
          value={input}
          setValue={setInput}
          onCompare={handleCompare}
          loading={loading}
          error={error}
          recentSearches={recentSearches}
        />

        <motion.p
          key={placeholders.join('-')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-4 max-w-4xl px-6 text-sm text-neutral-500"
        >
          Supported platforms include {placeholders.join(', ')} and more.
        </motion.p>

        <ResultsSection loading={loading} results={results} />
        <FeaturesSection />
      </main>
      <footer className="border-t border-neutral-200 bg-white/90 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} PriceReducer · Compare smarter, save better.
      </footer>
    </div>
  );
}

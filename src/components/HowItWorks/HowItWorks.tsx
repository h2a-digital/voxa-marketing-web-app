'use client';

import { motion } from 'framer-motion';
import { how } from '@/content/how';

export function HowItWorks() {
  const largeGridClass =
    how.length === 1
      ? 'lg:grid-cols-1 lg:max-w-xl'
      : how.length === 2
        ? 'lg:grid-cols-2 lg:max-w-4xl'
        : how.length === 3
          ? 'lg:grid-cols-3 lg:max-w-6xl'
          : 'lg:grid-cols-4';

  return (
    <section id="how-it-works" className="bg-gradient-to-b from-[#F5F3FF] to-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="mb-4 text-5xl">🧭</div>
          <h2 className="mb-4 text-4xl font-black text-gray-900 md:text-5xl">How Voxa Works</h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            From written content to polished audio in a few quick steps.
          </p>
        </motion.div>

        <div className={`mx-auto grid gap-8 md:grid-cols-2 ${largeGridClass}`}>
          {how.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="h-full rounded-3xl border border-[#E9E5F5] bg-white p-8 shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B5CF6] text-2xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="leading-relaxed text-gray-600">{step.description}</p>
              </div>

              {index < how.length - 1 && (
                <div className="absolute top-14 left-full -z-10 hidden h-0.5 w-full bg-[#E9E5F5] lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

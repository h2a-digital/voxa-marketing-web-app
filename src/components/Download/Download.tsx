'use client';

import { motion } from 'framer-motion';
import { AppStoreButtons } from '@/components/ui/AppStoreButtons';

export function Download() {
  return (
    <section
      id="download"
      className="relative overflow-hidden bg-gradient-to-br from-[#F5F3FF] via-white to-[#FAF8FF] py-32"
    >
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 h-24 w-32 rounded-3xl bg-[#8B5CF6]/40 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-20 bottom-20 h-32 w-40 rounded-full bg-[#7C3AED]/40 blur-2xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="mb-8 flex justify-center gap-4 text-6xl"
          >
            <span>📄</span>
            <span>🔊</span>
            <span>🕘</span>
          </motion.div>

          <h2 className="mb-6 text-5xl font-black text-gray-900 md:text-6xl lg:text-7xl">
            Start Listening
            <br />
            <span className="bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] bg-clip-text text-transparent">
              with Voxa
            </span>
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-xl font-medium text-gray-600 md:text-2xl">
            Convert text and documents into lifelike audio, adjust playback to your pace, and come
            back to saved sessions anytime.
          </p>

          <div className="mb-12 flex flex-col justify-center gap-4 sm:flex-row">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <AppStoreButtons />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="font-semibold">4.9/5 User Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🗂️</span>
              <span className="font-semibold">Replay saved audio from history</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

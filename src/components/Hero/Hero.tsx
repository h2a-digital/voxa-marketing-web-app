'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { AppStoreButtons } from '../ui';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F3FF] via-white to-[#F8F7FF]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#7C3AED]/10 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8 lg:py-40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9E5F5] bg-white px-4 py-2 shadow-sm"
            >
              <span className="text-2xl">🔊</span>
              <span className="text-sm font-semibold text-[#7C3AED]">AI Text to Speech</span>
            </motion.div>

            <h1 className="mb-6 text-5xl leading-tight font-black text-gray-900 md:text-6xl lg:text-7xl">
              Turn Text Into Audio.
              <br />
              <span className="bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] bg-clip-text text-transparent">
                Make Listening Feel Natural.
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-xl font-medium text-gray-600 md:text-2xl lg:mx-0">
              Paste text or upload PDF and TXT files, choose a lifelike AI voice, and start
              listening in seconds with a clean, premium player.
            </p>

            <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <AppStoreButtons />
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <span className="font-semibold text-gray-700">Trusted by early Voxa listeners</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-xl">⚡</span>
                <span className="font-semibold">Natural audio results in seconds</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] sm:w-[320px]">
              <div className="relative rounded-[3rem] bg-gray-900 p-3 shadow-2xl">
                <div className="aspect-[9/19] overflow-hidden rounded-[2.5rem] bg-white">
                  <Image
                    src="/screenshots/result.PNG"
                    alt="Voxa app preview showing text input and voice controls"
                    width={360}
                    height={760}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute top-0 left-1/2 h-6 w-1/3 -translate-x-1/2 rounded-b-2xl bg-gray-900" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs font-semibold tracking-wider uppercase">Scroll</span>
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

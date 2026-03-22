'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AppStoreButtons } from '@/components/ui/AppStoreButtons';
import { site } from '@/content/site';

function getOS(): 'ios' | 'android' | 'other' {
  if (typeof window === 'undefined') return 'other';

  const ua = navigator.userAgent.toLowerCase();

  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';

  return 'other';
}

const voxaHighlights = [
  {
    title: 'Paste or Upload',
    description: 'Start from typed text or PDF and TXT documents in a few seconds.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 7h8m-8 5h8m-8 5h5M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"
      />
    ),
  },
  {
    title: 'Natural Voices',
    description: 'Choose an expressive voice and let Voxa adapt its accent to the detected text language.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 5 6 9H3v6h3l5 4V5Zm4.5 2.5a6 6 0 010 9m2.5-11.5a9 9 0 010 14"
      />
    ),
  },
  {
    title: 'Replay Anytime',
    description: 'Return to generated audio from history whenever you want to listen again.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 2m6-2a9 9 0 11-3.2-6.9M21 3v6h-6"
      />
    ),
  },
];

export default function DownloadPage() {
  const os = getOS();
  const [showFallback, setShowFallback] = useState(false);
  const attemptedRef = useRef(false);
  const appStoreUrl = site.store.iosUrl;

  useEffect(() => {
    if (attemptedRef.current) return;
    attemptedRef.current = true;

    if (os === 'ios') {
      window.location.href = appStoreUrl;
    }

    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 2000);

    const handleVisibility = () => {
      if (document.hidden) clearTimeout(timer);
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [appStoreUrl, os]);

  const isMobile = os !== 'other';

  if (isMobile && showFallback) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3FF] px-4 py-24 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-lg">
              <Image src="/images/icon.png" alt={`${site.app.name} logo`} width={200} height={200} />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E5F5] bg-white p-8 text-center shadow-xl">
            <h1 className="mb-3 text-2xl font-bold text-gray-900">Get {site.app.name}</h1>
            <p className="mb-8 text-base text-gray-600">
              We couldn&apos;t open the store automatically. Use the link below to keep going.
            </p>

            <div className="flex justify-center">
              <AppStoreButtons />
            </div>

            <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
              {voxaHighlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF]">
                    <svg
                      className="h-5 w-5 text-[#7C3AED]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!isMobile) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3FF] px-4 py-24">
        <div className="w-full max-w-3xl">
          <div className="mb-8 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
              <Image src="/images/icon.png" alt={`${site.app.name} logo`} width={250} height={250} />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E5F5] bg-white p-12 text-center shadow-xl">
            <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Get {site.app.name}</h1>
            <p className="mb-8 text-lg text-gray-600">
              Turn text and documents into natural audio with expressive voices, adjustable speed,
              and listening history.
            </p>

            <div className="mb-8 flex justify-center">
              <AppStoreButtons />
            </div>

            <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
              {voxaHighlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF]">
                    <svg
                      className="h-5 w-5 text-[#7C3AED]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3FF]">
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#8B5CF6] shadow-lg">
            <svg
              className="h-10 w-10 animate-pulse text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5 6 9H3v6h3l5 4V5Zm4.5 2.5a6 6 0 010 9m2.5-11.5a9 9 0 010 14"
              />
            </svg>
          </div>
        </div>

        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#E9E5F5] border-t-[#8B5CF6]"></div>
        <p className="text-lg font-semibold text-gray-900">Opening store...</p>
        <p className="mt-2 text-sm text-gray-500">Please wait</p>
      </div>
    </main>
  );
}

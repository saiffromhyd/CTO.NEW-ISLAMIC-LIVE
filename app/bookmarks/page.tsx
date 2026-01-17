'use client';

import Link from 'next/link';

export default function BookmarksPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-naskh text-sm text-primary hover:text-primary-dark"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            واپس جائیں
          </Link>
        </div>
        <div className="rounded-lg bg-card-bg p-8 text-center shadow-sm">
          <h1 className="mb-4 font-nastaliq text-4xl font-bold text-gray-900">
            نشان زدہ مضامین
          </h1>
          <p className="font-naskh text-gray-600">
            آپ نے ابھی تک کوئی مضمون نشان زد نہیں کیا
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store';

export default function ProfilePage() {
  const { user, userRole } = useAuthStore();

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
        <div className="rounded-lg bg-card-bg p-8 shadow-sm">
          <h1 className="mb-6 font-nastaliq text-4xl font-bold text-gray-900">
            پروفائل
          </h1>
          {user && (
            <div className="space-y-4">
              <div>
                <span className="font-naskh text-sm text-gray-500">نام:</span>
                <p className="font-naskh text-lg font-semibold text-gray-900">
                  {user.name}
                </p>
              </div>
              <div>
                <span className="font-naskh text-sm text-gray-500">ای میل:</span>
                <p className="font-naskh text-lg text-gray-900">{user.email}</p>
              </div>
              <div>
                <span className="font-naskh text-sm text-gray-500">رول:</span>
                <p className="font-naskh text-lg">
                  <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                    {userRole === 'reader' && 'قاری'}
                    {userRole === 'scholar' && 'عالم'}
                    {userRole === 'admin' && 'ایڈمن'}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

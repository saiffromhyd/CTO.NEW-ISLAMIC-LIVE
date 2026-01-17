'use client';

import { useAuthStore, type UserRole } from '@/lib/store';
import Link from 'next/link';

export default function RoleSelectorPage() {
  const { userRole, setRole } = useAuthStore();

  const roles: { value: UserRole; label: string; labelUrdu: string; description: string }[] = [
    {
      value: 'reader',
      label: 'Reader',
      labelUrdu: 'قاری',
      description: 'قاری صرف مضامین پڑھ سکتے ہیں اور PDF ڈاؤن لوڈ کر سکتے ہیں',
    },
    {
      value: 'scholar',
      label: 'Scholar',
      labelUrdu: 'عالم',
      description: 'عالم مضامین لکھ سکتے ہیں اور ترمیم کر سکتے ہیں',
    },
    {
      value: 'admin',
      label: 'Admin',
      labelUrdu: 'ایڈمن',
      description: 'ایڈمن تمام مضامین کو شائع کر سکتے ہیں اور حذف کر سکتے ہیں',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 font-naskh text-sm text-primary hover:text-primary-dark"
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
          <h1 className="mb-2 font-nastaliq text-3xl font-bold text-gray-900">
            رول سلیکٹر (ڈیبگ)
          </h1>
          <p className="font-naskh text-gray-600">
            مختلف صارف کے کردار کو ٹیسٹ کرنے کے لیے رول تبدیل کریں
          </p>
        </div>

        {/* Current Role Display */}
        <div className="mb-8 rounded-lg bg-primary/10 p-6">
          <h2 className="mb-2 font-naskh text-lg font-semibold text-gray-900">
            موجودہ رول:
          </h2>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary px-4 py-2 font-naskh text-lg font-bold text-white">
              {roles.find((r) => r.value === userRole)?.labelUrdu}
            </span>
            <span className="font-naskh text-gray-600">
              ({roles.find((r) => r.value === userRole)?.label})
            </span>
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="mb-8">
          <h2 className="mb-4 font-naskh text-xl font-semibold text-gray-900">
            رول منتخب کریں:
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {roles.map((role) => (
              <button
                key={role.value}
                onClick={() => setRole(role.value)}
                className={`rounded-lg border-2 p-6 text-start transition-all ${
                  userRole === role.value
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-gray-200 bg-card-bg hover:border-primary/50 hover:shadow-sm'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-nastaliq text-2xl font-bold text-gray-900">
                    {role.labelUrdu}
                  </h3>
                  {userRole === role.value && (
                    <svg
                      className="h-6 w-6 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <p className="mb-2 font-naskh text-sm text-gray-500">
                  {role.label}
                </p>
                <p className="font-naskh text-sm text-gray-600">
                  {role.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Role Permissions Info */}
        <div className="rounded-lg bg-card-bg p-6 shadow-sm">
          <h2 className="mb-4 font-nastaliq text-xl font-bold text-gray-900">
            اختیارات
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 font-naskh font-semibold text-gray-900">
                قاری (Reader):
              </h3>
              <ul className="list-inside list-disc space-y-1 font-naskh text-sm text-gray-600">
                <li>مضامین پڑھ سکتے ہیں</li>
                <li>PDF ڈاؤن لوڈ کر سکتے ہیں</li>
                <li>نشان لگا سکتے ہیں</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-naskh font-semibold text-gray-900">
                عالم (Scholar):
              </h3>
              <ul className="list-inside list-disc space-y-1 font-naskh text-sm text-gray-600">
                <li>تمام قاری کی اختیارات</li>
                <li>مضامین لکھ سکتے ہیں</li>
                <li>مضامین میں ترمیم کر سکتے ہیں</li>
                <li>مضامین کو جائزے کے لیے بھیج سکتے ہیں</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-naskh font-semibold text-gray-900">
                ایڈمن (Admin):
              </h3>
              <ul className="list-inside list-disc space-y-1 font-naskh text-sm text-gray-600">
                <li>تمام عالم کی اختیارات</li>
                <li>مضامین کو شائع کر سکتے ہیں</li>
                <li>مضامین کو حذف کر سکتے ہیں</li>
                <li>صارفین کا انتظام کر سکتے ہیں</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

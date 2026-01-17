'use client';

import { mockArticles } from '@/lib/mockData';
import { useAuthStore, canEditArticles, canBookmark } from '@/lib/store';
import Link from 'next/link';

export default function Home() {
  const { userRole } = useAuthStore();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        {/* Welcome Section */}
        <div className="mb-8 rounded-lg bg-card-bg p-6 shadow-sm">
          <h2 className="mb-2 font-nastaliq text-3xl font-bold text-gray-900">
            خوش آمدید
          </h2>
          <p className="font-naskh text-gray-600">
            اسلامی مضامین کے پلیٹ فارم پر آپ کا خیرمقدم
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="font-naskh text-sm text-gray-600">آپ کا رول:</span>
            <span className="rounded-full bg-primary/10 px-3 py-1 font-naskh text-sm font-semibold text-primary">
              {userRole === 'reader' && 'قاری'}
              {userRole === 'scholar' && 'عالم'}
              {userRole === 'admin' && 'ایڈمن'}
            </span>
            <Link
              href="/debug/role-selector"
              className="ms-auto rounded-lg bg-gray-100 px-4 py-2 font-naskh text-sm text-gray-700 transition-colors hover:bg-gray-200"
            >
              رول تبدیل کریں
            </Link>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mb-8">
          <h3 className="mb-4 font-nastaliq text-2xl font-bold text-gray-900">
            تازہ مضامین
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mockArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col overflow-hidden rounded-lg bg-card-bg shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Article Status Badge */}
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2">
                  <span
                    className={`rounded-full px-2 py-1 font-naskh text-xs font-medium ${
                      article.status === 'published'
                        ? 'bg-green-100 text-green-700'
                        : article.status === 'draft'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {article.status === 'published' && 'شائع شدہ'}
                    {article.status === 'draft' && 'مسودہ'}
                    {article.status === 'review' && 'جائزہ'}
                  </span>
                  <span className="font-naskh text-xs text-gray-500">
                    {new Date(article.publishDate).toLocaleDateString('ur-PK')}
                  </span>
                </div>

                {/* Article Content */}
                <div className="flex flex-1 flex-col p-4">
                  <h4
                    className={`mb-2 line-clamp-2 text-xl font-bold text-gray-900 ${
                      article.language === 'urdu' ? 'font-nastaliq' : 'font-naskh'
                    }`}
                  >
                    {article.title}
                  </h4>
                  <p className="mb-4 line-clamp-3 flex-1 font-naskh text-sm text-gray-600">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-2 py-1 font-naskh text-xs text-gray-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Author */}
                  <div className="mb-4 border-t border-gray-100 pt-3">
                    <p className="font-naskh text-sm text-gray-600">
                      <span className="text-gray-500">مصنف:</span>{' '}
                      <span className="font-medium">{article.author}</span>
                    </p>
                  </div>

                  {/* Action Buttons - Role-based */}
                  <div className="flex gap-2">
                    {canBookmark() && (
                      <button className="flex-1 rounded-lg bg-gray-100 py-2 font-naskh text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200">
                        نشان لگائیں
                      </button>
                    )}

                    {userRole === 'reader' && (
                      <button className="flex-1 rounded-lg bg-primary py-2 font-naskh text-sm font-medium text-white transition-colors hover:bg-primary-dark">
                        PDF ڈاؤن لوڈ
                      </button>
                    )}

                    {canEditArticles(userRole) && (
                      <button className="flex-1 rounded-lg bg-primary py-2 font-naskh text-sm font-medium text-white transition-colors hover:bg-primary-dark">
                        ترمیم
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Role-based Additional Features */}
        {canEditArticles(userRole) && (
          <div className="rounded-lg bg-primary/5 p-6">
            <h3 className="mb-2 font-nastaliq text-xl font-bold text-gray-900">
              عالم کی خصوصیات
            </h3>
            <p className="mb-4 font-naskh text-gray-600">
              آپ مضامین لکھ سکتے ہیں اور ترمیم کر سکتے ہیں
            </p>
            <button className="rounded-lg bg-primary px-6 py-3 font-naskh font-medium text-white transition-colors hover:bg-primary-dark">
              نیا مضمون لکھیں
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

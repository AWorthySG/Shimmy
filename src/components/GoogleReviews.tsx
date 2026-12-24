'use client'

import { useState, useEffect } from 'react'
import { useI18n } from '@/lib/i18n'
import { ArrowRight, Star } from "@/components/icons";

interface Review {
  id?: string
  author_name: string
  rating: number
  text: string
  source?: string
  service_type?: string
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < rating ? 'text-gold' : 'text-warm-gray/30'}`} />
      ))}
    </div>
  )
}

export default function GoogleReviews() {
  const { t } = useI18n()
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => (res.ok ? res.json() : { reviews: [] }))
      .then((data) => setReviews(data.reviews ?? []))
      .catch(() => setReviews([]))
  }, [])

  // Shown only when there are real reviews to show.
  if (reviews.length === 0) return null

  return (
    <section className="bg-soft-white py-16 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="eyebrow">
            {t('reviews.tag')}
          </p>
          <h2 className="mt-3 font-serif text-2xl sm:text-3xl text-charcoal md:text-4xl">
            {t('reviews.title')}
          </h2>
          {/* Google rating indicator */}
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 text-gold" />
              ))}
            </div>
            <span className="text-sm text-charcoal-light">5.0</span>
            <span className="text-xs text-warm-gray">{t('reviews.on.google')}</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {reviews.slice(0, 3).map((review, i) => (
            <div
              key={review.id ?? i}
              className="border border-vermillion/15 bg-soft-white p-6 sm:p-8 hover:border-vermillion/30 transition-colors"
            >
              <StarRating rating={review.rating} />
              <p className="mt-4 text-sm italic leading-relaxed text-charcoal-light">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 border-t border-vermillion/15 pt-4 flex items-center justify-between">
                <p className="text-xs uppercase tracking-button text-vermillion-dark font-medium">
                  {review.author_name}
                </p>
                {review.service_type && (
                  <span className="tag">
                    {review.service_type}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Link to Google reviews */}
        <div className="mt-8 text-center">
          <a
            href="https://g.page/shimmyhands/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-button text-vermillion-dark hover:text-vermillion transition-colors touch-target py-2"
          >
            {t('reviews.leave')}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

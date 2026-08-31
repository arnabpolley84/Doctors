import React from 'react';
import { Star, Quote, ExternalLink, ShieldCheck } from 'lucide-react';
import { VERIFIED_REVIEWS, CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface ReviewsProps {
  language: Language;
}

export const Reviews: React.FC<ReviewsProps> = ({ language }) => {
  const t = TRANSLATIONS[language].reviews;

  return (
    <section id="reviews" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Rating Summary Box */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{language === 'bn' ? 'যাচাইকৃত গুগল রিভিউ' : 'GOOGLE PATIENT REVIEWS'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              {t.subheading}
            </p>
          </div>

          {/* Clean Rating Visualization Card (Authentic 5.0 / 5 from 18 Reviews) */}
          <div className="bg-white/70 backdrop-blur-lg border border-white/80 rounded-3xl p-5 sm:p-6 flex items-center gap-5 shadow-lg shadow-slate-200/40 shrink-0">
            <div className="text-center pr-5 border-r border-slate-200/80">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">5.0</div>
              <div className="flex text-amber-400 gap-0.5 justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-slate-900">
                {language === 'bn' ? '১৮টি গুগল রিভিউ' : '18 Google Reviews'}
              </div>
              <div className="text-xs text-slate-500">
                {language === 'bn' ? 'ফ্লোরেন্স ক্লিনিক, গড়িয়া' : 'Florence Clinic, Garia'}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-blue-700 font-medium">
                <ShieldCheck className="w-3 h-3" />
                <span>{language === 'bn' ? 'যাচাইকৃত মূল্যায়ন' : 'Verified Google Feedback'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Authentic Verbatim Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VERIFIED_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white/65 hover:bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 shadow-md shadow-slate-200/40 hover:shadow-xl transition-all flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-blue-600/15 absolute top-5 right-5" />

              <div className="space-y-4 relative z-10">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                  {language === 'bn' ? review.contentBn : review.contentEn}
                </p>
              </div>

              {/* Review Author & Source */}
              <div className="mt-6 pt-4 border-t border-slate-100/90 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{review.author}</div>
                  <div className="text-[11px] text-slate-500">{review.source}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-800 font-bold text-xs flex items-center justify-center backdrop-blur-xs">
                  {review.author.charAt(0)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Read More Google Reviews Link / Notice */}
        <div className="mt-12 text-center space-y-3">
          <a
            href={CLINIC_DATA.googleReviewsUrl || CLINIC_DATA.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-xs sm:text-sm text-slate-700 bg-white/70 hover:bg-white/95 border border-white/80 backdrop-blur-md shadow-xs hover:shadow transition-all"
          >
            <span>{t.readMoreBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
          <p className="text-xs text-slate-600">
            {t.googleReviewNotice}
          </p>
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { HeartHandshake, Stethoscope, Building2, Star } from 'lucide-react';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface TrustBarProps {
  language: Language;
}

export const TrustBar: React.FC<TrustBarProps> = ({ language }) => {
  const t = TRANSLATIONS[language].trustStrip;

  const trustCards = [
    {
      icon: HeartHandshake,
      title: t.card1Title,
      description: t.card1Desc,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50/80 border border-blue-100/80',
    },
    {
      icon: Stethoscope,
      title: t.card2Title,
      description: t.card2Desc,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50/80 border border-indigo-100/80',
    },
    {
      icon: Building2,
      title: t.card3Title,
      description: t.card3Desc,
      iconColor: 'text-sky-600',
      bgColor: 'bg-sky-50/80 border border-sky-100/80',
    },
    {
      icon: Star,
      title: t.card4Title,
      description: t.card4Desc,
      iconColor: 'text-amber-500',
      bgColor: 'bg-amber-50/80 border border-amber-100/80',
    },
  ];

  return (
    <section className="py-6 sm:py-8" id="trust-strip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-white/80 shadow-xs hover:shadow-md transition-all"
              >
                <div className={`p-2.5 rounded-xl ${card.bgColor} ${card.iconColor} shrink-0 backdrop-blur-xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {card.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

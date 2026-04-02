'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, User, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/testimonials';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`Note : ${rating} sur 5`}>
      {Array.from({ length: rating }, (_, i) => (
        <Star key={i} className="w-5 h-5 fill-gold text-gold" />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm max-w-3xl mx-auto">
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-6 text-text-body text-lg leading-relaxed italic">
        &ldquo;{testimonial.content}&rdquo;
      </blockquote>
      <div className="flex items-center gap-4 mt-8">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal/10 to-primary/10 flex items-center justify-center shrink-0">
          <User className="w-7 h-7 text-teal-dark/40" />
        </div>
        <div>
          <p className="font-display font-semibold text-text-dark">
            {testimonial.name}
          </p>
          <p className="text-sm text-text-muted">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <SectionWrapper id="testimonials" theme="warm">
      <SectionHeading
        badge="Témoignages"
        title="Ce que disent les familles et les patients."
        theme="light"
      />

      <div
        className="relative mt-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <TestimonialCard testimonial={testimonials[current]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prev}
          aria-label="Témoignage précédent"
          className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-6 w-10 h-10 rounded-full bg-white shadow-sm hover:shadow-lg flex items-center justify-center text-text-muted hover:text-text-dark transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Témoignage suivant"
          className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-6 w-10 h-10 rounded-full bg-white shadow-sm hover:shadow-lg flex items-center justify-center text-text-muted hover:text-text-dark transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8" role="tablist">
          {testimonials.map((t, index) => (
            <button
              key={t.id}
              onClick={() => setCurrent(index)}
              role="tab"
              aria-selected={index === current}
              aria-label={`Témoignage ${index + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current
                  ? 'bg-teal w-8'
                  : 'bg-text-muted/30 hover:bg-text-muted/50'
              }`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

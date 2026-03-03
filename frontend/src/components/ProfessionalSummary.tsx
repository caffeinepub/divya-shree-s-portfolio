import { User } from 'lucide-react';

export default function ProfessionalSummary() {
  return (
    <section className="py-16 bg-card" id="summary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Professional Summary
          </h2>
        </div>

        <div className="relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-200 shadow-xs">
          {/* Decorative quote mark */}
          <div className="absolute top-4 left-6 text-6xl font-display text-pink-200 leading-none select-none" aria-hidden="true">
            "
          </div>
          <p className="relative text-base md:text-lg text-foreground leading-relaxed pl-4 pt-4">
            Motivated and detail-oriented Computer Science student with strong foundation in programming,
            database management systems, data structures, and operating systems. Proficient in Python and
            Java with hands-on academic project experience. Seeking an entry-level opportunity to apply
            technical skills in a growth-oriented organization.
          </p>
        </div>
      </div>
    </section>
  );
}

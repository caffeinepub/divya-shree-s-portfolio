import { Languages } from 'lucide-react';

const languages = [
  { name: 'English', flag: '🇬🇧', level: 'Proficient' },
  { name: 'Tamil', flag: '🇮🇳', level: 'Native' },
];

export default function LanguagesSection() {
  return (
    <section className="py-16 section-alt" id="languages">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <Languages className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Languages
          </h2>
        </div>

        <div className="flex flex-wrap gap-4">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="card-hover flex items-center gap-3 px-6 py-4 bg-card rounded-2xl border border-pink-200 shadow-xs"
            >
              <span className="text-2xl" aria-hidden="true">{lang.flag}</span>
              <div>
                <p className="font-semibold text-foreground text-sm">{lang.name}</p>
                <p className="text-xs text-muted-foreground">{lang.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { GraduationCap, Calendar, Award } from 'lucide-react';

interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
  current?: boolean;
}

const educationData: EducationEntry[] = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'SRM College of Engineering and Technology',
    period: '2024 – 2028',
    score: '8.5',
    scoreLabel: 'CGPA',
    current: true,
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'Mahatma Montessori School',
    period: '2019 – 2024',
    score: '90%',
    scoreLabel: 'Score',
  },
  {
    degree: 'Secondary School Education',
    institution: 'Mahatma Montessori School',
    period: 'Completed',
    score: '87%',
    scoreLabel: 'Score',
  },
];

export default function EducationSection() {
  return (
    <section className="py-16 section-alt" id="education">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Education
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {educationData.map((entry, index) => (
            <div
              key={index}
              className="card-hover bg-card rounded-2xl p-6 border border-pink-200 shadow-xs relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 to-rose-400 rounded-t-2xl" />

              {entry.current && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 text-xs font-semibold mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                  Current
                </span>
              )}

              <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-1 leading-snug">
                {entry.degree}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 leading-snug">
                {entry.institution}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  {entry.period}
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold">
                  <Award className="w-3 h-3" />
                  {entry.scoreLabel}: {entry.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

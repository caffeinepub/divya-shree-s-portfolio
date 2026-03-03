import { BadgeCheck, Trophy, CheckCircle2 } from 'lucide-react';

const certifications = ['Certification in Python Programming'];

const achievements = [
  'Participated in technical symposiums and coding contests',
  'Active participant in mock interviews and group discussions',
];

export default function CertificationsAchievements() {
  return (
    <section className="py-16 bg-card" id="achievements">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <BadgeCheck className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Certifications
              </h2>
            </div>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="card-hover flex items-center gap-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 border border-pink-200"
                >
                  <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center flex-shrink-0">
                    <BadgeCheck className="w-5 h-5 text-pink-700" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Achievements
              </h2>
            </div>

            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement}
                  className="card-hover flex items-start gap-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 border border-pink-200"
                >
                  <div className="w-6 h-6 rounded-full bg-pink-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-pink-700" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

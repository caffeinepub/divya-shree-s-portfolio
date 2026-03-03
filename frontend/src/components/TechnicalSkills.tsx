import { Code2 } from 'lucide-react';

interface SkillCategory {
  category: string;
  skills: string[];
  emoji: string;
}

const skillsData: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'Java'],
    emoji: '💻',
  },
  {
    category: 'Database',
    skills: ['MySQL (Basic)'],
    emoji: '🗄️',
  },
  {
    category: 'Core Concepts',
    skills: ['Data Structures', 'Operating Systems', 'DBMS'],
    emoji: '🧠',
  },
  {
    category: 'Tools',
    skills: ['Git', 'VS Code'],
    emoji: '🛠️',
  },
  {
    category: 'Soft Skills',
    skills: ['Communication', 'Leadership', 'Teamwork', 'Adaptability', 'Quick Learning'],
    emoji: '🌟',
  },
];

export default function TechnicalSkills() {
  return (
    <section className="py-16 bg-card" id="skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Technical Skills
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="card-hover bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-5 border border-pink-200"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl" aria-hidden="true">{group.emoji}</span>
                <h3 className="font-semibold text-sm text-foreground">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white border border-pink-300 text-pink-700 text-xs font-semibold shadow-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

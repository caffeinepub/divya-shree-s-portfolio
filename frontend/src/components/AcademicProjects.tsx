import { FolderOpen, Tag } from 'lucide-react';

interface Project {
  title: string;
  tech: string;
  description: string;
  icon: string;
}

const projects: Project[] = [
  {
    title: 'Student Management System',
    tech: 'Python',
    description:
      'Developed application to manage student records with CRUD operations.',
    icon: '🐍',
  },
  {
    title: 'Database Mini Project',
    tech: 'SQL',
    description:
      'Designed simple database system implementing insertion, retrieval, update, and deletion queries.',
    icon: '🗃️',
  },
];

export default function AcademicProjects() {
  return (
    <section className="py-16 section-alt" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <FolderOpen className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Academic Projects
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-hover bg-card rounded-2xl p-7 border border-pink-200 shadow-xs relative overflow-hidden"
            >
              {/* Decorative background circle */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-pink-100 opacity-60" aria-hidden="true" />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-2xl">
                    {project.icon}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold border border-pink-200">
                    <Tag className="w-3 h-3" />
                    {project.tech}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

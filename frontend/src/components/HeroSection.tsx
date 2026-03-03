import { Phone, Mail, Linkedin, Github, MapPin, Sparkles } from 'lucide-react';
import { SiLinkedin, SiGithub } from 'react-icons/si';

export default function HeroSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden hero-gradient"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1440x600.png')" }}
        aria-hidden="true"
      />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-pink-300 opacity-20 -translate-y-1/2 translate-x-1/3" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-rose-300 opacity-20 translate-y-1/2 -translate-x-1/3" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-pink-lg">
                <img
                  src="/assets/generated/avatar-placeholder.dim_200x200.png"
                  alt="Divya Shree S"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.classList.add('bg-gradient-to-br', 'from-pink-400', 'to-rose-500', 'flex', 'items-center', 'justify-center');
                      const span = document.createElement('span');
                      span.textContent = 'DS';
                      span.className = 'text-white text-4xl font-bold font-display';
                      parent.appendChild(span);
                    }
                  }}
                />
              </div>
              {/* Sparkle badge */}
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-pink">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-200 text-pink-700 text-xs font-semibold mb-4 tracking-wider uppercase">
              <MapPin className="w-3 h-3" />
              Madurai, India
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 leading-tight">
              Divya Shree S
            </h1>

            <p className="text-lg md:text-xl text-pink-600 font-medium mb-6">
              Computer Science Student &nbsp;|&nbsp; Aspiring Software Developer
            </p>

            {/* Contact pills */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="tel:+916382992529"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-200 text-sm font-medium text-foreground hover:bg-pink-50 hover:border-pink-400 transition-all shadow-xs hover:shadow-pink"
              >
                <Phone className="w-4 h-4 text-primary" />
                +91 6382992529
              </a>

              <a
                href="mailto:dshree336@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-200 text-sm font-medium text-foreground hover:bg-pink-50 hover:border-pink-400 transition-all shadow-xs hover:shadow-pink"
              >
                <Mail className="w-4 h-4 text-primary" />
                dshree336@gmail.com
              </a>

              <a
                href="https://linkedin.com/in/divyashree"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-200 text-sm font-medium text-foreground hover:bg-pink-50 hover:border-pink-400 transition-all shadow-xs hover:shadow-pink"
              >
                <SiLinkedin className="w-4 h-4 text-primary" />
                LinkedIn
              </a>

              <a
                href="https://github.com/divyashree"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-200 text-sm font-medium text-foreground hover:bg-pink-50 hover:border-pink-400 transition-all shadow-xs hover:shadow-pink"
              >
                <SiGithub className="w-4 h-4 text-foreground" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'unknown-app';
  const utmContent = encodeURIComponent(hostname);

  return (
    <footer className="bg-gradient-to-r from-pink-600 to-rose-500 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-white/90">
              © {year} Divya Shree S. All rights reserved.
            </p>
            <p className="text-xs text-white/60 mt-1">
              Computer Science Student | Aspiring Software Developer
            </p>
          </div>

          {/* Built with */}
          <div className="flex items-center gap-1.5 text-xs text-white/70">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-pink-200 fill-pink-200" />
            <span>using</span>
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${utmContent}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-pink-200 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

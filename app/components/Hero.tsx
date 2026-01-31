import { FaArrowRight } from 'react-icons/fa6';

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden dark md:mb-20 mb-10">
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#f7797d] via-[#FBD786] to-[#C6FFDD]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(2, 6, 23, 0.5)',
          backdropFilter: 'blur(160px)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/80 mb-5 animate-slideUp">
            <span>Startups</span>
            <span className="h-3 w-px bg-white/30" aria-hidden="true" />
            <span>AI</span>
            <span className="h-3 w-px bg-white/30" aria-hidden="true" />
            <span>Cloud</span>
          </div>
          <h1 className="text-white/95 mb-5 animate-slideUp drop-shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
            Tech news with the why, not just the what
          </h1>
          <p className="text-lg md:text-xl text-white/85 mb-8 animate-slideUp drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
            Sharp reporting, founder playbooks, and industry context for people
            building what’s next.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-slideUp">
            <a href="#articles" className="btn btn-primary">
              Read the latest
              <FaArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#categories" className="btn btn-secondary">
              Browse categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

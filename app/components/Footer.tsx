import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Twitter',
      href: 'https://twitter.com',
      icon: FaXTwitter,
    },
    {
      name: 'GitHub',
      href: 'https://github.com',
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: FaLinkedin,
    },
  ];

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] mt-16 py-8 md:py-16">
      <div className="container pt-8 md:pt-12 pb-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo and Description */}
          <div>
            <a
              href="/"
              className="text-2xl font-bold text-[var(--color-text-primary)]"
            >
              Tech<span className="text-[var(--color-accent)]">Pulse</span>
            </a>
            <p className="mt-4 text-[var(--color-text-secondary)] max-w-xs">
              Discover the latest in technology, programming, and digital
              innovation. Stay ahead of the curve with our expert insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#articles"
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Articles
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">
              Connect With Us
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-border)] transition-colors"
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border)] text-center text-sm text-[var(--color-text-muted)]">
          <p>&copy; {currentYear} TechPulse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

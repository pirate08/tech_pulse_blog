'use client';

import { useState } from 'react';
import { FaBars, FaMoon, FaSun, FaXmark } from 'react-icons/fa6';
import { useTheme } from './ThemeProvider';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#articles', label: 'Articles' },
    { href: '#categories', label: 'Categories' },
    { href: '#about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="container">
        <nav
          className="flex items-center justify-between py-4"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="/"
            className="text-2xl font-bold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
          >
            Tech<span className="text-[var(--color-accent)]">Pulse</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)] transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <FaMoon size={20} aria-hidden="true" />
              ) : (
                <FaSun size={20} aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)] transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <FaMoon size={20} aria-hidden="true" />
              ) : (
                <FaSun size={20} aria-hidden="true" />
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <FaXmark size={24} aria-hidden="true" />
              ) : (
                <FaBars size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[var(--color-border)] py-4 animate-slideUp">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

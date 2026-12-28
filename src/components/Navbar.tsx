import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Resume', href: '#resume' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 bg-[#05070f]/85 backdrop-blur-xl border-b border-[#d4af37]/20'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-display text-base sm:text-lg font-bold tracking-widest text-[#faf6ef] shrink-0"
        >
          KASHISH JAISWAL<span className="text-[#d4af37]">.</span>
        </a>

        <nav
          className="hidden xl:flex items-center gap-6"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#d8dee9] hover:text-[#d4af37] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35] hover:shadow-[0_0_24px_rgba(212,175,55,0.45)] transition-all"
          >
            <Sparkles className="w-4 h-4" /> Contact
          </a>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="xl:hidden p-2 rounded-lg border border-[#d4af37]/30 text-[#faf6ef]"
          aria-label="Toggle Mobile Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Live Gold Scroll Progress Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#f3d27a] to-[#ff6b35] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {mobileOpen && (
        <div className="xl:hidden bg-[#0b1124]/95 backdrop-blur-2xl border-b border-[#d4af37]/25 px-6 py-6 space-y-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-[#faf6ef] hover:text-[#d4af37]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35]"
          >
            <Sparkles className="w-4 h-4" /> Contact Me
          </a>
        </div>
      )}
    </header>
  );
}

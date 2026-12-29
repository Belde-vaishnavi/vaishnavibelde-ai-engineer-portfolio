import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/profile.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the nav link for whichever section is in the middle of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          {profile.firstName}
          <span> {profile.lastName}</span>
        </a>

        <button
          type="button"
          id="navtoggle"
          className="navtoggle"
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id="navlinks"
          className={`navlinks ${open ? 'open' : ''}`.trim()}
          aria-label="Sections"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? 'active' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

import { useState } from 'react';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-neutral-950 px-5 py-4 text-white">
      <button
        type="button"
        onClick={() => handleNavigate('home')}
        className="m-0 rounded-none bg-transparent p-0 text-left text-[22px] font-bold hover:bg-transparent"
      >
        Joe's Grill
      </button>

      <button
        type="button"
        className="m-0 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded bg-neutral-900 p-0 md:hidden"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label="Toggle navigation menu"
      >
        <span className="block h-0.5 w-5 bg-white" />
        <span className="block h-0.5 w-5 bg-white" />
        <span className="block h-0.5 w-5 bg-white" />
      </button>

      <nav
        className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col gap-1 text-center md:flex md:w-auto md:flex-row md:items-center md:gap-1`}
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => handleNavigate(link.id)}
            className={`m-0 rounded px-3 py-2 font-bold text-white hover:bg-neutral-800 ${
              currentPage === link.id ? 'underline underline-offset-4' : ''
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

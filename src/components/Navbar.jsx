import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PhoneCall, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-amber-500 font-semibold'
      : 'text-slate-200 hover:text-amber-400 transition';

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
        {/* Brand Logo */}
       <Link
  to="/"
  onClick={closeMenu}
  className="flex items-center gap-3 font-bold text-lg sm:text-xl tracking-tight shrink-0"
>
  <img
    src="/logo.png"
    alt="Olu Bay Dynamix Logo"
    className="h-12 sm:h-14 w-auto max-w-[500px] object-contain shrink-0"
  />
  <span>
    OLU-BAY <span className="text-amber-500">DYNAMIX</span>
  </span>
</Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About Us</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/book" className={linkClass}>Book Now</NavLink>
        </nav>

        {/* Right Actions: CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <Link
            to="/book"
            onClick={closeMenu}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-md flex items-center gap-1.5 transition shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Book Now</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-md text-slate-200 hover:text-amber-400 hover:bg-slate-800 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden bg-slate-950 border-t border-slate-800 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3 text-base">
              <NavLink to="/" onClick={closeMenu} className={linkClass}>
                Home
              </NavLink>
              <NavLink to="/about" onClick={closeMenu} className={linkClass}>
                About Us
              </NavLink>
              <NavLink to="/services" onClick={closeMenu} className={linkClass}>
                Services
              </NavLink>
              <NavLink to="/book" onClick={closeMenu} className={linkClass}>
                Book Now
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
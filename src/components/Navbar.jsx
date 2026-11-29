import { useState } from 'react';
import logo from '../assets/logo.webp';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../utils/useCart';

function Navbar() {
  const { totalItems } = useCart();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "InstaMart", path: "/instamart" },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  // Closing on route change is handled by onClick on each mobile link.

  const renderLink = (link, onClick, mobile = false) => {
    const active = isActive(link.path);
    return (
      <Link
        key={link.name}
        to={link.path}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={
          mobile
            ? `relative block px-4 py-3 rounded-xl font-medium transition-colors ${
                active ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-600 hover:bg-gray-50 hover:text-orange-500"
              }`
            : `relative pb-1 transition-colors hover:text-orange-500 ${
                active ? "text-orange-500 font-bold" : "font-medium text-gray-600"
              }`
        }
      >
        {link.name}
        {active && !mobile && (
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 rounded-full animate-in fade-in zoom-in duration-300"></span>
        )}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2 hover:scale-105 transition-transform">
          <img className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl object-cover shadow-md" src={logo} alt="Foodie logo" />
          <span className="font-black text-2xl tracking-tighter text-orange-500 hidden sm:block">
            FOODIE
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-8">
          <ul className="hidden md:flex gap-8 list-none font-medium text-gray-600">
            {navLinks.map((link) => (
              <li key={link.name}>{renderLink(link)}</li>
            ))}
          </ul>

          <Link
            to="/cart"
            aria-label={`Cart, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
            className="relative group p-2 bg-orange-50 rounded-full hover:bg-orange-100 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-orange-600 group-hover:scale-110 transition-transform"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-100 bg-white/95 px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => renderLink(link, () => setMenuOpen(false), true))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
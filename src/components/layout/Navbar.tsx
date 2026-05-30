import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import Container from "./Container";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b bg-white">
        <Container>
          <div className="flex h-16 items-center justify-between">
            
            <Link
              to="/"
              className="text-xl font-bold text-blue-600"
            >
              CollegeHub
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <NavLink
                to="/"
                className="font-medium"
              >
                Home
              </NavLink>

              <NavLink
                to="/colleges"
                className="font-medium"
              >
                Colleges
              </NavLink>

              <NavLink
                to="/compare"
                className="font-medium"
              >
                Compare
              </NavLink>

              <NavLink
                to="/saved"
                className="font-medium"
              >
                Saved
              </NavLink>
            </nav>

            <div className="hidden md:block">
              <Link
                to="/login"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                Login
              </Link>
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              className="text-2xl md:hidden"
            >
              ☰
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
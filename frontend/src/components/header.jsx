import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [admin, setAdmin] = useState(null);
  const [user, setUser] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    const loggedInAdmin = localStorage.getItem("admin");

    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }

    if (loggedInAdmin) {
      setAdmin(JSON.parse(loggedInAdmin));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("admin");

    window.location.href = "/";
  };
  const [showEvents, setShowEvents] = useState(false);

  const events = [
    { name: "Birthday Party", path: "/events/birthday-party" },
    { name: "Valentine Party", path: "/events/valentine-party" },
    { name: "Reception", path: "/events/reception" },
    { name: "Graduation Party", path: "/events/graduation-party" },
    { name: "Corporate Event", path: "/events/corporate-event" },
    {
      name: "Anniversary Celebration",
      path: "/events/anniversary-celebration",
    },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileEventsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#002b36] text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold cursor-pointer">
          <Link to="/" onClick={closeMobileMenu}>
            RK EVENT
          </Link>
        </h1>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white hover:text-[#00bcd4] transition-colors p-1"
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className="relative hidden lg:block">
          <ul className="flex items-center lg:space-x-5 xl:space-x-8 whitespace-nowrap">
            <li>
              <Link
                to="/"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/service"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/gallery"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Gallery
              </Link>
            </li>
            {/* EVENTS Section */}
            <li className="relative flex items-center space-x-2">
              {/* Main Events Page Link */}
              <Link
                to="/events"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Events
              </Link>

              {/* Dropdown Toggle Button */}
              <button
                onClick={() => setShowEvents(!showEvents)}
                className="hover:text-[#00bcd4] transition-colors duration-300 text-lg"
              >
                ▼
              </button>

              {/* Dropdown Menu */}
              {showEvents && (
                <ul className="absolute top-full left-0 mt-2 bg-white text-black border border-gray-700 rounded shadow-lg w-56">
                  {events.map((event, index) => (
                    <li key={index}>
                      <a
                        href={event.path}
                        target=""
                        rel="noopener noreferrer"
                        className="block px-4 py-2 hover:bg-[#00bcd4] hover:text-white cursor-pointer"
                      >
                        {event.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                to="/testimonials"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Contact us
              </Link>
            </li>
            <li>
              <Link
                to="/book-event"
                className="hover:text-[#00bcd4] transition-colors duration-300"
              >
                Book Event
              </Link>
            </li>
            {user || admin ? (
              <li className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="hover:text-[#00bcd4]"
                >
                  {admin ? "Admin" : user?.name} ▼
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-3 bg-black border border-gray-700 rounded-lg w-40">
                    <Link
                      to={admin ? "/admin-dashboard" : "/dashboard"}
                      onClick={() => setShowProfileMenu(false)}
                      className="block px-4 py-3 hover:bg-[#00bcd4]"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </li>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="hover:text-[#00bcd4] transition-colors duration-300"
                  >
                    Login
                  </Link>
                </li>

                <li>
                  <Link
                    to="/register"
                    className="hover:text-[#00bcd4] transition-colors duration-300"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>

      {/* Mobile & Tablet Navigation */}
      {mobileMenuOpen && (
        <nav className="lg:hidden bg-[#002b36] border-t border-white/10 px-6 py-4 max-h-[calc(100vh-64px)] overflow-y-auto">
          <ul className="flex flex-col space-y-3">
            <li>
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/service"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/gallery"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Gallery
              </Link>
            </li>
            <li>
              <div className="flex items-center justify-between py-2">
                <Link
                  to="/events"
                  onClick={closeMobileMenu}
                  className="hover:text-[#00bcd4] transition-colors duration-300"
                >
                  Events
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileEventsOpen(!mobileEventsOpen)}
                  className="hover:text-[#00bcd4] transition-colors duration-300 px-2"
                  aria-label="Toggle Events Submenu"
                >
                  {mobileEventsOpen ? "▲" : "▼"}
                </button>
              </div>
              {mobileEventsOpen && (
                <ul className="ml-4 mt-1 space-y-1 border-l border-[#00bcd4]/40 pl-3">
                  {events.map((event, index) => (
                    <li key={index}>
                      <a
                        href={event.path}
                        onClick={closeMobileMenu}
                        className="block py-1.5 text-sm text-gray-200 hover:text-[#00bcd4]"
                      >
                        {event.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                to="/testimonials"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Contact us
              </Link>
            </li>
            <li>
              <Link
                to="/book-event"
                onClick={closeMobileMenu}
                className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
              >
                Book Event
              </Link>
            </li>
            {user || admin ? (
              <li className="pt-2 border-t border-white/10 space-y-2">
                <Link
                  to={admin ? "/admin-dashboard" : "/dashboard"}
                  onClick={closeMobileMenu}
                  className="block py-2 text-[#00bcd4] font-semibold"
                >
                  {admin ? "Admin Profile" : `${user?.name} (Profile)`}
                </Link>
                <button
                  onClick={() => {
                    closeMobileMenu();
                    handleLogout();
                  }}
                  className="w-full text-left py-2 text-red-400 hover:text-red-300"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li className="pt-2 border-t border-white/10 flex flex-col space-y-2">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="block py-2 hover:text-[#00bcd4] transition-colors duration-300"
                >
                  Register
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

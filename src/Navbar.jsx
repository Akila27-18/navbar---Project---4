import React, { useState, useRef, useEffect } from "react";
import { FaRocket, FaHome, FaInfoCircle, FaServicestack, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const linkRefs = useRef({});

  const links = [
    { name: "Home", icon: <FaHome /> },
    { name: "About", icon: <FaInfoCircle /> },
    { name: "Services", icon: <FaServicestack /> },
    { name: "Contact", icon: <FaEnvelope /> },
  ];

  const handleClick = (link) => {
    setActive(link);
    setMenuOpen(false);
    const section = document.getElementById(link);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const element = linkRefs.current[active];
    if (element) {
      setUnderlineStyle({
        left: element.offsetLeft,
        width: element.offsetWidth,
        top: element.offsetTop + element.offsetHeight,
      });
    }
  }, [active, menuOpen]);

  return (
    <nav className="sticky top-0 z-20 bg-purple-700 px-6 py-4 flex justify-between items-center text-3xl font-mono shadow-xl">
      {/* Logo */}
      <div className="flex items-center text-white text-3xl font-bold gap-2 cursor-pointer">
        <FaRocket /> MyLogo
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex relative gap-6">
        {links.map((link) => (
          <span
            key={link.name}
            ref={(el) => (linkRefs.current[link.name] = el)}
            onClick={() => handleClick(link.name)}
            className={`flex items-center gap-1 cursor-pointer px-3 py-1 transition-transform duration-200 ${
              active === link.name ? "text-yellow-300" : "rainbow-text"
            } hover:scale-110`}
          >
            {link.icon} {link.name}
          </span>
        ))}

        {/* Desktop underline */}
        <span
          className="absolute bottom-0 h-0.5 bg-yellow-300 transition-all duration-300 glow-underline"
          style={underlineStyle}
        />
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden text-white text-3xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-purple-800 flex flex-col gap-2 p-4 md:hidden">
          {links.map((link) => (
            <span
              key={link.name}
              ref={(el) => (linkRefs.current[link.name] = el)}
              onClick={() => handleClick(link.name)}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-md transition-colors duration-200 ${
                active === link.name ? "text-yellow-300" : "rainbow-text"
              } hover:scale-105`}
            >
              {link.icon} {link.name}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

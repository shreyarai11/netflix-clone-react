import React, { useEffect, useState } from "react";

function Nav() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`nav ${show ? "nav__black" : ""}`}>
      <h2 className="nav__logo">NETFLIX</h2>
      <button className="nav__button">Sign Out</button>
    </div>
  );
}

export default Nav;
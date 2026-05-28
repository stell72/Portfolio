import React from 'react';
import { useState, useEffect } from 'react';
import "./header.css";

export function Header() {

        const [scroll, setScroll] = useState(false)


        useEffect(() => {
        const onScroll = () => {
            setScroll(window.scrollY > 50)
        }

        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])


  return (
    <header className={`${scroll ? "header-solid  portfolio-header" : "header-transparent  portfolio-header"}`}>
      <div className="header-logo">
        <a href="#home">Portfolio</a>
      </div>

      <nav className="header-nav">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Me</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projets</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
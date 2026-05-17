import { useEffect } from "react";
import { navLinks } from "../constants/index";
import { useState } from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);
        };

        window.addEventListener("scroll", handleScroll);
        // run once to set initial state
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);



    return (
        <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'}`}>
            <div className="inner">
                <div style={{ display: "flex" }}>
                    <a
                        className="logo flex items-center gap-3"
                        style={{ fontSize: "2rem" }}
                        href="/"
                    >
                        <span>Mama Jo</span>

                        <img
                            src="/images/mama-jo.png"
                            alt="Mama Jo Logo"
                            className="w-12 h-12 object-contain"
                        />
                    </a>
                </div>

                <nav className="desktop">
                    <ul>
                        {navLinks.map(({ link, name }) => (
                            <li key={name} className="group">
                                <Link to={link}>
                                    <span style={{ fontSize: "2rem" }}>{name}</span>
                                    <span className="underline" />

                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <a href="#contact" className="contact-btn group">
                    <div style={{ fontSize: "2rem" }} className="inner">
                        <span>Contact Me</span>
                    </div>
                </a>
            </div>
        </header>
    );
};

export default NavBar;
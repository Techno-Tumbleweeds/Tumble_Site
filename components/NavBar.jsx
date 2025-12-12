import React, { useState } from "react";
import NavLink from "./NavLink";
import TumbleweedIcon from "./TumbleweedIcon";
import { Page } from "../App";

export default function NavBar({ currentPage, setCurrentPage }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleNavigation = (page) => {
        setCurrentPage(page);
        setIsMobileMenuOpen(false);
        history.pushState(null, "", `#${page}`);
    };

    return (
        <header className="sticky top-0 z-50 bg-gray-900 shadow-xl border-b border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">

                <a href="#home" className="text-2xl font-extrabold text-blue-400 flex items-center" onClick={() => handleNavigation(Page.HOME)}>
                    <TumbleweedIcon />
                    Techno Tumbleweeds <span className="text-gray-300 text-lg ml-2">FTC 12345</span>
                </a>

                <nav className="hidden md:flex space-x-8 text-lg font-medium">
                    <NavLink page={Page.HOME} currentPage={currentPage} onClick={handleNavigation}>Home</NavLink>
                    <NavLink page={Page.ROBOT} currentPage={currentPage} onClick={handleNavigation}>Our Robot</NavLink>
                    <NavLink page={Page.PROGRAMS} currentPage={currentPage} onClick={handleNavigation}>Programs</NavLink>
                    <NavLink page={Page.CONTACT} currentPage={currentPage} onClick={handleNavigation}>Contact Us</NavLink>

                    <div className="relative group">
                        <button className="nav-link text-gray-300 hover:text-blue-400 flex items-center" onClick={() => setIsDropdownOpen(x => !x)}>
                            More
                            <svg className={`ml-1 w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <div className={`absolute right-0 mt-3 w-48 rounded-lg shadow-lg bg-gray-800 ring-1 ring-gray-700 transition-all ${isDropdownOpen ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-95"}`}>
                            <NavLink page={Page.SPONSORS} currentPage={currentPage} onClick={handleNavigation}><span className="block px-4 py-2 text-sm">Sponsors</span></NavLink>
                            <NavLink page={Page.RESOURCES} currentPage={currentPage} onClick={handleNavigation}><span className="block px-4 py-2 text-sm">Resources</span></NavLink>
                        </div>
                    </div>
                </nav>

                <button className="md:hidden text-gray-300 hover:text-blue-400" onClick={() => setIsMobileMenuOpen(x => !x)}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            <div className={`md:hidden transition-all bg-gray-800 ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
                <div className="px-2 pb-4 space-y-1">
                    <NavLink page={Page.HOME} currentPage={currentPage} onClick={handleNavigation}>Home</NavLink>
                    <NavLink page={Page.ROBOT} currentPage={currentPage} onClick={handleNavigation}>Our Robot</NavLink>
                    <NavLink page={Page.PROGRAMS} currentPage={currentPage} onClick={handleNavigation}>Programs</NavLink>
                    <NavLink page={Page.CONTACT} currentPage={currentPage} onClick={handleNavigation}>Contact Us</NavLink>
                    <NavLink page={Page.SPONSORS} currentPage={currentPage} onClick={handleNavigation}>Sponsors</NavLink>
                    <NavLink page={Page.RESOURCES} currentPage={currentPage} onClick={handleNavigation}>Resources</NavLink>
                </div>
            </div>
        </header>
    );
}

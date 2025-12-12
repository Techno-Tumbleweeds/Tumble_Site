import React from "react";

export default function NavLink({ page, currentPage, onClick, children }) {
    const isActive = currentPage === page;
    const activeClass = isActive ? "text-blue-400 border-b-2 border-blue-400 pb-2" : "text-gray-300 hover:text-blue-400";

    return (
        <a
            href={`#${page}`}
            className={`nav-link transition duration-300 font-medium ${activeClass}`}
            onClick={(e) => {
                e.preventDefault();
                onClick(page);
            }}
        >
            {children}
        </a>
    );
}

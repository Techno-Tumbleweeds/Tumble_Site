import React, { useState, useEffect } from "react";

import NavBar from "./components/NavBar";

import HomePage from "./pages/HomePage";
import RobotPage from "./pages/RobotPage";
import ProgramsPage from "./pages/ProgramsPage";
import ContactPage from "./pages/ContactPage";
import SponsorsPage from "./pages/SponsorsPage";
import ResourcesPage from "./pages/ResourcesPage";

export const Page = {
    HOME: "home",
    ROBOT: "robot",
    PROGRAMS: "programs",
    CONTACT: "contact",
    SPONSORS: "sponsors",
    RESOURCES: "resources",
};

const ALL_PAGES = Object.values(Page);

export default function App() {
    const [currentPage, setCurrentPage] = useState(Page.HOME);

    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        if (ALL_PAGES.includes(hash)) setCurrentPage(hash);

        const onHashChange = () => {
            const newHash = window.location.hash.replace("#", "");
            if (ALL_PAGES.includes(newHash)) setCurrentPage(newHash);
        };

        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    return (
        <div>
            <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            <main className="page-content p-6">
                {currentPage === Page.HOME && <HomePage />}
                {currentPage === Page.ROBOT && <RobotPage />}
                {currentPage === Page.PROGRAMS && <ProgramsPage />}
                {currentPage === Page.CONTACT && <ContactPage />}
                {currentPage === Page.SPONSORS && <SponsorsPage />}
                {currentPage === Page.RESOURCES && <ResourcesPage />}
            </main>
        </div>
    );
}

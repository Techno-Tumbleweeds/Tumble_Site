import React from "react";

export default function HomePage() {
    return (
        <section id="home-page">
            <div className="text-center py-20 bg-gray-800 rounded-2xl shadow-xl glow-border">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4">Engineering the Future</h1>
                <p className="text-xl md:text-2xl text-blue-300 mb-8 max-w-3xl mx-auto">
                    We are FTC Team 12345, Techno Tumbleweeds, dedicated to innovation, design, and competitive robotics.
                </p>
                <a href="#robot" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg">
                    See Our Robot
                </a>
            </div>

            <div className="mt-16">
                <h2 className="text-3xl font-bold text-center text-gray-200 mb-8">Latest News</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {["Competition Recap", "New Cadets Joined", "Sponsor Drive"].map(title => (
                        <div key={title} className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-blue-500/50 transition">
                            <h3 className="text-xl font-semibold text-blue-400 mb-2">{title}</h3>
                            <p className="text-gray-400">
                                {title === "Competition Recap" && "We successfully advanced to the State Championship!"}
                                {title === "New Cadets Joined" && "Welcome to our 5 new team members!"}
                                {title === "Sponsor Drive" && "Thank you to all our generous sponsors!"}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

import React from 'react';
import project1 from "../assets/netflix.png";
import project2 from "../assets/uber.png";
import project3 from "../assets/amazon.png";
import { AiOutlineGithub } from "react-icons/ai";

const projects = [
    {
        img: project1,
        title: "Netflix Backend",
        description: "A backend system for Netflix, built using Node.js, Express, and MongoDB. It includes user authentication, movie streaming API integration, and secure payment processing.",
        links: {
            github: "https://github.com/Syedsamid/netflixBackend",
        },
    },
    {
        img: project2,
        title: "Uber Backend",
        description: "A full-stack ride-hailing application backend built with Node.js and MongoDB. Features include real-time ride tracking, user authentication, driver management, and payment processing.",
        links: {
            github: "https://github.com/Syedsamid/uberBackend",
        },
    },
    {
        img: project3,
        title: "Amazon Backend",
        description: "An e-commerce backend system for an Amazon-like platform, built with Node.js, Express, and MongoDB. Supports product management, user authentication, order processing, and payment gateway integration.",
        links: {
            github: "https://github.com/Syedsamid/amazonBackend",
        },
    },
];

const Portfolio = () => {
    return (
        <div className="max-w-[1100px] mx-auto px-6 py-12 md:py-20" id="portfolio">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-200 text-center mb-12">Projects</h2>

            {projects.map((project, index) => (
                <div key={index}
                    className={`flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} items-center gap-6 mb-16`}>
                    
                    <div className="w-full md:w-1/2">
                        <img
                            src={project.img}
                            alt={project.title}
                            className="w-full h-52 md:h-64 object-cover rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
                        />
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4">
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-4">{project.title}</h3>
                        <p className="text-gray-300 mb-6 text-sm md:text-base">{project.description}</p>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href={project.links.github}
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-300 text-lg">
                                <AiOutlineGithub className="text-2xl" /> GitHub
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Portfolio;

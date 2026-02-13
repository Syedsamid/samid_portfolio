import React from "react";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { motion } from "framer-motion";

const Contact = () => {
    return (
        <div className="px-6 max-w-[1000px] mx-auto md:my-12 flex flex-col items-center text-center" id="contact">
            <div className="text-gray-300 w-full md:w-3/4 lg:w-2/3">
                <div className="my-6">
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        About <span className="text-purple-500">Me</span>
                    </h3>
                    <p className="text-center md:text-justify leading-8 text-base md:text-lg text-gray-200">
                        I’m Samid, a recent Computer Science graduate (2024) passionate about full-stack web development and Web3.
                        I’ve built advanced projects using HTML, CSS, and JavaScript, and I’m skilled in C and C++ with a strong problem-solving mindset.
                        Eager to learn and take on new challenges, I’m looking for opportunities to grow, contribute, and add value to a team.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row justify-center mt-10 gap-6 md:gap-10">
                    <div className="bg-gray-800/60 p-6 rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            11<span>+</span>
                        </h3>
                        <p className="text-sm md:text-base text-gray-400">Projects</p>
                    </div>

                    <div className="bg-gray-800/60 p-6 rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            6<span>+</span>
                        </h3>
                        <p className="text-sm md:text-base text-gray-400">
                            Months of Experience
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;



    {/* <form
                    action="https://getform.io/f/placeYourEndpointHere"
                    method="POST"
                    className="max-w-xl p-8 rounded-lg bg-purple-700/20 shadow-lg"
                    id="form"
                >
                    <p className="text-gray-100 font-bold text-xl mb-2 text-center">
                        Let's Connect!
                    </p>
                    <input
                        type="text"
                        id="name"
                        placeholder="Your Name ..."
                        name="name"
                        className="mb-4 w-full rounded-md text-white border-2 border-purple-600 p-3  focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                        type="email"
                        id="email"
                        placeholder="Your Email ..."
                        name="email"
                        className="mb-4 w-full rounded-md text-white border-2 border-purple-600 p-3  focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <textarea
                        name="textarea"
                        id="textarea"
                        cols="30"
                        rows="4"
                        placeholder="Your Message ..."
                        className="mb-4 w-full rounded-md text-white border-2 border-purple-600 p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <button
                        type="submit"
                        className="w-full py-3 rounded-md text-gray-100 font-semibold text-xl bg-purple-600 hover:bg-purple-700 transition-colors duration-300"
                    >
                        Send Message
                    </button>
                </form> */}
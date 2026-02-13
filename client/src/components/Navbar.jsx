import React, { useState, useEffect } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [nav, setNav] = useState(false);

    const toggleNav = () => {
        setNav(!nav);
        document.body.classList.toggle('overflow-hidden', !nav);
    };

    const closeNav = () => {
        setNav(false);
        document.body.classList.remove('overflow-hidden');
    };

    useEffect(() => {
        return () => document.body.classList.remove('overflow-hidden');
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-lg z-50">
            <div className="max-w-[1300px] mx-auto flex justify-between text-gray-200 text-lg items-center px-6 md:px-12 h-16 md:h-20">
                <a href="#" className="text-2xl font-bold">Samid</a>


                <ul className="hidden md:flex gap-12 text-xl cursor-pointer">
                    <li><Link to="skills" smooth={true} offset={50} duration={500}>About</Link></li>
                    <li><Link to="portfolio" smooth={true} offset={50} duration={500}>Portfolio</Link></li>
                    <li><Link to="contact" smooth={true} offset={50} duration={500}>Contact</Link></li>
                </ul>

                <div onClick={toggleNav} className="md:hidden z-50 text-gray-200 cursor-pointer">
                    {nav ? <AiOutlineClose size={30} /> : <AiOutlineMenu size={30} />}
                </div>


                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: nav ? '0%' : '100%' }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className={`fixed right-0 top-0 w-3/4 sm:w-1/2 h-screen bg-gray-900 text-white z-40 shadow-lg transition-transform duration-300`}
                >
                    <ul className="text-center font-semibold text-2xl space-y-8 mt-24">
                        <li><Link to="skills" onClick={closeNav} smooth={true} offset={50} duration={500} className="block py-4">About</Link></li>
                        <li><Link to="portfolio" onClick={closeNav} smooth={true} offset={50} duration={500} className="block py-4">Portfolio</Link></li>
                        <li><Link to="contact" onClick={closeNav} smooth={true} offset={50} duration={500} className="block py-4">Contact</Link></li>
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default Navbar;

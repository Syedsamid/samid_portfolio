import React from 'react'
import { motion } from 'framer-motion'

const experiences = [
    {
        company: 'ABH Smart IT Solutions',
        period: '2023',
        description: 'Working as a developer, focusing on building and maintaining web applications using modern technologies like React.js, Tailwind CSS, and backend frameworks. Collaborated with cross-functional teams to deliver high-quality software solutions.',
    },
    {
        company: 'Code For India',
        period: '2025 - Present',
        description: 'Providing freelance web development in front-end development with React.js, UI/UX design using Tailwind CSS, and animations with Framer Motion. Working with clients to create custom, responsive, and visually appealing websites.',
    }
]

const Experience = () => {
    return (
        <div className='px-4 md:px-8 py-8 max-w-[600px] w-full mx-auto'>
            <h1 className='text-3xl md:text-4xl text-gray-200 font-bold text-center mb-8'>Experience</h1>
            <motion.div className='space-y-6'>
                {experiences.map((experience, index) => (
                    <motion.div
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1 }}
                        className='border border-purple-600 p-6 rounded-lg shadow-md
                        hover:shadow-xl transition-shadow duration-300 bg-purple-700/10 w-full'
                    >
                        <h2 className='text-gray-100 text-xl md:text-2xl font-semibold text-center md:text-left'>{experience.company}</h2>
                        <p className='text-gray-300 text-center md:text-left'>{experience.period}</p>
                        <p className='text-gray-400 mt-4 text-sm md:text-base text-center md:text-left'>{experience.description}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}

export default Experience

import React from 'react'
import { FaGithubSquare, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='max-w-[1300px] mx-auto flex flex-col md:flex-row justify-between items-center md:items-start p-4 md:p-20 text-sm md:text-lg mt-12 space-y-6 md:space-y-0'>
        <div className='space-y-4 text-center md:text-left'>
            <h3 className='text-2xl text-gray-200 font-semibold'>Syed Samid</h3>
            
            <div className='flex gap-6 text-gray-400 text-4xl justify-center md:justify-start'>
                <a target="_blank" href="https://github.com/Syedsamid" rel="noopener noreferrer"><FaGithubSquare /></a>
                <a target="_blank" href="https://www.linkedin.com/in/syedsamid" rel="noopener noreferrer"><FaLinkedin /></a>
                <a target="_blank" href="https://wa.me/1234567890" rel="noopener noreferrer"><FaWhatsapp /></a>
            </div>
        </div>

        <div className='text-center md:text-right'>
            <p className='text-gray-400'>@samid#20</p>
            <p className='text-gray-400'>samidsyed1720@gmail.com</p>
        </div>
    </div>
  )
}

export default Footer

import React from "react";
import profile from "../assets/samidimgage.png"
import { TypeAnimation } from "react-type-animation";
import ShinyEffect from "./ShinyEffect";
import { FaXTwitter } from "react-icons/fa6";
import {
    AiOutlineGithub,
    AiOutlineFacebook,
    AiOutlineLinkedin,
} from "react-icons/ai";
import {
    DiCss3,
    DiHtml5,
    DiBootstrap,
    DiJavascript1,
    DiNodejsSmall,
    DiReact,
    DiMongodb,
} from "react-icons/di";
import { motion } from "framer-motion";


const Hero = () => {
    return (
        <div className="mt-24 max-w-[1200px] mx-auto relative">
            <div className="grid md:grid-cols-2 place-items-center gap-8">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <TypeAnimation
                        sequence={[
                            "Web Dev",
                            1000,
                            "Full Stack Web Developer",
                            1000,
                        ]}
                        speed={50}
                        repeat={Infinity}
                        className="font-bold text-gray-400 text-xl md:text-8xl italic- mb-4"
                    />

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-gray-200 md:text-8xl text-8xl tracking-tight mb-4"
                    >
                        HEY, I AM <br />
                        <span className="text-purple-500 text-4xl">SYED SAMID SAUD</span>
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 1 }}
                        className="text-gray-300 max-w-[300px] md:max-w-[500px] md:text-2xl text-lg mb-6"
                    >
                        I am Fullstack Web Developer
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 1.5 }}
                        className="flex flex-row items-center gap-6 my-4 md:mb-0"
                    >
                        {/* <motion.button whileHover={{ scale: 1.05, boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.3)" }}
                            className="z-10 cursor-pointer font-bold text-gray-200 md:w-auto p-4 border
                                border-purple-400 rounded-xl"
                        >
                            Resume
                        </motion.button> */}

                        <div className="flex gap-6 flex-row text-4xl md:text-6xl text-purple-400 z-20">
                            <motion.a whileHover={{ scale: 1.2 }} target="_blank" href="https://github.com/Syedsamid">
                                <AiOutlineGithub />
                            </motion.a>

                            <motion.a whileHover={{ scale: 1.2 }} target="_blank" href="https://x.com/Syedsamid_20?t=Q9lud_Z-PjtPQ5BEc4Tr2w&s=08">
                                <FaXTwitter />
                            </motion.a>

                            <motion.a whileHover={{ scale: 1.2 }} target="_blank" href="https://www.linkedin.com/in/syedsamid?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                                <AiOutlineLinkedin />
                            </motion.a>

                            <motion.a whileHover={{ scale: 1.2 }} target="_blank" href="https://www.facebook.com/syed.samid.96">
                                <AiOutlineFacebook />
                            </motion.a>
                        </div>
                    </motion.div>
                </motion.div>


                <motion.img
                    src={profile}
                    className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover mx-auto md:ml-auto"
                    initial={{ opacity: 0, scale: 0.8, x: 50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                />


            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 2 }}
                className="flex flex-row text-7xl px-12 md:px-0 w-full justify-center items-center py-24"
            >
                <p className="text-gray-200 mr-6">My Tech Stack</p>
                <DiHtml5 className="text-orange-600 mx-2" />
                <DiCss3 className="text-blue-600 mx-2" />
                <DiBootstrap className="text-blue-600 mx-2" />
                <DiJavascript1 className="text-yellow-500 mx-2" />
                <DiReact className="text-blue-500 mx-2" />
                <DiNodejsSmall className="text-green-500 mx-2" />
                <DiMongodb className="text-green-500 mx-2" />

            </motion.div>

            <div className="absolute inset-0 hidden md:block">
                <ShinyEffect left={0} top={0} size={1400} />
            </div>

        </div>
    )
}

export default Hero
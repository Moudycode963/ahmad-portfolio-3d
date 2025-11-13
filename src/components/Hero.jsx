import React from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Stars, Preload } from '@react-three/drei'
import { FiArrowDown } from 'react-icons/fi'

const Background3D = () => (
    <Canvas className="absolute inset-0" style={{ pointerEvents: 'none' }}>
        <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
        />
        <Preload all />
    </Canvas>
)

export default function Hero() {
    const scrollToSection = (href) => {
        const id = href.replace('#', '')
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
            <Background3D />

            <div className="relative z-10 text-center px-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-accent-blue via-primary-blue to-accent-purple bg-clip-text text-transparent">
                        Ahmad Abo Shameh
                    </h1>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                    <h2 className="text-xl md:text-2xl text-gray-300 mb-2">Web Developer & Application Developer</h2>
                    <p className="text-gray-400 mb-8 text-lg">Turning ideas into interactive, elegant, and efficient web experiences.</p>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex gap-4 justify-center flex-wrap">
                    <button onClick={() => scrollToSection('#projects')} className="px-8 py-3 bg-gradient-to-r from-primary-blue to-accent-purple rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-primary-blue transition-all">
                        View My Work
                    </button>
                    <button onClick={() => scrollToSection('#contact')} className="px-8 py-3 border-2 border-primary-blue rounded-lg text-primary-blue font-semibold hover:bg-primary-blue hover:text-white transition-all">
                        Contact Me
                    </button>
                </motion.div>
            </div>

            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
                <FiArrowDown className="text-primary-blue text-2xl" />
            </motion.div>
        </section>
    )
}

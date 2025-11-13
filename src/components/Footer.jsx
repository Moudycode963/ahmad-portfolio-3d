import React from 'react'
import { motion } from 'framer-motion'

export default function Footer() {
    const currentYear = new Date().getFullYear()
    return (
        <footer className="relative z-10 bg-dark-darker border-t border-primary-blue/20">
            <div className="max-w-6xl mx-auto px-4 py-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-center gap-4"
                >
                    <div className="text-gray-400">
                        <p>© {currentYear} Ahmad Abo Shameh. All rights reserved.</p>
                    </div>
                    <div className="flex gap-4">
                        <a href="#home" className="text-gray-400 hover:text-accent-blue transition-colors">
                            Home
                        </a>
                        <span className="text-gray-600">•</span>
                        <a href="#about" className="text-gray-400 hover:text-accent-blue transition-colors">
                            About
                        </a>
                        <span className="text-gray-600">•</span>
                        <a href="#projects" className="text-gray-400 hover:text-accent-blue transition-colors">
                            Projects
                        </a>
                        <span className="text-gray-600">•</span>
                        <a href="#contact" className="text-gray-400 hover:text-accent-blue transition-colors">
                            Contact
                        </a>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}

import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'

export default function Projects() {
    const projects = [
        {
            title: '3D Portfolio Website',
            description: 'A modern, interactive 3D portfolio showcasing web development skills with smooth animations and responsive design.',
            tech: ['React', 'Three.js', 'TailwindCSS', 'Framer Motion'],
            github: 'https://github.com/Moudycode963',
            icon: '🎨',
        },
        {
            title: 'REST API To-Do App',
            description: 'Full-stack web application for task management with a clean UI, REST API backend, and database integration.',
            tech: ['React', 'Node.js', 'Express', 'MongoDB'],
            github: 'https://github.com/Moudycode963',
            icon: '✅',
        },
        {
            title: 'Weather Dashboard',
            description: 'Real-time weather application with location-based data, current conditions, and forecast display.',
            tech: ['React', 'JavaScript', 'API', 'TailwindCSS'],
            github: 'https://github.com/Moudycode963',
            icon: '🌤️',
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    }

    return (
        <section id="projects" className="relative z-10 py-20 bg-gradient-to-b from-transparent via-dark-darker/50 to-transparent">
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent"
                >
                    Featured Projects
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-xl group hover:shadow-lg hover:shadow-primary-blue transition-all border border-primary-blue/20 hover:border-primary-blue/50"
                        >
                            <div className="text-5xl mb-4">{project.icon}</div>
                            <h3 className="text-2xl font-bold text-accent-blue mb-3">{project.title}</h3>
                            <p className="text-gray-300 mb-6 text-sm">{project.description}</p>

                            <div className="mb-6">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-3 py-1 bg-primary-blue/20 text-accent-blue rounded-full text-xs font-semibold">
                      {tech}
                    </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 bg-primary-blue/20 text-primary-blue rounded-lg hover:bg-primary-blue hover:text-white transition-all"
                                >
                                    <FiGithub /> GitHub
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

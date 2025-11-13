import React from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaPython, FaDocker, FaLinux, FaGit, FaDatabase, FaJava } from 'react-icons/fa'
import { SiPhp, SiJavascript, SiHtml5, SiCss3 } from 'react-icons/si'

export default function Skills() {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: '🎨',
            skills: [
                { name: 'React.js', icon: FaReact },
                { name: 'JavaScript', icon: SiJavascript },
                { name: 'HTML5', icon: SiHtml5 },
                { name: 'CSS3', icon: SiCss3 },
                { name: 'TailwindCSS', icon: null },
            ],
        },
        {
            title: 'Backend',
            icon: '⚙️',
            skills: [
                { name: 'Python', icon: FaPython },
                { name: 'PHP', icon: SiPhp },
                { name: 'Java', icon: FaJava }, // ⬅️ changed from SiJava to FaJava
                { name: 'REST API', icon: null },
            ],
        },
        {
            title: 'Tools & DevOps',
            icon: '🛠️',
            skills: [
                { name: 'Docker', icon: FaDocker },
                { name: 'Linux', icon: FaLinux },
                { name: 'Git', icon: FaGit },
                { name: 'SQL', icon: FaDatabase },
            ],
        },
        {
            title: 'Systems',
            icon: '🖥️',
            skills: [
                { name: 'Windows Server', icon: null },
                { name: 'Networking', icon: null },
                { name: 'Virtual Machines', icon: null },
            ],
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    }

    return (
        <section id="skills" className="relative z-10 py-20 bg-gradient-to-b from-transparent via-dark-darker/50 to-transparent">
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent"
                >
                    Skills & Technologies
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="glass p-6 rounded-xl group hover:shadow-lg hover:shadow-primary-blue transition-all"
                        >
                            <div className="text-4xl mb-4">{category.icon}</div>
                            <h3 className="text-xl font-bold text-accent-blue mb-6">{category.title}</h3>
                            <div className="space-y-3">
                                {category.skills.map((skill, i) => (
                                    <div key={i} className="flex items-center gap-3 group/item">
                                        {skill.icon ? (
                                            <skill.icon className="text-primary-blue text-lg" />
                                        ) : (
                                            <div className="w-5 h-5 bg-primary-blue/30 rounded-full"></div>
                                        )}
                                        <span className="text-gray-300 group-hover/item:text-accent-blue transition-colors">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
        },
    }

    const techStacks = [
        { title: 'Frontend', items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'TailwindCSS'] },
        { title: 'Backend', items: ['Python', 'PHP', 'Java', 'REST API'] },
        { title: 'Tools', items: ['Docker', 'Linux', 'Git', 'SQL'] },
        { title: 'Systems', items: ['Windows Server', 'Networking', 'Virtual Machines'] },
    ]

    return (
        <section id="about" className="relative z-10 py-20 bg-gradient-to-b from-transparent via-dark to-transparent">
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent"
                >
                    About Me
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-4">
                            Currently training as a <span className="text-accent-blue font-semibold">Fachinformatiker für Anwendungsentwicklung</span> in Berlin, I'm passionate about building modern, scalable web applications.
                        </motion.p>
                        <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-4">
                            With hands-on experience in IT support, application development, and web technologies, I combine creativity with problem-solving and detail-oriented coding.
                        </motion.p>
                        <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-4">
                            I'm passionate about learning new technologies and bringing a positive mindset to every project. Strong communication and a genuine love for technology drive everything I do.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass p-8 rounded-xl"
                    >
                        <div className="text-center mb-4">
                            <div className="text-6xl mb-2">💻</div>
                            <h3 className="text-xl font-semibold text-accent-blue">Passionate Developer</h3>
                        </div>
                        <p className="text-gray-400 text-center">
                            Building digital experiences with modern technologies and a focus on clean, maintainable code.
                        </p>
                    </motion.div>
                </div>

                {/* Tech Stack */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-2xl font-bold mb-8 text-center text-accent-blue">Tech Stack</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {techStacks.map((stack, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass p-6 rounded-lg"
                            >
                                <h4 className="text-accent-blue font-semibold mb-4">{stack.title}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {stack.items.map((item, i) => (
                                        <span key={i} className="px-3 py-1 bg-primary-blue/20 text-accent-blue rounded-full text-sm">
                      {item}
                    </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

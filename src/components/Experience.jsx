import React from 'react'
import { motion } from 'framer-motion'
import { MdWork } from 'react-icons/md'

export default function Experience() {
    const experiences = [
        {
            position: 'IT First Level Support',
            company: 'INFOSYS GmbH',
            year: '2023',
            description: 'Provided technical support for Mercedes-Benz employees, solving IT-related issues quickly and efficiently. Gained valuable experience in troubleshooting, customer communication, and IT infrastructure management.',
            color: 'from-primary-blue to-accent-purple',
        },
        {
            position: 'Consulting Mitarbeiter',
            company: 'OPTIMAL SYSTEMS GmbH',
            year: '2017–2020',
            description: 'Supported internal IT projects, provided customer service, and optimized workflows. Collaborated with cross-functional teams to improve processes and deliver high-quality solutions.',
            color: 'from-accent-purple to-accent-blue',
        },
    ]

    return (
        <section id="experience" className="relative z-10 py-20 bg-gradient-to-b from-transparent via-dark to-transparent">
            <div className="max-w-4xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent"
                >
                    Experience
                </motion.h2>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-blue to-accent-purple"></div>

                    <div className="space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${
                                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                            >
                                <div className="hidden md:flex md:w-1/2"></div>
                                <div className="md:w-1/2">
                                    <div className="glass p-8 rounded-xl group hover:shadow-lg hover:shadow-primary-blue transition-all">
                                        <div className="flex items-start gap-4">
                                            <div className={`p-3 rounded-lg bg-gradient-to-r ${exp.color} text-white`}>
                                                <MdWork className="text-2xl" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-accent-blue">{exp.position}</h3>
                                                <p className="text-primary-blue font-semibold text-lg">{exp.company}</p>
                                                <p className="text-gray-400 text-sm mb-3">{exp.year}</p>
                                                <p className="text-gray-300">{exp.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:hidden w-8 h-8 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

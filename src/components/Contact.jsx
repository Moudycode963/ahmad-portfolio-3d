import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (formData.name && formData.email && formData.message) {
            setSubmitted(true)
            setTimeout(() => {
                setFormData({ name: '', email: '', message: '' })
                setSubmitted(false)
            }, 3000)
        }
    }

    const socialLinks = [
        {
            name: 'Email',
            icon: FiMail,
            href: 'mailto:moudycode49@gmail.com',
            label: 'moudycode49@gmail.com',
        },
        {
            name: 'LinkedIn',
            icon: FiLinkedin,
            href: 'https://linkedin.com/in/abo-shameh',
            label: 'linkedin.com/in/abo-shameh',
        },
        {
            name: 'GitHub',
            icon: FiGithub,
            href: 'https://github.com/Moudycode963',
            label: 'github.com/Moudycode963',
        },
    ]

    return (
        <section id="contact" className="relative z-10 py-20 bg-gradient-to-b from-transparent via-dark to-transparent">
            <div className="max-w-4xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent"
                >
                    Let's Connect
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-center text-gray-400 mb-16 text-lg"
                >
                    Let's build something great together — I'm open to collaborations, projects, or job opportunities!
                </motion.p>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 rounded-xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-300 mb-2 font-semibold">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-dark-darker border border-primary-blue/30 rounded-lg text-white focus:border-primary-blue focus:outline-none transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-300 mb-2 font-semibold">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-dark-darker border border-primary-blue/30 rounded-lg text-white focus:border-primary-blue focus:outline-none transition-colors"
                                    placeholder="Your Email"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-300 mb-2 font-semibold">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-2 bg-dark-darker border border-primary-blue/30 rounded-lg text-white focus:border-primary-blue focus:outline-none transition-colors resize-none"
                                    placeholder="Your Message"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-gradient-to-r from-primary-blue to-accent-purple rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-primary-blue transition-all"
                            >
                                {submitted ? '✓ Message Sent!' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {socialLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ x: 10 }}
                                className="glass p-6 rounded-xl flex items-center gap-4 group hover:shadow-lg hover:shadow-primary-blue transition-all"
                            >
                                <link.icon className="text-3xl text-primary-blue group-hover:text-accent-purple transition-colors" />
                                <div>
                                    <h3 className="text-accent-blue font-semibold">{link.name}</h3>
                                    <p className="text-gray-400 text-sm group-hover:text-accent-blue transition-colors">{link.label}</p>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

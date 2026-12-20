'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa'

const contactDetails = [
    {
        icon: Mail,
        label: 'Email',
        value: 'securemeetings.sahal@gmail.com',
        href: 'mailto:securemeetings.sahal@gmail.com',
    },
    {
        icon: Phone,
        label: 'Phone',
        value: '+92 347 2646872',
        href: 'tel:+923472646872',
    },
    {
        icon: FaLinkedin,
        label: 'LinkedIn',
        value: 'Connect with me',
        href: 'https://www.linkedin.com/in/sardar-m-sahal-shehzad-184109399',
    },
];

export default function Contact() {
    return (
        <section id="contact" className="section-container py-24">
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mx-auto max-w-3xl text-center"
            >
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
                    Get In Touch
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    Let's Build Something <span className="text-[#d4af37]">Great.</span>
                </h2>

                <p className="mx-auto mb-12 max-w-xl text-gray-400">
                    Have a project idea, collaboration opportunity, or just want to
                    connect? Feel free to reach out. I'd love to hear from you!
                </p>

                <div className="grid gap-4 text-left sm:grid-cols-3">
                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                target={item.label === 'LinkedIn' ? '_blank' : undefined}
                                rel={item.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="group rounded-xl border border-white/10 bg-white/3 p-5 transition-all duration-300 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/5"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <Icon className="text-[#d4af37]" size={23} />
                                    <ArrowUpRight
                                        size={18}
                                        className="text-gray-500 transition group-hover:text-[#d4af37]"
                                    />
                                </div>

                                <p className="mb-2 text-sm text-gray-500">{item.label}</p>
                                <p className="break-all text-sm font-medium text-white">
                                    {item.value}
                                </p>
                            </motion.a>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}

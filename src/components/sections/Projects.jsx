"use client";

import { motion } from "framer-motion";
import {
    ArrowUpRight,
    ExternalLink,
    FolderCode,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/projects";

export default function Projects() {
    return (
        <section
            id="projects"
            className="border-t border-white/5 py-28"
        >
            <div className="section-container">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-[#d4af37]">
                        What I've Built
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        Featured <span className="text-[#d4af37]">Projects.</span>
                    </h2>

                    <p className="mt-5 max-w-xl leading-8 text-gray-400">
                        A selection of projects where I turn ideas into
                        functional and meaningful digital experiences.
                    </p>

                    <div className="mt-5 h-1 w-20 rounded-full bg-[#d4af37]" />
                </motion.div>

                {/* Project Cards */}
                <div className="grid gap-8 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                            }}
                            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101010] transition duration-300 hover:-translate-y-2 hover:border-[#d4af37]/40"
                        >
                            {/* Project Preview */}
                            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-linear-to-br from-[#171717] via-[#111111] to-[#30250c]">
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d4af37_1px,transparent_1px)] bg-size-[24px_24px]" />

                                <div className="relative flex flex-col items-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-black/50 text-[#d4af37] transition duration-500 group-hover:scale-110">
                                        <FolderCode size={38} />
                                    </div>

                                    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gray-400">
                                        {project.category}
                                    </p>
                                </div>

                                {project.featured && (
                                    <span className="absolute right-5 top-5 rounded-full border border-[#d4af37]/30 bg-black/70 px-3 py-1 text-xs text-[#d4af37]">
                                        Featured Project
                                    </span>
                                )}
                            </div>

                            {/* Project Details */}
                            <div className="p-7">
                                <div className="flex items-start justify-between gap-4">
                                    <h3 className="text-2xl font-bold text-white transition group-hover:text-[#d4af37]">
                                        {project.title}
                                    </h3>

                                    <ArrowUpRight
                                        size={22}
                                        className="shrink-0 text-[#d4af37]"
                                    />
                                </div>

                                <p className="mt-4 min-h-20 text-sm leading-7 text-gray-400">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-md border border-white/10 bg-white/3 px-3 py-2 text-xs text-gray-300"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-8 flex flex-wrap gap-4 border-t border-white/10 pt-6">
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm font-medium text-[#d4af37] transition hover:text-white"
                                        >
                                            <ExternalLink size={17} />
                                            Live Demo
                                        </a>
                                    )}

                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-[#d4af37]"
                                    >
                                        <FaGithub size={17} />
                                        Source Code
                                    </a>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* GitHub CTA */}
                <div className="mt-14 text-center">
                    <a
                        href="https://github.com/Sardar-9873"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm text-white transition hover:border-[#d4af37] hover:text-[#d4af37]"
                    >
                        Explore More on GitHub
                        <ArrowUpRight size={17} />
                    </a>
                </div>

            </div>
        </section>
    );
}

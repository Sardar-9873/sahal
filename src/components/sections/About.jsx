"use client";

import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description:
      "Building responsive and scalable web applications using modern technologies.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Exploring new technologies, improving my skills and strengthening my fundamentals.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Turning ideas into practical solutions through logical thinking and clean code.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 py-28"
    >
      <div className="section-container">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-[#d4af37]">
            Get To Know Me
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            About <span className="text-[#d4af37]">Me.</span>
          </h2>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#d4af37]" />
        </motion.div>

        {/* About Content */}
        <div className="grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mb-6 text-2xl font-semibold leading-relaxed sm:text-3xl">
              Turning ideas into
              <span className="text-[#d4af37]"> digital experiences.</span>
            </h3>

            <div className="space-y-5 text-base leading-8 text-gray-400">
              <p>
                I'm Sahal, a junior MERN Stack Developer passionate
                about building modern, responsive and user-friendly
                web applications.
              </p>

              <p>
                My development journey started with frontend
                technologies, where I developed an interest in
                creating clean interfaces and meaningful user
                experiences. Gradually, I expanded my skills into
                backend development and full-stack application
                development.
              </p>

              <p>
                I work with technologies like React, Next.js,
                JavaScript, Node.js, Express.js and MongoDB.
                I enjoy learning, experimenting with new ideas
                and building projects that solve real-world problems.
              </p>

              <p>
                Alongside development, I'm also pursuing my studies
                in Biology, which keeps me curious and encourages
                me to think beyond a single field.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {["Clean Code", "Problem Solving", "Full Stack Development"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#d4af37]/20 bg-[#d4af37]/5 px-4 py-2 text-xs text-[#d4af37]"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="space-y-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="group rounded-2xl border border-white/10 bg-[#101010] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d4af37]/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4af37]/10 text-[#d4af37] transition group-hover:bg-[#d4af37] group-hover:text-black">
                    <Icon size={24} />
                  </div>

                  <h4 className="mb-2 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

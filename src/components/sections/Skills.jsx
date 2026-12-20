"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

import { skillCategories } from "@/data/skills";

const icons = [Code2, Server, Wrench];

export default function Skills() {
  return (
    <section
      id="skills"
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
            My Expertise
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Tech <span className="text-[#d4af37]">Stack.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-400">
            Technologies and tools I use to bring ideas to life
            and build modern web applications.
          </p>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#d4af37]" />
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group rounded-2xl border border-white/10 bg-[#101010] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d4af37]/40 hover:shadow-xl hover:shadow-[#d4af37]/5"
              >
                {/* Icon */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#d4af37]/10 text-[#d4af37] transition group-hover:bg-[#d4af37] group-hover:text-black">
                    <Icon size={27} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-gray-600 transition group-hover:text-[#d4af37]"
                  />
                </div>

                {/* Category Info */}
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {category.description}
                </p>

                {/* Technologies */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-gray-300 transition hover:border-[#d4af37]/40 hover:text-[#d4af37]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

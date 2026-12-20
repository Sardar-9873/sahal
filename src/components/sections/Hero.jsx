"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code,
  Terminal,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-[140px]" />

      <div className="section-container relative grid items-center gap-16 py-20 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d4af37]" />
            <span className="text-xs tracking-wider text-[#d4af37]">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          <p className="mb-4 text-lg text-gray-400">
            Assalamu Alaikum, I'm
          </p>

          <h1 className="text-5xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            M. Sahal Shehzad
            <span className="gold-text">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold leading-snug text-gray-300 sm:text-3xl">
            MERN Stack
            <span className="gold-text"> Developer</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            I build modern, responsive and scalable web applications
            with a focus on clean code, intuitive interfaces and
            meaningful user experiences.
          </p>

          <p className="mt-5 text-sm font-medium italic tracking-wide text-[#d4af37]">
            "Built Before AI. Better With AI."
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-[#d4af37] px-7 py-3.5 font-semibold text-black transition hover:bg-[#f0cc63]"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-medium text-white transition hover:border-[#d4af37] hover:text-[#d4af37]"
            >
              Let's Connect
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-xs uppercase tracking-widest text-gray-500">
              Follow me
            </span>

            <a
              href="https://github.com/Sardar-9873"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-[#d4af37]"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/sardar-m-sahal-shehzad-184109399/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-[#d4af37]"
            >
              <FaLinkedin size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-[#d4af37]/10 blur-[100px]" />

          <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#101010] shadow-2xl shadow-black/50">

            {/* Profile Image */}
            <div className="relative h-72 overflow-hidden sm:h-80">
              <Image
                src="/images/sahal.webp"
                alt="Sahal - MERN Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover object-top"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#101010] via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5">
                <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37]">
                  The Developer
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  Sahal<span className="text-[#d4af37]">.</span>
                </h3>
              </div>
            </div>

            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>

              <span className="text-xs text-gray-500">
                sahal.dev
              </span>

              <Terminal size={17} className="text-[#d4af37]" />
            </div>

            {/* Code Content */}
            <div className="space-y-6 p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#d4af37]/10 p-3">
                  <Code size={25} className="text-[#d4af37]" />
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Developer Profile
                  </h3>
                  <p className="text-xs text-gray-500">
                    Building with passion
                  </p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-sm leading-7">
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-[#d4af37]">developer</span>{" "}
                  = {"{"}
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">name:</span>{" "}
                  <span className="text-green-400">"Sahal"</span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">role:</span>{" "}
                  <span className="text-green-400">
                    "MERN Stack Developer"
                  </span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">passion:</span>{" "}
                  <span className="text-green-400">
                    "Building Web Apps"
                  </span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">mindset:</span>{" "}
                  <span className="text-green-400">
                    "Always Learning"
                  </span>
                </p>

                <p>{"};"}</p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Sparkles size={16} className="text-[#d4af37]" />
                    Current Focus
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-6 -right-5 rounded-xl border border-[#d4af37]/30 bg-[#151515] px-5 py-3 shadow-xl sm:-right-8">
            <p className="text-xs text-gray-500">My Philosophy</p>
            <p className="mt-1 text-sm text-[#d4af37]">
              Learn. Build. Improve.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 transition hover:text-[#d4af37] md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>
        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}

import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="border-t border-white/10 px-6 py-8">
            <div className="section-container flex flex-col items-center justify-between gap-5 sm:flex-row">
                <p className="text-sm text-gray-500">
                    © 2026 <span className="text-[#d4af37]">Sahal</span>. All rights reserved.
                </p>

                <p className="text-sm text-gray-500">
                    Built Before AI. <span className="text-[#d4af37]">Better With AI.</span>
                </p>

                <div className="flex gap-5">
                    <a
                        href="https://github.com/Sardar-9873"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-gray-400 transition hover:text-[#d4af37]"
                    >
                        <FaGithub size={20} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/sardar-m-sahal-shehzad-184109399"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-gray-400 transition hover:text-[#d4af37]"
                    >
                        <FaLinkedin size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
}

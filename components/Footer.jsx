import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const footerLinks = [
    {
      title: "General",
      links: ["Home", "About", "Work", "Services"],
    },
    {
      title: "More",
      links: ["Book a call", "Links", "RSS"],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-primary/30 px-8 md:px-20 py-14">
      {/* subtle glow background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.07),transparent)]" />

      <div className="flex flex-col md:flex-row justify-between gap-12">
        {/* Left Section */}
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-extrabold tracking-tight text-white transition-transform duration-300 hover:scale-110">
              NG
            </div>
          </div>
          <p className="mt-4 text-gray-400 leading-relaxed">
            I'm Khushi – a full-stack developer, freelancer & problem
            solver. Thanks for checking out my site!
          </p>
        </div>

        {/* Right Section */}
        <div className="flex gap-16 md:justify-end w-full">
          {footerLinks.map((section) => (
            <div key={section.title} className="min-w-[100px]">
              <h4 className="text-white font-semibold mb-4 text-lg tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li
                    key={link}
                    className="group cursor-pointer transition-transform duration-200 hover:translate-x-1"
                  >
                    <a
                      href="#"
                      className="text-gray-400 group-hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
        <p className="text-gray-400 hover:text-white transition-colors duration-300">
          © 2025 Khushi. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-5 mt-4 md:mt-0">
          <a
            href="https://github.com/khushi-obdure"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group"
          >
            <FaGithub
              size={22}
              className="text-gray-400 group-hover:text-white transition-colors duration-300"
            />
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              GitHub
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/khushi-maheshwari-53a826238/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group"
          >
            <FaLinkedin
              size={22}
              className="text-gray-400 group-hover:text-white transition-colors duration-300"
            />
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              LinkedIn
            </span>
          </a>
        </div>
      </div>

      {/* Subtle animated gradient border at top */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gray-500/50 to-transparent animate-pulse" />
    </footer>
  );
}

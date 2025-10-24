import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiHome,
  HiUser,
  HiViewColumns,
  HiRectangleGroup,
  HiChatBubbleBottomCenterText,
  HiEnvelope,
} from "react-icons/hi2";

// nav data
export const navData = [
  { name: "home", path: "#home", Icon: HiHome },
  { name: "about", path: "#about", Icon: HiUser },
  { name: "services", path: "#services", Icon: HiRectangleGroup },
  { name: "work", path: "#work", Icon: HiViewColumns },
  {
    name: "testimonials",
    path: "#testimonials",
    Icon: HiChatBubbleBottomCenterText,
  },
  { name: "contact", path: "#contact", Icon: HiEnvelope },
];


const Nav = () => {
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const section = document.querySelector(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 left-0 w-screen z-50  bg-primary/30 backdrop-blur-md">
      <div className="max-w-[1920px] mx-auto flex items-center justify-center gap-x-10 h-[80px] text-2xl px-8">
        {navData.map((link, i) => (
          <button
            key={i}
            onClick={(e) => handleScroll(e, link.path)}
            className="relative flex items-center text-white group transition-all duration-300 hover:text-accent"
          >
            {/* tooltip */}
            <div
              role="tooltip"
              className="absolute bottom-full mb-2 hidden group-hover:flex"
            >
              <div className="bg-white relative flex text-primary items-center p-[6px] rounded-[3px] shadow-md">
                <div className="text-[12px] leading-none font-semibold capitalize">
                  {link.name}
                </div>
                <div
                  className="border-solid border-t-white border-t-8 border-x-transparent border-x-[6px] border-b-0 absolute left-1/2 -translate-x-1/2 top-full"
                  aria-hidden
                />
              </div>
            </div>

            {/* icon */}
            <div>
              <link.Icon aria-hidden />
            </div>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Nav;



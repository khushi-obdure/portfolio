import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaAngular,
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
  FaWordpress,
} from "react-icons/fa";
import {
  SiAdobephotoshop,
  SiAdobexd,
  SiFramer,
  SiNextdotjs,
} from "react-icons/si";

import Circles from "./Circles";
import { fadeIn } from "../variants";

export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Web Development",
        icons: [
          FaHtml5,
          FaCss3,
          FaJs,
          FaReact,
          SiNextdotjs,
          SiFramer,
          FaNodeJs,
        
        ],
      },
    ],
  },

  {
    title: "experience",
    info: [
      { title: "Full Stack Developer - Mass Software Practices ", stage: "Sep 2025 - Present" },
      { title: "Full Stack Developer - CodeOver Pvt Ltd ", stage: "Sep 2022 - Sep 2025" },
    ],
  },
  {
    title: "Education",
    info: [
      { title: "B.tech in Computer Science - Shobhit University", stage: "2019-2023" },
      {
        title: "12th - St. Francis School",
        stage: "2018-2019",
      },
      {
        title: "10th - St. Francis School",
        stage: "2016-2017",
      },
    ],
  },
];

const AboutSection = () => {
  const [index, setIndex] = useState(0);

  return (
    <section className="relative w-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      <div className="container mx-auto flex flex-col xl:flex-row items-center gap-x-6">
        {/* Text */}
        <div className="flex-1 flex flex-col justify-center mb-12 xl:mb-0">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            className="h2 mb-6"
          >
            Captivating <span className="text-accent">stories</span> birth
            magnificent designs.
          </motion.h2>

          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            I started my journey as a freelance developer, working with remote
            clients and building impactful digital solutions. Over the past 3+
            years, I’ve grown into a Full Stack MERN and React Native App
            Developer, and I’m currently working full-time in this role. I’ve
            collaborated with agencies, and contributed
            to scalable products for both businesses and consumers. Along with
            web and mobile development, I also have hands-on experience with AWS
            services, enabling me to build and deploy end-to-end solutions.
          </motion.p>

          {/* Counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8 gap-x-6"
          >
            <div className="flex-1 flex flex-col items-center">
              <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                <CountUp start={0} end={3} duration={5} />
              </div>
              <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
              3+  Years of experience
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                <CountUp start={0} end={5} duration={5} />
              </div>
              <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                Satisfied clients
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                <CountUp start={0} end={8} duration={5} />
              </div>
              <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                Finished projects
              </div>
            </div>
            {/* <div className="flex-1 flex flex-col items-center">
              <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                <CountUp start={0} end={8} duration={5} />
              </div>
              <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                Winning awards
              </div>
            </div> */}
          </motion.div>
        </div>

        {/* Info */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          className="flex flex-col w-full xl:max-w-[48%] gap-y-4"
        >
          {/* Tabs */}
          <div className="flex gap-x-4 xl:gap-x-8 mb-4 justify-center xl:justify-start">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`cursor-pointer capitalize xl:text-lg relative ${
                  index === itemI
                    ? "text-accent after:w-full after:bg-accent after:transition-all after:duration-300"
                    : "text-white"
                } after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex flex-col gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex flex-col md:flex-row gap-x-2 items-center text-center text-white/60"
              >
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                {item.stage && <div className="hidden md:flex">-</div>}
                {item.stage && <div>{item.stage}</div>}

                <div className="flex gap-x-4 mt-2 md:mt-0">
                  {item.icons?.map((Icon, iconI) => (
                    <div key={iconI} className="text-2xl text-white">
                      <Icon />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

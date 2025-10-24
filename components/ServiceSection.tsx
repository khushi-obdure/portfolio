import { motion } from "framer-motion";
import Circles from "./Circles";
import { fadeIn } from "../variants";
import ServiceSlider from "./ServiceSlider";
import Bulb from "./Bulb";

// import Bulb from "../../components/Bulb";
// import Circles from "../../components/Circles";
// import ServiceSlider from "../../components/ServiceSlider";
// import { fadeIn } from "../../variants";

export const serviceData = [];

const Services = () => {
  return (
    <div className="h-full bg-primary/30 py-36 flex items-center">
      <Circles />
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-x-8">
          {/* text */}
          <div className="text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 xl:mt-8"
            >
              My services <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 max-w-[400px] mx-auto lg:mx-0"
            >
                I design and build modern, scalable, and user-focused web applications using
  the latest technologies. From crafting responsive frontends to developing
  secure and efficient backends, my goal is to deliver complete digital
  solutions that help brands and businesses grow online.
            </motion.p>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:max-w-[65%]"
          >
            <ServiceSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Services;

import { motion } from "framer-motion";

import ParticlesContainer from "../components/ParticlesContainer";
import ProjectsBtn from "../components/ProjectsBtn";
import AboutSection from "../components/AboutSection";
import Work from "../components/WorkSection";
import Contact from "../components/ContactSection";
import Services from "../components/ServiceSection";
import Testimonials from "../components/TestimonialSection";

import { fadeIn } from "../variants";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="bg-primary/60">
      {/* Hero Section */}
      <section
        id="home"
        className="relative w-full min-h-[80vh] bg-gradient-to-r from-primary/10 via-black/30 to-black/10"
      >
        <div className="text-center flex flex-col justify-center xl:pt-24 xl:text-left h-full container mx-auto gap-6">
          {/* Title */}
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1"
          >
            Building Scalable <br /> Digital Solutions{" "}
            <span className="text-accent">with Code & Creativity</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-10 xl:mb-16 text-lg text-gray-300"
          >
            Hi, I'm Khushi — a Full Stack Web & React Native App
            Developer. I craft responsive web apps and mobile applications that
            provide seamless user experiences. From building RESTful APIs and
            database integrations to designing intuitive mobile interfaces, I
            turn ideas into fully functional digital products.
          </motion.p>

          {/* Button */}
          <div className="flex justify-center xl:hidden relative">
            <ProjectsBtn />
          </div>
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:flex"
          >
            <ProjectsBtn />
          </motion.div>
        </div>
        

        {/* Background Image & Particles */}
        <div className="w-[1280px] h-[80vh] absolute right-0 bottom-0">
          <div
            role="img"
            className="bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0"
            aria-hidden
          />
          <ParticlesContainer />
        </div>
      </section>

      {/* Other Sections with spacing */}
      <section id="about">
        <AboutSection />
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
};

export default Home;

import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";

const HeroText = () => {
  const words = ["Modern", "Secure", "Scalable", "User-Friendly"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
    above: { opacity: 0, y: -10 },
    below: { opacity: 1, y: 0 },
  };

  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
      {/* DesktopView */}
      <div className="flex-col hidden md:flex c-space">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hello, I'm Pratham
        </motion.h1>

        <div className="flex flex-col items-start">
          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            A Developer <br />
            Dedicated to Crafting{" "}
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              className="font-black text-white text-8xl"
            />
          </motion.div>
          <motion.p
            className="text-4xl  font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Websites & Apps
          </motion.p>
        </div>
      </div>

      {/* MobileView */}

      <div className="flex flex-col space-y-6 md:hidden">
        <motion.p
          className="text-4xl font-medium"
          variants={variants}
          initial="above"
          animate="below"
          transition={{ delay: 1 }}
        >
          Hi, I'm Pratham
        </motion.p>
        <div className="space-y-2">
          <motion.p
            className="text-5xl text-neutral-300 font-black"
            variants={variants}
            initial="above"
            animate="below"
            transition={{ delay: 1.2 }}
          >
            I Build
          </motion.p>
          <motion.div
            className="text-6xl text-white font-bold"
            variants={variants}
            initial="above"
            animate="below"
            transition={{ delay: 1.5 }}
          >
            <FlipWords words={words} />
          </motion.div>
          <motion.p
            className="text-4xl font-black text-neutral-300"
            variants={variants}
            initial="above"
            animate="below"
            transition={{ delay: 1.8 }}
          >
            Websites & Apps
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default HeroText;

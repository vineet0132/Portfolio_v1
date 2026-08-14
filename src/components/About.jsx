import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services, skillsSummary, profile } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm a full stack developer and iOS developer currently working as a
        Graduate Engineer Trainee at HCLTech, with internship experience at
        Osmosys and Infosys. I build scalable REST APIs, responsive web apps
        with React and Node.js, and native iOS apps with SwiftUI — while
        automating infrastructure with Bash across 7,000+ production servers.
        I graduated from {profile.education.school} with a B.Tech in Computer
        Science & Engineering ({profile.education.score}). Let's work together
        to bring your ideas to life!
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

      <motion.div
        variants={fadeIn("", "", 0.15, 1)}
        className='mt-24'
      >
        <h3 className='text-white text-[26px] font-bold'>Skills</h3>
        <div className='mt-8 grid md:grid-cols-3 gap-6'>
          {skillsSummary.map((group) => (
            <div
              key={group.category}
              className='bg-black-100 p-6 rounded-2xl'
            >
              <h4 className='text-white font-semibold text-[17px] mb-4'>
                {group.category}
              </h4>
              <div className='flex flex-wrap gap-2'>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className='bg-tertiary text-secondary text-[13px] px-3 py-1.5 rounded-full'
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-14 bg-black-100 p-6 rounded-2xl max-w-3xl'
      >
        <h4 className='text-white font-semibold text-[17px] mb-4'>
          Positions of Responsibility
        </h4>
        <ul className='space-y-3 text-secondary text-[15px] leading-[24px]'>
          <li>▹ Coordinated events under IIC, managing 200+ participants</li>
          <li>▹ Led 40+ team members during Fresher's Induction</li>
          <li>
            ▹ Volunteered in Samsung Solve for Tomorrow and Toycathon,
            contributing to innovation-focused events
          </li>
        </ul>
      </motion.div>
    </>
  );
};

export default SectionWrapper(About, "about");
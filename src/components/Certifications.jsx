import React from "react";
import { Link } from "react-router-dom";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { certifications } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const CertificationCard = ({ index, name, slug, shortName, tagline, image, issuer, theme, status }) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
    <Link to={`/certifications/${slug}`}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full cursor-pointer'
      >
        <div className='relative w-full h-[230px]'>
          <img
            src={image}
            alt={name}
            className='w-full h-full object-cover rounded-2xl'
          />

          <div className='absolute inset-0 flex justify-between m-3'>
            <span
              className='text-[12px] font-bold px-3 py-1 rounded-full backdrop-blur-sm'
              style={{
                backgroundColor: theme.accentSoft,
                color: theme.accent,
                border: `1px solid ${theme.borderSoft}`,
              }}
            >
              {shortName}
            </span>
            <span className='bg-black/60 text-white text-[12px] font-bold px-3 py-1 rounded-full backdrop-blur-sm'>
              {status === "issued" ? "✓ Issued" : "In Progress"}
            </span>
          </div>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{tagline}</p>
        </div>

        <div className='mt-4 flex items-center justify-between'>
          <p className='text-secondary text-[14px]'>Issued by {issuer}</p>
          <p
            className='text-[13px] font-medium'
            style={{ color: theme.accent }}
          >
            View details →
          </p>
        </div>
      </Tilt>
    </Link>
  </motion.div>
);

const Certifications = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>Credentials</p>
        <h2 className={`${styles.sectionHeadText}`}>Certifications.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Certifications that back my expertise with recognized industry
          credentials. Click any certification to open its dedicated page with
          full details, topics covered, and verification links.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {certifications.map((certification, index) => (
          <CertificationCard
            key={`certification-${index}`}
            index={index}
            {...certification}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications");
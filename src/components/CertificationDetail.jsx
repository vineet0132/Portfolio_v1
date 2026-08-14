import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { certifications, profile } from "../constants";
import { Navbar, Footer } from "./index";
import { fadeIn, textVariant, staggerContainer } from "../utils/motion";

const CertificationDetail = () => {
  const { id } = useParams();
  const cert = certifications.find((c) => c.slug === id);

  if (!cert) {
    return (
      <div className='min-h-screen bg-primary'>
        <Navbar />
        <div className='flex flex-col items-center justify-center min-h-screen gap-6'>
          <h1 className='text-white text-4xl font-black'>Certification not found</h1>
          <Link
            to='/'
            className='bg-tertiary py-3 px-8 rounded-xl text-white font-bold hover:bg-maroon'
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const { theme } = cert;

  return (
    <div className='bg-primary min-h-screen'>
      <Navbar />

      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0 pt-24`}
      >
        {/* Banner */}
        <motion.div
          variants={textVariant()}
          className='rounded-3xl overflow-hidden'
          style={{
            background: `linear-gradient(120deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)`,
            boxShadow: `0 20px 60px ${theme.glow}`,
          }}
        >
          <div className='p-8 sm:p-12'>
            <div className='flex flex-wrap items-center gap-3'>
              <span
                className='text-[13px] font-bold px-4 py-1.5 rounded-full'
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent,
                  border: `1px solid ${theme.borderSoft}`,
                }}
              >
                {cert.shortName}
              </span>
              <span className='bg-black/40 text-white text-[13px] font-bold px-4 py-1.5 rounded-full'>
                ✓ {cert.status === "issued" ? "Issued" : "In Progress"}
              </span>
            </div>

            <h1 className='text-white font-black text-[30px] sm:text-[44px] mt-6 leading-tight'>
              {cert.name}
            </h1>
            <p className='text-white/70 text-[16px] sm:text-[18px] mt-3'>
              {cert.tagline}
            </p>

            <div className='flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-white/80 text-[14px]'>
              <span>🏢 Issued by {cert.issuer}</span>
              <span>📅 {cert.date}</span>
              <span>📍 Noida, India</span>
            </div>
          </div>
        </motion.div>

        {/* Body */}
        <div className='mt-12 flex flex-col lg:flex-row gap-10'>
          <motion.div
            variants={fadeIn("left", "spring", 0.1, 0.75)}
            className='lg:flex-[0.6]'
          >
            <div className='relative w-full rounded-2xl overflow-hidden'>
              <img
                src={cert.image}
                alt={cert.name}
                className='w-full h-full object-cover rounded-2xl'
              />
            </div>

            <div className='mt-6 flex flex-wrap gap-3'>
              {cert.tags.map((tag) => (
                <p key={`${cert.name}-${tag.name}`} className={`text-[15px] ${tag.color}`}>
                  #{tag.name}
                </p>
              ))}
            </div>

            <div className='mt-6 flex flex-wrap gap-4'>
              {cert.credentialLink ? (
                <a
                  href={cert.credentialLink}
                  target='_blank'
                  rel='noreferrer'
                  className='py-3 px-8 rounded-xl text-white font-bold'
                  style={{ backgroundColor: theme.accent }}
                >
                  Verify Credential ↗
                </a>
              ) : (
                <a
                  href={`mailto:${profile.email}?subject=Credential%20verification%20request%20(${cert.shortName})`}
                  className='py-3 px-8 rounded-xl text-white font-bold'
                  style={{ backgroundColor: theme.accent }}
                >
                  Request Verification ↗
                </a>
              )}

              <a
                href={profile.socials.linkedin}
                target='_blank'
                rel='noreferrer'
                className='bg-tertiary py-3 px-8 rounded-xl text-white font-bold hover:bg-black-100'
              >
                View on LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn("right", "spring", 0.15, 0.75)}
            className='lg:flex-[0.4] flex flex-col gap-8'
          >
            <div
              className='bg-black-100 p-8 rounded-2xl'
              style={{ border: `1px solid ${theme.borderSoft}` }}
            >
              <h3 className='text-white text-[22px] font-bold'>About this certification</h3>
              <p className='mt-4 text-secondary text-[15px] leading-[26px]'>
                {cert.description}
              </p>
            </div>

            <div className='bg-black-100 p-8 rounded-2xl'>
              <h3 className='text-white text-[22px] font-bold'>Topics covered</h3>
              <ul className='mt-4 space-y-3'>
                {cert.topics.map((topic, index) => (
                  <li key={`topic-${index}`} className='text-secondary text-[15px] leading-[24px]'>
                    <span style={{ color: theme.accent }} className='mr-2'>▹</span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className='bg-black-100 p-8 rounded-2xl'>
              <h3 className='text-white text-[22px] font-bold'>Skills gained</h3>
              <div className='mt-4 flex flex-wrap gap-2'>
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className='text-[13px] px-3 py-1.5 rounded-full'
                    style={{
                      backgroundColor: theme.accentSoft,
                      color: theme.accent,
                      border: `1px solid ${theme.borderSoft}`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeIn("", "spring", 0.2, 0.75)}
          className='mt-14 flex justify-center'
        >
          <Link
            to='/'
            className='bg-tertiary py-3 px-8 rounded-xl text-white font-bold hover:bg-maroon'
          >
            ← Back to Portfolio
          </Link>
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default CertificationDetail;
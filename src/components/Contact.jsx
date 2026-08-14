import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { profile } from "../constants";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [located, setLocated] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
    }, 800);
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What you want to say?'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary hover:bg-maroon'
          >
            {loading ? "Opening your email app..." : "Send"}
          </button>

          <div className='flex flex-col gap-2 text-secondary text-[14px]'>
            <a
              href={`mailto:${profile.email}`}
              className='hover:text-white transition-colors'
            >
              ✉️ {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className='hover:text-white transition-colors'
            >
              📞 {profile.phone}
            </a>
            <p>📍 {profile.location}</p>
          </div>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[400px] flex flex-col'
      >
        <div className='flex-1 relative'>
          <EarthCanvas located={located} />
        </div>

        <div className='flex flex-col items-center gap-3 mt-2'>
          {!located ? (
            <button
              onClick={() => setLocated(true)}
              className='bg-maroon py-3 px-8 rounded-xl text-white font-bold hover:bg-[#57292c] transition-colors'
            >
              📍 Locate Me
            </button>
          ) : (
            <div className='flex flex-col items-center gap-2'>
              <div className='bg-black-100 border border-gold/40 rounded-xl px-5 py-3 text-center'>
                <p className='text-white font-bold text-[16px]'>
                  📍 Noida, Uttar Pradesh, India
                </p>
                <p className='text-secondary text-[13px] mt-1'>
                  That's where I'm based — let's connect!
                </p>
              </div>
              <a
                href={profile.mapsUrl}
                target='_blank'
                rel='noreferrer'
                className='text-[13px] text-[#c9a53a] underline underline-offset-4 hover:text-white transition-colors'
              >
                Open in Google Maps →
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
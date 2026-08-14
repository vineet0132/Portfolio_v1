import React from "react";

import { profile } from "../constants";

const Footer = () => {
  return (
    <footer className='w-full mt-20 py-10 bg-black-200 border-t border-white/5'>
      <div className='max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 px-6'>
        <div className='flex flex-col items-center sm:items-start gap-2'>
          <p className='text-white text-[18px] font-bold'>
            {profile.name}
          </p>
          <p className='text-secondary text-[14px]'>
            Full Stack Web · AI Enthusiast · iOS Dev
          </p>
        </div>

        <div className='flex flex-col items-center sm:items-end gap-2'>
          <a
            href={`mailto:${profile.email}`}
            className='text-secondary text-[14px] hover:text-white transition-colors'
          >
            {profile.email}
          </a>
          <div className='flex gap-4'>
            <a
              href={profile.socials.github}
              target='_blank'
              rel='noreferrer'
              className='text-secondary text-[14px] hover:text-white transition-colors'
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target='_blank'
              rel='noreferrer'
              className='text-secondary text-[14px] hover:text-white transition-colors'
            >
              LinkedIn
            </a>
            <a
              href={profile.mapsUrl}
              target='_blank'
              rel='noreferrer'
              className='text-secondary text-[14px] hover:text-white transition-colors'
            >
              📍 {profile.location.split(",")[0]}
            </a>
          </div>
        </div>
      </div>

      <p className='text-center text-white/30 text-[12px] mt-8'>
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
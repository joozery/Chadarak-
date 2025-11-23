import React from 'react';
import { motion } from 'framer-motion';
import image004 from '@/assets/004.jpg';

const FullWidthImage = () => {
  return (
    <section className="py-0 px-0 bg-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-screen min-h-[800px] overflow-hidden"
      >
        <img
          src={image004}
          alt="Interior design full width"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
};

export default FullWidthImage;


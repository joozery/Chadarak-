import React from 'react';
import { motion } from 'framer-motion';
import ra1Image from '@/assets/ra1.jpg';
import ra2Image from '@/assets/ra2.jpg';

const ImageSection = () => {
  return (
    <section className="py-0 px-0 bg-white">
      <div className="grid md:grid-cols-2 gap-0">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-screen min-h-[800px] overflow-hidden"
        >
          <img
            src={ra1Image}
            alt="Interior design space"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-screen min-h-[800px] overflow-hidden"
        >
          <img
            src={ra2Image}
            alt="Interior design space"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ImageSection;


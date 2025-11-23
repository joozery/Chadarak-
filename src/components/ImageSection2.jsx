import React from 'react';
import { motion } from 'framer-motion';
import image002 from '@/assets/002.jpg';
import image003 from '@/assets/003.jpg';

const ImageSection2 = () => {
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
            src={image002}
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
            src={image003}
            alt="Interior design space"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ImageSection2;


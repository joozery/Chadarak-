import React from 'react';
import { motion } from 'framer-motion';

const QuoteSection = () => {
  return (
    <section className="pt-16 pb-0 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Text Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-gray-900 leading-tight">
            เราไม่ได้แค่ออกแบบภายใน
            <br />
            เราได้สร้างความฝันที่หลีกเลี่ยงไม่ได้ของคุณ
          </h2>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full h-[500px] md:h-[600px] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920"
            alt="Interior design crafted dream"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;


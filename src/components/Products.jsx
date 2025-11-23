import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Products = () => {
  return (
    <section id="products" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] uppercase font-light text-gray-900 mb-4">
            สินค้า
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            ผลิตภัณฑ์และบริการของเรา
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-900 hover:text-[#D4AF37] transition-colors font-medium"
          >
            ดูสินค้าทั้งหมด
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;


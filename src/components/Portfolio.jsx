import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'INFINITY SPACE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    },
    {
      title: 'SENSORY MEMORY',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    },
    {
      title: 'DANCING IN THE MOONLIGHT',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    },
    {
      title: 'THE COLLECTORS',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    },
    {
      title: 'ENDLESS LOVE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    },
    {
      title: 'GENUINE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    }
  ];

  return (
    <section id="project" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            ผลงานที่ผ่านมา
          </h2>
          <p className="text-base md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            ในช่วงเวลาที่ผ่านมา เกิดความเปลี่ยนแปลงมากมาย ส่งผลให้ความต้องการในการอยู่อาศัยปรับเปลี่ยนไปในหลากหลายรูปแบบ ตามความต้องการเฉพาะของเจ้าของ เพื่อเติมเต็มการใช้ชีวิตทุกๆวัน ชาดารัก เดคโคเรชั่น ให้ความสำคัญกับงานออกแบบทั้งในด้านฟังก์ชั่นและสุนทรียะทางด้านการอยู่อาศัยในทุกรูปแบบ ไม่เพียงแต่ความท้าทายในการออกแบบงานที่พักอาศัย สำหรับโปรเจคโรงแรม ร้านอาหาร หรือออฟฟิศเอง ก็ถือเป็นโจทย์ความท้าทายใหม่ๆที่ทางเราได้พยายามพัฒนาให้ออกมาเป็นตัวตนของเจ้าของได้มากที่สุด
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-serif text-gray-900">
            PRIVATE RESIDENCE
          </h3>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h4 className="text-xl font-serif text-gray-900">
                {project.title}
              </h4>
            </motion.div>
          ))}
        </div>
        
        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-gray-900 hover:text-[#D4AF37] transition-colors font-medium text-lg"
          >
            ดูผลงานทั้งหมด
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
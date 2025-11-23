import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Heart } from 'lucide-react';

const Careers = () => {
  const benefits = [
    {
      icon: Briefcase,
      title: 'Creative Environment',
      description: 'Work in a stimulating environment that encourages innovation and creative thinking.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Join a talented team of designers and work on exciting projects together.'
    },
    {
      icon: Heart,
      title: 'Growth Opportunities',
      description: 'Continuous learning and professional development opportunities to advance your career.'
    }
  ];

  return (
    <section id="careers" className="py-24 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] uppercase font-light text-gray-900 mb-4">
            Careers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join our team and be part of creating exceptional interior design experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 bg-gray-900 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-gray-600">
            Interested in joining our team? Send us your resume and portfolio.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers;


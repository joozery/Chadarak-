import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Lightbulb } from 'lucide-react';

const ArtraNext = () => {
  const initiatives = [
    {
      icon: Sparkles,
      title: 'Future Design',
      description: 'Exploring innovative design concepts and cutting-edge materials for tomorrow\'s spaces.'
    },
    {
      icon: TrendingUp,
      title: 'Sustainable Solutions',
      description: 'Eco-friendly design approaches that combine aesthetics with environmental responsibility.'
    },
    {
      icon: Lightbulb,
      title: 'Technology Integration',
      description: 'Smart home solutions and digital innovations in interior design.'
    }
  ];

  return (
    <section id="artra-next" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[32px] uppercase font-light text-gray-900 mb-4">
            ARTRA NEXT
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pioneering the future of interior design with innovative concepts and forward-thinking solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="p-8 bg-transparent border border-gray-300 hover:shadow-xl transition-all duration-300 h-full flex flex-col"
            >
              <div className="w-14 h-14 bg-gray-900 flex items-center justify-center mb-6">
                <initiative.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                {initiative.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {initiative.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtraNext;


import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const AboutPage = () => {
  const services = [
    {
      title: 'ออกแบบ',
      description: 'บริการออกแบบภายในที่ครบวงจร ตั้งแต่การวางแผน จนถึงการเลือกวัสดุและสีสัน'
    },
    {
      title: 'ติดตั้ง',
      description: 'ทีมงานมืออาชีพพร้อมติดตั้งและดูแลงานให้เสร็จสมบูรณ์ตามแบบที่ออกแบบไว้'
    },
    {
      title: 'ให้คำปรึกษาเลือกหิน',
      description: 'ให้คำแนะนำในการเลือกหินธรรมชาติและหินสังเคราะห์ที่เหมาะสมกับพื้นที่และงบประมาณ'
    }
  ];

  const contactInfo = [
    { icon: MapPin, label: 'ที่อยู่', value: '123 ถนนสุขุมวิท กรุงเทพมหานคร 10110' },
    { icon: Phone, label: 'โทรศัพท์', value: '02-123-4567' },
    { icon: Mail, label: 'อีเมล', value: 'info@chadarakdecoration.com' }
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: 'https://facebook.com/chadarakdecoration' },
    { icon: Instagram, label: 'Instagram', url: 'https://instagram.com/chadarakdecoration' }
  ];

  return (
    <>
      <Helmet>
        <title>เกี่ยวกับเรา - Chadarak Decoration</title>
        <meta name="description" content="ข้อมูลบริษัท ประวัติ ความเชี่ยวชาญ และทีมงานของ Chadarak Decoration" />
      </Helmet>
      <div className="min-h-screen bg-[#FAF7F2]">
        <Header />
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920"
              alt="About us"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="relative h-full flex items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-8xl md:text-9xl text-white"
            >
              ABOUT
            </motion.h1>
          </div>
        </section>
        <main>
          {/* About Us Section */}
          <section className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
                  เกี่ยวกับเรา
                </h1>
                <div className="space-y-6 text-base md:text-lg text-gray-700 leading-relaxed max-w-4xl">
                  <p>
                    ชาดารัก เดคโคเรชั่น เป็นบริษัทที่เชี่ยวชาญในการออกแบบและตกแต่งภายใน ด้วยประสบการณ์มากกว่า 10 ปี เราได้สร้างสรรค์พื้นที่ที่สวยงามและน่าอยู่ให้กับลูกค้ามากมาย
                  </p>
                  <p>
                    เราให้ความสำคัญกับความต้องการเฉพาะของแต่ละลูกค้า และมุ่งมั่นที่จะสร้างพื้นที่ที่สะท้อนถึงตัวตนและไลฟ์สไตล์ของเจ้าของบ้าน
                  </p>
                  <p>
                    ทีมงานของเราประกอบด้วยนักออกแบบและช่างฝีมือมืออาชีพที่มีประสบการณ์และความเชี่ยวชาญในด้านการออกแบบภายใน การเลือกวัสดุ และการติดตั้ง
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-24 px-6 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
                  รายละเอียดบริการ
                </h2>
              </motion.div>
              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="bg-white p-8 border border-gray-200 hover:border-[#D4AF37] transition-all duration-300 hover:shadow-lg"
                  >
                    <h3 className="text-2xl text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
                  ช่องทางการติดต่อ
                </h2>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-6">
                  {contactInfo.map((contact, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-[#D4AF37] flex items-center justify-center flex-shrink-0">
                        <contact.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-[#D4AF37] font-medium mb-1">
                          {contact.label}
                        </p>
                        <p className="text-gray-900 text-lg">
                          {contact.value}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Media */}
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <h3 className="text-2xl text-gray-900 mb-6">
                      ติดตามเรา
                    </h3>
                    <div className="flex gap-4">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-14 h-14 bg-[#D4AF37] hover:bg-[#B8941F] flex items-center justify-center transition-colors"
                        >
                          <social.icon className="w-6 h-6 text-white" />
                        </motion.a>
                      ))}
                      {/* Line */}
                      <motion.a
                        href="#"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-14 h-14 bg-[#D4AF37] hover:bg-[#B8941F] flex items-center justify-center transition-colors"
                      >
                        <span className="text-white font-bold text-lg">L</span>
                      </motion.a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;


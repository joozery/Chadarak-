import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const PortfolioPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      title: 'INFINITY SPACE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
        'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200'
      ],
      description: 'โครงการออกแบบภายในที่เน้นความต่อเนื่องของพื้นที่ สร้างความรู้สึกไร้ขอบเขตผ่านการใช้แสงและวัสดุที่เลือกสรรมาอย่างพิถีพิถัน'
    },
    {
      title: 'SENSORY MEMORY',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
        'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200'
      ],
      description: 'การออกแบบที่เชื่อมโยงความรู้สึกผ่านการเลือกใช้วัสดุและสีสัน เพื่อสร้างประสบการณ์ที่จดจำได้ในทุกพื้นที่'
    },
    {
      title: 'DANCING IN THE MOONLIGHT',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
        'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200'
      ],
      description: 'พื้นที่ที่ออกแบบให้มีชีวิตชีวาและเคลื่อนไหว ผ่านการใช้แสงธรรมชาติและแสงประดิษฐ์ที่ผสมผสานกันอย่างลงตัว'
    },
    {
      title: 'THE COLLECTORS',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
        'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
      ],
      description: 'การออกแบบที่เน้นการจัดแสดงของสะสมและงานศิลปะ โดยสร้างพื้นที่ที่เหมาะสมสำหรับการจัดวางและชื่นชม'
    },
    {
      title: 'ENDLESS LOVE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200'
      ],
      description: 'พื้นที่ที่ออกแบบด้วยความรักและความใส่ใจในรายละเอียด เพื่อสร้างบ้านที่อบอุ่นและเป็นที่รักของครอบครัว'
    },
    {
      title: 'GENUINE',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200'
      ],
      description: 'การออกแบบที่สะท้อนตัวตนที่แท้จริงของเจ้าของบ้าน ผ่านการใช้วัสดุธรรมชาติและดีไซน์ที่เรียบง่ายแต่มีเอกลักษณ์'
    }
  ];

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const handleNextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const handlePrevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextProject = () => {
    const currentIndex = projects.findIndex(p => p.title === selectedProject?.title);
    const nextIndex = (currentIndex + 1) % projects.length;
    setSelectedProject(projects[nextIndex]);
    setCurrentImageIndex(0);
  };

  const handlePrevProject = () => {
    const currentIndex = projects.findIndex(p => p.title === selectedProject?.title);
    const prevIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    setSelectedProject(projects[prevIndex]);
    setCurrentImageIndex(0);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  // Show project detail view
  if (selectedProject) {
    return (
      <>
        <Helmet>
          <title>{selectedProject.title} - ผลงานที่ผ่านมา - Chadarak Decoration</title>
          <meta name="description" content={selectedProject.description} />
        </Helmet>
        <div className="min-h-screen bg-white">
          <Header />
          
          {/* Split Screen Layout */}
          <div className="flex flex-col md:flex-row h-[calc(100vh-5rem)] mt-20">
            {/* Left Panel - Text Content */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 py-12 bg-white">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-8"
                >
                  <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
                    ผลงานที่ผ่านมา
                  </h1>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
                    ในช่วงเวลาที่ผ่านมา เกิดความเปลี่ยนแปลงมากมาย ส่งผลให้ความต้องการในการอยู่อาศัยปรับเปลี่ยนไปในหลากหลายรูปแบบ ตามความต้องการเฉพาะของเจ้าของ เพื่อเติมเต็มการใช้ชีวิตทุกๆวัน ชาดารัก เดคโคเรชั่น ให้ความสำคัญกับงานออกแบบทั้งในด้านฟังก์ชั่นและสุนทรียะทางด้านการอยู่อาศัยในทุกรูปแบบ ไม่เพียงแต่ความท้าทายในการออกแบบงานที่พักอาศัย สำหรับโปรเจคโรงแรม ร้านอาหาร หรือออฟฟิศเอง ก็ถือเป็นโจทย์ความท้าทายใหม่ๆที่ทางเราได้พยายามพัฒนาให้ออกมาเป็นตัวตนของเจ้าของได้มากที่สุด
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex items-center gap-4 mb-8"
                >
                  <button
                    onClick={handlePrevProject}
                    className="w-12 h-12 bg-black hover:bg-gray-800 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <h2 className="text-3xl md:text-4xl text-gray-900">
                    PRIVATE RESIDENCE
                  </h2>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <h3 className="text-2xl md:text-3xl text-gray-900 mb-4">
                    {selectedProject.title}
                  </h3>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right Panel - Image Carousel */}
            <div className="w-full md:w-1/2 relative bg-gray-900">
              <button
                onClick={handleCloseDetail}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    src={selectedProject.images[currentImageIndex]}
                    alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Navigation Buttons */}
                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 w-12 h-12 bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors z-10"
                    >
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 w-12 h-12 bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors z-10"
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </button>
                  </>
                )}
              </div>

              {/* Pagination */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                <div className="text-white text-lg mb-2">
                  {currentImageIndex + 1} / {selectedProject.images.length}
                </div>
                <div className="flex gap-2 justify-center">
                  {selectedProject.images.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 transition-all ${
                        index === currentImageIndex
                          ? 'w-8 bg-[#D4AF37]'
                          : 'w-1 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Show project list view
  return (
    <>
      <Helmet>
        <title>ผลงานที่ผ่านมา - Chadarak Decoration</title>
        <meta name="description" content="ผลงานการออกแบบภายในของ Chadarak Decoration" />
      </Helmet>
      <div className="min-h-screen bg-[#FAF7F2]">
        <Header />
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920"
              alt="Luxurious modern living room"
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
              PROJECT
            </motion.h1>
          </div>
        </section>
        <main>
          <section className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              {/* Main Title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
                  ผลงานที่ผ่านมา
                </h1>
                <p className="text-base md:text-lg text-gray-700 max-w-4xl leading-relaxed">
                  ในช่วงเวลาที่ผ่านมา เกิดความเปลี่ยนแปลงมากมาย ส่งผลให้ความต้องการในการอยู่อาศัยปรับเปลี่ยนไปในหลากหลายรูปแบบ ตามความต้องการเฉพาะของเจ้าของ เพื่อเติมเต็มการใช้ชีวิตทุกๆวัน ชาดารัก เดคโคเรชั่น ให้ความสำคัญกับงานออกแบบทั้งในด้านฟังก์ชั่นและสุนทรียะทางด้านการอยู่อาศัยในทุกรูปแบบ ไม่เพียงแต่ความท้าทายในการออกแบบงานที่พักอาศัย สำหรับโปรเจคโรงแรม ร้านอาหาร หรือออฟฟิศเอง ก็ถือเป็นโจทย์ความท้าทายใหม่ๆที่ทางเราได้พยายามพัฒนาให้ออกมาเป็นตัวตนของเจ้าของได้มากที่สุด
                </p>
              </motion.div>

              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-12"
              >
                <h2 className="text-2xl md:text-3xl text-gray-900">
                  PRIVATE RESIDENCE
                </h2>
              </motion.div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => handleProjectClick(project)}
                  >
                    <div className="relative overflow-hidden mb-4">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-xl text-gray-900">
                      {project.title}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PortfolioPage;

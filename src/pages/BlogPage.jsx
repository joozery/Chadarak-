import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useData } from '@/contexts/DataContext';
// Import images from assets
import image002 from '@/assets/002.jpg';
import image003 from '@/assets/003.jpg';
import image004 from '@/assets/004.jpg';
import ra1Image from '@/assets/ra1.jpg';
import ra2Image from '@/assets/ra2.jpg';
import slide01 from '@/assets/slide/01.jpg';
import slide02 from '@/assets/slide/02.jpg';
import slide03 from '@/assets/slide/03.jpg';

const BlogPage = () => {
  const { blogPosts: adminBlogPosts } = useData();
  
  // Default images from assets
  const defaultImages = [
    image002,
    image003,
    image004,
    ra1Image,
    ra2Image,
    slide01,
    slide02,
    slide03
  ];

  // Default blog posts with local images
  const defaultBlogPosts = [
    {
      id: '1',
      title: 'เทรนด์การออกแบบภายในปี 2025',
      excerpt: 'สำรวจเทรนด์การออกแบบภายในที่กำลังมาแรงในปี 2025 พร้อมไอเดียการตกแต่งที่ทันสมัย',
      image: slide01,
      date: '15 มกราคม 2025',
      category: 'เทรนด์'
    },
    {
      id: '2',
      title: 'การเลือกสีสำหรับห้องนั่งเล่น',
      excerpt: 'เคล็ดลับการเลือกสีที่เหมาะสมสำหรับห้องนั่งเล่นเพื่อสร้างบรรยากาศที่อบอุ่นและน่าอยู่',
      image: image002,
      date: '10 มกราคม 2025',
      category: 'เคล็ดลับ'
    },
    {
      id: '3',
      title: 'การออกแบบห้องครัวแบบมินิมอล',
      excerpt: 'แนวคิดการออกแบบห้องครัวแบบมินิมอลที่เน้นความเรียบง่ายและฟังก์ชันการใช้งาน',
      image: image003,
      date: '5 มกราคม 2025',
      category: 'การออกแบบ'
    },
    {
      id: '4',
      title: 'การจัดแสงในบ้านให้เหมาะสม',
      excerpt: 'เทคนิคการจัดแสงธรรมชาติและแสงประดิษฐ์เพื่อสร้างบรรยากาศที่เหมาะสมในแต่ละพื้นที่',
      image: image004,
      date: '1 มกราคม 2025',
      category: 'เทคนิค'
    },
    {
      id: '5',
      title: 'การเลือกเฟอร์นิเจอร์ให้เหมาะกับพื้นที่',
      excerpt: 'คำแนะนำในการเลือกเฟอร์นิเจอร์ที่เหมาะสมกับขนาดและสไตล์ของพื้นที่',
      image: ra1Image,
      date: '28 ธันวาคม 2024',
      category: 'คำแนะนำ'
    },
    {
      id: '6',
      title: 'การตกแต่งห้องนอนให้ผ่อนคลาย',
      excerpt: 'ไอเดียการตกแต่งห้องนอนเพื่อสร้างบรรยากาศที่ผ่อนคลายและเหมาะกับการพักผ่อน',
      image: slide02,
      date: '25 ธันวาคม 2024',
      category: 'ไอเดีย'
    }
  ];

  // Use admin blog posts if available, otherwise use default
  const blogPosts = adminBlogPosts.length > 0 
    ? adminBlogPosts.map((post, index) => ({
        ...post,
        image: post.image || defaultImages[index % defaultImages.length]
      }))
    : defaultBlogPosts;

  return (
    <>
      <Helmet>
        <title>บทความ - Chadarak Decoration</title>
        <meta name="description" content="บทความและข่าวสารล่าสุดเกี่ยวกับการออกแบบภายใน" />
      </Helmet>
      <div className="min-h-screen bg-[#FAF7F2]">
        <Header />
          {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              src={slide03}
              alt="Interior design blog"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = slide01;
              }}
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
              BLOG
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
                className="mb-12"
              >
                <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
                  บทความ
                </h1>
                <p className="text-base md:text-lg text-gray-700 max-w-4xl leading-relaxed">
                  บทความและข่าวสารล่าสุดเกี่ยวกับการออกแบบภายใน เทรนด์การตกแต่ง และเคล็ดลับต่างๆ สำหรับการสร้างพื้นที่ที่สวยงามและน่าอยู่
                </p>
              </motion.div>

              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
                  <Link
                    key={index}
                    to={`/blog/${post.id}`}
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                      className="group cursor-pointer bg-white border border-gray-200 hover:border-[#D4AF37] transition-all duration-300 hover:shadow-lg"
                    >
                    <div className="relative overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          // Fallback to default image if original fails
                          const fallbackIndex = parseInt(post.id) % defaultImages.length;
                          e.target.src = defaultImages[fallbackIndex];
                        }}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-[#D4AF37] text-white text-xs font-medium tracking-wide">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <p className="text-xs text-[#D4AF37] font-medium tracking-wide uppercase">
                        {post.date}
                      </p>
                      <h2 className="text-xl text-gray-900 group-hover:text-[#D4AF37] transition-colors leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {post.excerpt}
                      </p>
                      <div className="pt-2">
                        <span className="text-[#D4AF37] text-sm font-medium group-hover:underline">
                          อ่านเพิ่มเติม →
                        </span>
                      </div>
                    </div>
                  </motion.article>
                  </Link>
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

export default BlogPage;


import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Facebook, Share2 } from 'lucide-react';

const BlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: '1',
      title: 'เทรนด์การออกแบบภายในปี 2025',
      excerpt: 'สำรวจเทรนด์การออกแบบภายในที่กำลังมาแรงในปี 2025 พร้อมไอเดียการตกแต่งที่ทันสมัย',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
      date: '15 มกราคม 2025',
      category: 'เทรนด์',
      content: `
        <p class="mb-6">ปี 2025 นำมาซึ่งเทรนด์การออกแบบภายในที่เน้นความยั่งยืนและความสบาย การใช้สีธรรมชาติและวัสดุรีไซเคิลกำลังได้รับความนิยมมากขึ้น</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สีที่กำลังมาแรง</h2>
        <p class="mb-4">สี Earth Tone กำลังกลับมาได้รับความนิยม โดยเฉพาะสีเบจ สีเทาอ่อน และสีเขียวธรรมชาติ สีเหล่านี้ช่วยสร้างบรรยากาศที่อบอุ่นและผ่อนคลาย</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">วัสดุธรรมชาติ</h2>
        <p class="mb-4">การใช้วัสดุธรรมชาติเช่น ไม้ หิน และผ้าธรรมชาติ กำลังเป็นที่นิยมมากขึ้น วัสดุเหล่านี้ไม่เพียงแต่สวยงาม แต่ยังเป็นมิตรต่อสิ่งแวดล้อมอีกด้วย</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">พื้นที่ทำงานที่บ้าน</h2>
        <p class="mb-4">การออกแบบพื้นที่ทำงานที่บ้านยังคงเป็นเทรนด์สำคัญ โดยเน้นการสร้างพื้นที่ที่ผสมผสานระหว่างการทำงานและการพักผ่อนได้อย่างลงตัว</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การจัดแสง</h2>
        <p class="mb-4">การจัดแสงธรรมชาติและแสงประดิษฐ์ที่ผสมผสานกันอย่างลงตัว กำลังเป็นเทรนด์สำคัญในการออกแบบภายในยุคใหม่</p>
      `
    },
    {
      id: '2',
      title: 'การเลือกสีสำหรับห้องนั่งเล่น',
      excerpt: 'เคล็ดลับการเลือกสีที่เหมาะสมสำหรับห้องนั่งเล่นเพื่อสร้างบรรยากาศที่อบอุ่นและน่าอยู่',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      date: '10 มกราคม 2025',
      category: 'เคล็ดลับ',
      content: `
        <p class="mb-6">การเลือกสีสำหรับห้องนั่งเล่นเป็นสิ่งสำคัญที่ส่งผลต่อบรรยากาศและความรู้สึกของพื้นที่</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สีที่เหมาะกับห้องนั่งเล่น</h2>
        <p class="mb-4">สีเบจและสีครีมเป็นตัวเลือกที่ดีสำหรับห้องนั่งเล่น เพราะให้ความรู้สึกอบอุ่นและผ่อนคลาย สีเหล่านี้ยังสามารถผสมผสานกับเฟอร์นิเจอร์และของตกแต่งได้ง่าย</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การใช้สี accent</h2>
        <p class="mb-4">การเพิ่มสี accent เช่น สีทองหรือสีเขียวเข้ม สามารถช่วยเพิ่มความน่าสนใจให้กับห้องนั่งเล่นได้ โดยใช้สีเหล่านี้กับของตกแต่งหรือผ้าม่าน</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การพิจารณาแสงธรรมชาติ</h2>
        <p class="mb-4">ควรพิจารณาทิศทางของแสงธรรมชาติก่อนเลือกสี ห้องที่หันไปทางทิศเหนือควรใช้สีอุ่น ส่วนห้องที่หันไปทางทิศใต้สามารถใช้สีเย็นได้</p>
      `
    },
    {
      id: '3',
      title: 'การออกแบบห้องครัวแบบมินิมอล',
      excerpt: 'แนวคิดการออกแบบห้องครัวแบบมินิมอลที่เน้นความเรียบง่ายและฟังก์ชันการใช้งาน',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200',
      date: '5 มกราคม 2025',
      category: 'การออกแบบ',
      content: `
        <p class="mb-6">การออกแบบห้องครัวแบบมินิมอลเน้นความเรียบง่าย การใช้งานที่สะดวก และพื้นที่ที่สะอาดเป็นระเบียบ</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">หลักการออกแบบ</h2>
        <p class="mb-4">การออกแบบห้องครัวแบบมินิมอลควรเน้นการลดสิ่งของที่ไม่จำเป็น และจัดเก็บของให้เป็นระเบียบ การใช้ตู้เก็บของที่ซ่อนได้จะช่วยให้ห้องครัวดูสะอาดและเป็นระเบียบ</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สีและวัสดุ</h2>
        <p class="mb-4">ควรเลือกสีที่เรียบง่าย เช่น สีขาว สีเทา หรือสีไม้ธรรมชาติ วัสดุที่ใช้ควรเป็นวัสดุคุณภาพดีและทนทาน</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การจัดแสง</h2>
        <p class="mb-4">การจัดแสงที่ดีเป็นสิ่งสำคัญสำหรับห้องครัวแบบมินิมอล ควรมีแสงธรรมชาติและแสงประดิษฐ์ที่เพียงพอสำหรับการทำงาน</p>
      `
    },
    {
      id: '4',
      title: 'การจัดแสงในบ้านให้เหมาะสม',
      excerpt: 'เทคนิคการจัดแสงธรรมชาติและแสงประดิษฐ์เพื่อสร้างบรรยากาศที่เหมาะสมในแต่ละพื้นที่',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
      date: '1 มกราคม 2025',
      category: 'เทคนิค',
      content: `
        <p class="mb-6">การจัดแสงที่ดีเป็นสิ่งสำคัญที่ส่งผลต่อบรรยากาศและความรู้สึกของพื้นที่</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">แสงธรรมชาติ</h2>
        <p class="mb-4">แสงธรรมชาติเป็นแสงที่ดีที่สุดสำหรับบ้าน ควรออกแบบให้มีหน้าต่างที่เพียงพอและอยู่ในตำแหน่งที่เหมาะสม เพื่อให้แสงธรรมชาติสามารถส่องเข้ามาได้ตลอดทั้งวัน</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">แสงประดิษฐ์</h2>
        <p class="mb-4">ควรใช้แสงประดิษฐ์หลายระดับ เช่น แสงหลัก แสงเสริม และแสงตกแต่ง การใช้แสงหลายระดับจะช่วยสร้างบรรยากาศที่อบอุ่นและน่าอยู่</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การเลือกหลอดไฟ</h2>
        <p class="mb-4">ควรเลือกหลอดไฟที่เหมาะสมกับแต่ละพื้นที่ ห้องนั่งเล่นควรใช้แสงอุ่น ส่วนห้องทำงานควรใช้แสงขาวที่สว่างกว่า</p>
      `
    },
    {
      id: '5',
      title: 'การเลือกเฟอร์นิเจอร์ให้เหมาะกับพื้นที่',
      excerpt: 'คำแนะนำในการเลือกเฟอร์นิเจอร์ที่เหมาะสมกับขนาดและสไตล์ของพื้นที่',
      image: 'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=1200',
      date: '28 ธันวาคม 2024',
      category: 'คำแนะนำ',
      content: `
        <p class="mb-6">การเลือกเฟอร์นิเจอร์ที่เหมาะสมกับพื้นที่เป็นสิ่งสำคัญที่ส่งผลต่อการใช้งานและความสวยงามของพื้นที่</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การวัดพื้นที่</h2>
        <p class="mb-4">ก่อนเลือกเฟอร์นิเจอร์ ควรวัดพื้นที่ให้ละเอียดและวาดแผนผังเพื่อให้เห็นภาพรวมของพื้นที่ที่จะจัดวางเฟอร์นิเจอร์</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สัดส่วนที่เหมาะสม</h2>
        <p class="mb-4">เฟอร์นิเจอร์ควรมีสัดส่วนที่เหมาะสมกับพื้นที่ ไม่ควรใหญ่เกินไปจนทำให้พื้นที่ดูแคบ หรือเล็กเกินไปจนดูไม่สมดุล</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สไตล์ที่สอดคล้อง</h2>
        <p class="mb-4">เฟอร์นิเจอร์ควรมีสไตล์ที่สอดคล้องกับสไตล์การตกแต่งโดยรวมของบ้าน เพื่อให้พื้นที่ดูเป็นเอกภาพ</p>
      `
    },
    {
      id: '6',
      title: 'การตกแต่งห้องนอนให้ผ่อนคลาย',
      excerpt: 'ไอเดียการตกแต่งห้องนอนเพื่อสร้างบรรยากาศที่ผ่อนคลายและเหมาะกับการพักผ่อน',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
      date: '25 ธันวาคม 2024',
      category: 'ไอเดีย',
      content: `
        <p class="mb-6">ห้องนอนควรเป็นพื้นที่ที่ผ่อนคลายและเหมาะกับการพักผ่อน การตกแต่งที่เหมาะสมจะช่วยสร้างบรรยากาศที่ดี</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">สีที่ผ่อนคลาย</h2>
        <p class="mb-4">ควรเลือกสีที่ผ่อนคลาย เช่น สีเบจ สีเทาอ่อน หรือสีฟ้าอ่อน สีเหล่านี้จะช่วยสร้างบรรยากาศที่สงบและผ่อนคลาย</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">การจัดแสง</h2>
        <p class="mb-4">ควรมีแสงหลายระดับ เช่น แสงหลักสำหรับการใช้งานทั่วไป และแสงอ่อนสำหรับการพักผ่อน ควรหลีกเลี่ยงแสงที่สว่างเกินไป</p>
        
        <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">ของตกแต่ง</h2>
        <p class="mb-4">ควรเลือกของตกแต่งที่เรียบง่ายและไม่รกตา การใช้ผ้าม่านที่เหมาะสมจะช่วยควบคุมแสงและเพิ่มความเป็นส่วนตัว</p>
      `
    }
  ];

  const post = blogPosts.find(p => p.id === id);

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post?.title || '');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`, '_blank', 'width=600,height=400');
  };

  const handleShareLine = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${post?.title || ''} - ${post?.excerpt || ''}`);
    window.open(`https://social-plugins.line.me/lineit/share?url=${url}&text=${text}`, '_blank', 'width=600,height=400');
  };

  if (!post) {
    return (
      <>
        <Helmet>
          <title>ไม่พบบทความ - Chadarak Decoration</title>
        </Helmet>
        <div className="min-h-screen bg-white">
          <Header />
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">ไม่พบบทความ</h1>
              <Link to="/blog" className="text-[#D4AF37] hover:underline">
                กลับไปหน้าบทความ
              </Link>
            </div>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - บทความ - Chadarak Decoration</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:url" content={typeof window !== 'undefined' ? window.location.href : ''} />
        <meta property="og:type" content="article" />
      </Helmet>
      <div className="min-h-screen bg-white">
        <Header />
        
        {/* Hero Image */}
        <section className="relative h-[70vh] w-full overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>
        </section>

        <main>
          <article className="py-12 px-6 bg-white">
            <div className="max-w-4xl mx-auto">
              {/* Back Button */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
              >
                <button
                  onClick={() => navigate('/blog')}
                  className="flex items-center gap-2 text-gray-700 hover:text-[#D4AF37] transition-colors font-medium"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>กลับไปหน้าบทความ</span>
                </button>
              </motion.div>

              {/* Header */}
              <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-10"
              >
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="px-4 py-2 bg-[#D4AF37] text-white text-sm font-medium tracking-wide">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-6 leading-tight font-light">
                  {post.title}
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
                  {post.excerpt}
                </p>
              </motion.header>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="blog-content max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Share Buttons Bottom */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="pt-8 border-t border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600 font-medium">แชร์บทความ:</span>
                  <button
                    onClick={handleShareFacebook}
                    className="flex items-center gap-2 px-6 py-3 bg-[#1877F2] hover:bg-[#166FE5] text-white transition-colors font-medium"
                  >
                    <Facebook className="w-5 h-5" />
                    <span>Facebook</span>
                  </button>
                  <button
                    onClick={handleShareLine}
                    className="flex items-center gap-2 px-6 py-3 bg-[#06C755] hover:bg-[#05B048] text-white transition-colors font-medium"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>Line</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogDetailPage;


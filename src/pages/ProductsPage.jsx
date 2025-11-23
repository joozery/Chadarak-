import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', name: 'ทั้งหมด', nameEn: 'All' },
    { id: 'marble', name: 'หินอ่อน', nameEn: 'Marble' },
    { id: 'quartzite', name: 'ควอตไซต์', nameEn: 'Quartzite' },
    { id: 'granite', name: 'แกรนิต', nameEn: 'Granite' },
    { id: 'exotic', name: 'หินลวดลายพิเศษ', nameEn: 'Exotic' }
  ];

  const products = [
    // Marble
    {
      id: 1,
      name: 'Carrara White',
      category: 'marble',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      description: 'หินอ่อนสีขาวคลาสสิกจากอิตาลี เหมาะสำหรับงานตกแต่งภายในที่ต้องการความสวยงามแบบเรียบง่ายและหรูหรา'
    },
    {
      id: 2,
      name: 'Calacatta Gold',
      category: 'marble',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      description: 'หินอ่อนสีขาวลายทองจากอิตาลี ให้ความรู้สึกหรูหราและเป็นเอกลักษณ์ เหมาะสำหรับงานตกแต่งระดับพรีเมียม'
    },
    {
      id: 3,
      name: 'Statuario',
      category: 'marble',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      description: 'หินอ่อนสีขาวบริสุทธิ์จากอิตาลี มีลายสีเทาอ่อนสวยงาม เหมาะสำหรับงานเคาน์เตอร์และพื้น'
    },
    {
      id: 4,
      name: 'Emperador Dark',
      category: 'marble',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
      description: 'หินอ่อนสีน้ำตาลเข้มจากสเปน ให้ความรู้สึกอบอุ่นและหรูหรา เหมาะสำหรับงานตกแต่งภายใน'
    },
    // Quartzite
    {
      id: 5,
      name: 'Taj Mahal',
      category: 'quartzite',
      image: 'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=800',
      description: 'ควอตไซต์สีขาวครีมจากบราซิล มีความแข็งแรงสูงและทนทาน เหมาะสำหรับงานเคาน์เตอร์ครัว'
    },
    {
      id: 6,
      name: 'Macabus',
      category: 'quartzite',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      description: 'ควอตไซต์สีเทาเข้มจากบราซิล มีลวดลายสวยงามและทนทานต่อการใช้งาน'
    },
    {
      id: 7,
      name: 'White Macaubas',
      category: 'quartzite',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      description: 'ควอตไซต์สีขาวจากบราซิล มีความสวยงามและทนทาน เหมาะสำหรับงานตกแต่งภายในและภายนอก'
    },
    // Granite
    {
      id: 8,
      name: 'Black Galaxy',
      category: 'granite',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
      description: 'แกรนิตสีดำจากอินเดีย มีจุดสีทองสวยงาม เหมาะสำหรับงานเคาน์เตอร์และพื้น'
    },
    {
      id: 9,
      name: 'Ubatuba',
      category: 'granite',
      image: 'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=800',
      description: 'แกรนิตสีเขียวเข้มจากบราซิล มีความแข็งแรงสูงและทนทาน เหมาะสำหรับงานภายนอก'
    },
    {
      id: 10,
      name: 'Santa Cecilia',
      category: 'granite',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      description: 'แกรนิตสีเบจทองจากบราซิล มีลวดลายสวยงาม เหมาะสำหรับงานตกแต่งภายใน'
    },
    // Exotic
    {
      id: 11,
      name: 'Blue Bahia',
      category: 'exotic',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      description: 'หินลวดลายพิเศษสีน้ำเงินจากบราซิล มีลวดลายสวยงามและเป็นเอกลักษณ์ เหมาะสำหรับงานตกแต่งพิเศษ'
    },
    {
      id: 12,
      name: 'Rainforest Green',
      category: 'exotic',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
      description: 'หินลวดลายพิเศษสีเขียวจากบราซิล มีลวดลายคล้ายป่าฝน เหมาะสำหรับงานตกแต่งที่ต้องการความโดดเด่น'
    },
    {
      id: 13,
      name: 'Lapis Lazuli',
      category: 'exotic',
      image: 'https://images.unsplash.com/photo-1600607688969-a5fcd52667ce?w=800',
      description: 'หินลวดลายพิเศษสีน้ำเงินเข้ม มีลวดลายคล้ายหินลาพิสลาซูลี เหมาะสำหรับงานตกแต่งระดับพรีเมียม'
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleLineClick = (productName) => {
    // LINE Official Account URL - ต้องเปลี่ยนเป็น URL จริงของบริษัท
    const lineUrl = `https://line.me/R/ti/p/@chadarakdecoration`;
    // หรือใช้ format: https://line.me/R/ti/p/@[LINE_ID]
    window.open(lineUrl, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>สินค้า - Chadarak Decoration</title>
        <meta name="description" content="ผลิตภัณฑ์หินธรรมชาติและหินสังเคราะห์ของ Chadarak Decoration" />
      </Helmet>
      <div className="min-h-screen bg-[#FAF7F2]">
        <Header />
        
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920"
              alt="Products"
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
              PRODUCTS
            </motion.h1>
          </div>
        </section>

        <main className="bg-white">
          {/* Category Filter */}
          <section className="py-8 px-6 bg-white sticky top-20 z-40 border-b border-gray-200">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-2.5 text-sm font-medium transition-all duration-300 rounded ${
                      selectedCategory === category.id
                        ? 'bg-[#D4AF37] text-gray-900'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Products Grid */}
          <section className="py-12 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <motion.div
                layout
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="wait">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white border border-gray-200 hover:border-[#D4AF37] transition-all duration-300 cursor-pointer group"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative overflow-hidden aspect-square">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-3">
                          {product.description}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                          }}
                          className="text-sm text-[#D4AF37] hover:text-[#B8941F] font-medium transition-colors"
                        >
                          ดูรายละเอียด →
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-50"
                onClick={() => setSelectedProduct(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="relative">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
                    >
                      <X className="w-6 h-6 text-gray-900" />
                    </button>
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative aspect-square">
                        <img
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-8 flex flex-col justify-between">
                        <div>
                          <h2 className="text-3xl font-medium text-gray-900 mb-4">
                            {selectedProduct.name}
                          </h2>
                          <p className="text-sm text-[#D4AF37] mb-4">
                            {categories.find(cat => cat.id === selectedProduct.category)?.name}
                          </p>
                          <p className="text-gray-700 leading-relaxed mb-6">
                            {selectedProduct.description}
                          </p>
                        </div>
                        <button
                          onClick={() => handleLineClick(selectedProduct.name)}
                          className="w-full bg-[#06C755] hover:bg-[#05B048] text-white font-medium py-4 px-6 flex items-center justify-center gap-2 transition-colors"
                        >
                          <span>สนใจสินค้า</span>
                          <ExternalLink className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </>
  );
};

export default ProductsPage;

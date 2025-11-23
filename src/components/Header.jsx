import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImage from '@/assets/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'หน้าแรก', path: '/' },
    { label: 'เกี่ยวกับเรา', path: '/about' },
    { label: 'สินค้า', path: '/products' },
    { label: 'ผลงานที่ผ่านมา', path: '/portfolio' },
    { label: 'บทความ', path: '/blog' }
  ];

  const handleNavClick = (e, path) => {
    e.preventDefault();
    if (location.pathname === path) {
      if (path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate(path);
      if (path === '/') {
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    }
    setIsMobileMenuOpen(false);
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const mobileLinkVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center cursor-pointer"
              >
                <img 
                  src={logoImage} 
                  alt="ARTRA Logo" 
                  className="h-[20rem] w-[20rem] object-contain"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center">
              {navItems.map((item, index) => (
                <React.Fragment key={item.path}>
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`text-sm font-light tracking-wide px-4 py-2 hover:text-gray-600 transition-colors cursor-pointer ${
                        location.pathname === item.path ? 'text-gray-900 font-medium' : 'text-gray-900'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                  {index < navItems.length - 1 && (
                    <span className="h-4 w-px bg-gray-300"></span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 z-10"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} className="text-gray-900" /> : <Menu size={24} className="text-gray-900" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-white z-40 pt-24"
          >
            <motion.nav
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center justify-center h-full space-y-8"
            >
              {navItems.map(item => (
                <motion.div
                  key={item.path}
                  variants={mobileLinkVariants}
                >
                  <Link
                    to={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`text-xl hover:text-gray-900 transition-colors tracking-wide ${
                      location.pathname === item.path ? 'text-gray-900 font-medium' : 'text-gray-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
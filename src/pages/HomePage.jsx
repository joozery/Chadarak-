import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ImageSection from '@/components/ImageSection';
import QuoteSection from '@/components/QuoteSection';
import ImageSection2 from '@/components/ImageSection2';
import FullWidthImage from '@/components/FullWidthImage';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Chadarak Decoration - Interior Design Studio</title>
        <meta name="description" content="A creative space where ideas spark, take shape, and evolve into something impactful. Transform your space with our expert interior design services." />
      </Helmet>
      <div className="min-h-screen bg-[#FAF7F2]">
        <Header />
        <Hero />
        <ImageSection />
        <QuoteSection />
        <ImageSection2 />
        <FullWidthImage />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;


import React, { useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Package, Truck, Globe, Shield, Timer, Warehouse, BarChart3, Settings } from "lucide-react";
import { Link } from 'react-router-dom';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  Warehouse: <Warehouse className="h-5 w-5 text-brand-green" />,
  Package: <Package className="h-5 w-5 text-brand-green" />,
  Truck: <Truck className="h-5 w-5 text-brand-green" />,
  BarChart3: <BarChart3 className="h-5 w-5 text-brand-green" />,
  Globe: <Globe className="h-5 w-5 text-brand-green" />,
  Settings: <Settings className="h-5 w-5 text-brand-green" />,
  Shield: <Shield className="h-5 w-5 text-brand-green" />,
  Timer: <Timer className="h-5 w-5 text-brand-green" />,
};

const ThreePL = () => {
  const [content, setContent] = useState(defaultContent.threePL);

  useEffect(() => {
    getPageContent('threePL').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="3PL Services | Future Net Logistics" />
      <Header />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-green-100 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <motion.h1 initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5
              }} className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                  {content.hero.title}
                </motion.h1>
                <motion.p initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: 0.1
              }} className="text-lg text-gray-700 mb-6">
                  {content.hero.subtitle}
                </motion.p>
                <motion.div initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: 0.2
              }}>
                  <Link to="/contact" className="px-6 py-3 bg-brand-green hover:bg-emerald-600 text-white font-medium rounded-md shadow-md transition-all">
                    {content.hero.ctaLabel}
                  </Link>
                </motion.div>
              </div>
              <div className="md:w-1/2">
                <motion.div initial={{
                opacity: 0,
                scale: 0.95
              }} animate={{
                opacity: 1,
                scale: 1
              }} transition={{
                duration: 0.5
              }} className="rounded-xl overflow-hidden shadow-xl">
                  <AspectRatio ratio={16 / 9}>
                    <img alt={content.hero.imageAlt} className="w-full h-full object-cover" src={content.hero.image} />
                  </AspectRatio>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
                {content.main.title}
              </h2>
              <div className="w-24 h-1 bg-brand-green mx-auto mb-8"></div>
              {content.main.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-700 mb-6 text-justify">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {content.features.map((feature, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} viewport={{
              once: true
            }} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                  <div className="mb-3 bg-emerald-50 p-2 rounded-full inline-block">
                    {ICONS[feature.icon] || ICONS.Package}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>)}
            </div>

            {/* CTA Section */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }} viewport={{
            once: true
          }} className="bg-gradient-to-r from-brand-green to-emerald-600 rounded-xl text-white p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-white">{content.cta.title}</h3>
              <p className="mb-6 text-emerald-50">
                {content.cta.description}
              </p>
              <Link to="/contact" className="inline-block bg-white text-brand-green px-6 py-3 rounded-lg font-medium hover:bg-emerald-50 transition-colors">
                {content.cta.buttonLabel}
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default ThreePL;

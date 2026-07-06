import React, { useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Package, Truck, Shield, Settings } from "lucide-react";
import { Link } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  Package: <Package className="h-8 w-8 text-brand-gold mr-3" />,
  Settings: <Settings className="h-8 w-8 text-brand-gold mr-3" />,
  Truck: <Truck className="h-8 w-8 text-brand-gold mr-3" />,
  Shield: <Shield className="h-8 w-8 text-brand-gold mr-3" />,
};

const ProjectCargo = () => {
  const [content, setContent] = useState(defaultContent.projectCargo);

  useEffect(() => {
    getPageContent('projectCargo').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="Project Cargo | Future Net Logistics" />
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
              }} className="text-lg text-gray-700 mb-6">{content.hero.subtitle}</motion.p>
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
                  <Link to="/contact" className="px-6 py-3 bg-amber-400 hover:bg-amber-400 text-brand-navy font-medium rounded-md shadow-md transition-all opacity-100\n">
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
                  <img alt={content.hero.imageAlt} className="w-full h-auto object-cover" src={content.hero.image} />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Key Characteristics Section */}
            <div className="max-w-4xl mx-auto mb-16">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
                {content.characteristics.title}
              </h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {content.characteristics.items.map((item, index) => (
                  <motion.div key={index} initial={{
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
                }} className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
                    <div className="flex items-center mb-4">
                      {ICONS[item.icon] || ICONS.Package}
                      <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 text-justify">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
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
          }} className="bg-gradient-to-r from-primary to-green-700 rounded-xl text-white p-8 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-50">{content.cta.title}</h3>
              <p className="mb-6 text-green-50 max-w-3xl mx-auto">
                {content.cta.description}
              </p>
              <Link to="/contact" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors">
                {content.cta.buttonLabel}
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default ProjectCargo;

import React, { useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const LCLConsolidation = () => {
  const [content, setContent] = useState(defaultContent.lclConsolidation);

  useEffect(() => {
    getPageContent('lclConsolidation').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="LCL Consolidation | Future Net Logistics" />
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
                  <Link to="/contact" className="px-6 py-3 bg-brand-gold hover:bg-amber-400 text-brand-navy font-medium rounded-md shadow-md transition-all">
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
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>
              {content.main.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-700 mb-6 text-justify">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Features Grid */}
            <section className="py-20 bg-gradient-to-r from-primary to-green-700 text-white px-6 my-[49px] rounded-3xl">
              <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <motion.div initial={{
                  opacity: 0,
                  x: -30
                }} whileInView={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: 0.8
                }} viewport={{
                  once: true
                }}>
                    <h3 className="text-2xl mb-6 text-yellow-500 font-bold">{content.role.title}</h3>
                    <div className="space-y-4 mb-8">
                      {content.role.items.map((item, index) => <motion.div key={index} initial={{
                      opacity: 0,
                      x: -20
                    }} whileInView={{
                      opacity: 1,
                      x: 0
                    }} transition={{
                      delay: index * 0.1,
                      duration: 0.5
                    }} viewport={{
                      once: true
                    }} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-300 rounded-full flex-shrink-0"></div>
                          <span className="text-green-100">{item}</span>
                        </motion.div>)}
                    </div>

                    <p className="text-lg text-green-100 leading-relaxed">
                      {content.role.closing}
                    </p>
                    <p className="text-lg text-yellow-500 leading-relaxed font-bold my-[20px]">{content.role.tagline}</p>
                  </motion.div>

                  <motion.div initial={{
                  opacity: 0,
                  x: 30
                }} whileInView={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: 0.8
                }} viewport={{
                  once: true
                }} className="relative">
                    <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                      <h3 className="text-2xl font-semibold mb-6 text-slate-50">{content.hubs.title}</h3>
                      <div className="space-y-4">
                        {content.hubs.items.map((hub, index) => <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <span className="font-medium">{hub}</span>
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          </div>)}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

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
          }} className="bg-gradient-to-r from-primary to-green-700 rounded-xl text-white p-8 text-center py-[33px]">
              <h3 className="text-2xl font-bold mb-4 text-slate-50">{content.cta.title}</h3>
              <p className="mb-6 text-green-50">
                {content.cta.description}
              </p>
              <Link to="/contact" className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors">
                {content.cta.buttonLabel}
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default LCLConsolidation;

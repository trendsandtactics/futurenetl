import React, { useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { Users, TrendingUp, Heart, Globe, Award, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  Users: <Users className="h-6 w-6 text-brand-gold" />,
  TrendingUp: <TrendingUp className="h-6 w-6 text-brand-gold" />,
  Heart: <Heart className="h-6 w-6 text-brand-gold" />,
  Globe: <Globe className="h-6 w-6 text-brand-gold" />,
  Award: <Award className="h-6 w-6 text-brand-gold" />,
  Target: <Target className="h-6 w-6 text-brand-gold" />,
};

const Careers = () => {
  const [content, setContent] = useState(defaultContent.careers);

  useEffect(() => {
    getPageContent('careers').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="Careers | Future Net Logistics" />
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-brand-navy to-brand-navy/90 text-white py-16">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-50">
                {content.hero.title}
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                {content.hero.subtitle}
              </p>
              <Button variant="gold" size="lg" className="font-semibold">
                {content.hero.ctaLabel}
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-brand-navy mb-4">{content.whyChoose.title}</h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {content.whyChoose.subtitle}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.benefits.map((benefit, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} viewport={{
              once: true
            }}>
                  <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-brand-gold">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        {ICONS[benefit.icon] || ICONS.Users}
                        <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600">
                        {benefit.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>)}
            </div>
          </div>
        </section>

        {/* Open Positions (Updated to show Coming Soon) */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-brand-navy mb-4">{content.opportunities.title}</h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {content.opportunities.subtitle}
              </p>
            </motion.div>

            <div className="text-center text-gray-500 text-xl font-medium">{content.opportunities.message}</div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-brand-navy to-brand-navy/90 text-white">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }} className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-slate-50">{content.cta.title}</h2>
              <p className="text-xl mb-8 text-blue-100">
                {content.cta.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="lg" className="font-semibold">
                  {content.cta.primaryLabel}
                </Button>
                <Button variant="outline" size="lg" className="border-white text-black hover:bg-white hover:text-brand-navy">
                  {content.cta.secondaryLabel}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default Careers;

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getPageContent, defaultContent } from '@/pages/api';

interface MembershipsProps {
  className?: string;
}

const Memberships = ({ className }: MembershipsProps) => {
  const [content, setContent] = useState(defaultContent.home.memberships);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.memberships));
  }, []);

  return <section className={cn("py-12 bg-gray-50", className)}>
      <div className="container mx-auto px-4">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.7
      }} viewport={{
        once: true
      }} className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3">
            {content.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} transition={{
        duration: 0.7,
        delay: 0.2
      }} viewport={{
        once: true
      }} className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {content.certifications.map((cert, index) => <motion.div key={index} initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} viewport={{
          once: true
        }} className="p-4 transition-shadow shadow-none bg-inherit">
              <img src={cert.src} alt={cert.alt} className="h-16 md:h-20 w-auto object-contain" />
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
};
export default Memberships;

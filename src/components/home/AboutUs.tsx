import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import VisionMission from "@/components/home/VisionMission";
import ExcellentSolution from "@/components/home/ExcellentSolution";
import Memberships from "@/components/home/Memberships";
import { getPageContent, defaultContent } from "@/pages/api";

const AboutUs = () => {
  const [content, setContent] = useState(defaultContent.home.aboutUs);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.aboutUs));
  }, []);

  return <>
      {/* About Us Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        }} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Text Section */}
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.7,
            delay: 0.2
          }} viewport={{
            once: true
          }} className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">{content.title}</h2>

              <p className="text-gray-600 mb-4 text-base text-justify">
                {content.description1}
              </p>

              <p className="text-gray-600 mb-4 text-base text-justify">
                {content.description2}
              </p>

              <Link to={content.ctaLink}>
                <Button variant="outline" size="sm" className="text-sm border-brand-green text-brand-green hover:bg-brand-green hover:text-white">
                  {content.ctaLabel}
                </Button>
              </Link>
            </motion.div>

            {/* Image Section */}
            <motion.div initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.7,
            delay: 0.2
          }} viewport={{
            once: true
          }} className="order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-xl overflow-hidden rounded-lg shadow-lg bg-white">
                <img src={content.image} alt={content.imageAlt} loading="lazy" className="w-full h-auto object-contain rounded-lg" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <VisionMission />

      {/* Excellent Solution Section */}
      <ExcellentSolution />

      {/* Memberships & Certifications */}
      <Memberships className="text-primary-foreground bg-primary-foreground" />
    </>;
};
export default AboutUs;

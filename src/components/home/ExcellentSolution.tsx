import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Handshake, Eye, Shield, Globe } from "lucide-react";
import { getPageContent, defaultContent } from "@/pages/api";

const ICONS: Record<string, JSX.Element> = {
  Handshake: <Handshake className="w-8 h-8 text-secondary-foreground" />,
  Eye: <Eye className="w-8 h-8 text-secondary-foreground" />,
  Shield: <Shield className="w-8 h-8 text-secondary-foreground" />,
  Globe: <Globe className="w-8 h-8 text-secondary-foreground" />,
};

const ExcellentSolution = () => {
  const [content, setContent] = useState(defaultContent.home.excellentSolution);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.excellentSolution));
  }, []);

  return <section className="py-16 bg-gradient-to-br from-brand-navy to-brand-navy/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-secondary-foreground">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.7
        }} viewport={{
          once: true
        }} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={content.image} alt={content.imageAlt} className="w-full h-[400px] object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 text-white p-6 rounded-xl shadow-lg hidden md:block bg-primary-foreground">
              <p className="text-3xl font-bold text-sidebar-primary">{content.badgeYear}</p>
              <p className="text-sm font-medium text-slate-950">{content.badgeText}</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{
          opacity: 0,
          x: 30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.7
        }} viewport={{
          once: true
        }} className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-foreground">
              {content.title}
            </h2>

            <p className="text-white/80 mb-8 text-base leading-relaxed">
              {content.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            }} className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 bg-brand-green/20 rounded-lg text-brand-green">
                    {ICONS[feature.icon] || ICONS.Globe}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                    <p className="text-white/70 text-sm">{feature.description}</p>
                  </div>
                </motion.div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default ExcellentSolution;

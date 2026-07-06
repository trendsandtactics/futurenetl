import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Plane,
  FileCheck,
  Truck,
  Anchor,
  Warehouse,
  Package
} from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Seo } from "@/components/common/Seo";
import { getPageContent, defaultContent } from "@/pages/api";

const ICONS: Record<string, JSX.Element> = {
  Anchor: <Anchor />,
  Plane: <Plane />,
  FileCheck: <FileCheck />,
  Truck: <Truck />,
  Warehouse: <Warehouse />,
  Package: <Package />,
};

// Scroll to Top on Route Change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
};

// FULLY CLICKABLE SERVICE CARD
const ServiceCard = ({
  title,
  description,
  image,
  icon,
  link
}: {
  title: string;
  description: string;
  image: string;
  icon: JSX.Element;
  link: string;
}) => {
  return (
    <Link to={link} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group h-full flex flex-col cursor-pointer"
      >
        {/* IMAGE */}
        <div className="relative w-full overflow-hidden">
          <AspectRatio ratio={16 / 9}>
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-4">
                <div className="bg-amber-400 text-brand-navy p-2 rounded-full inline-block mb-2">
                  {icon}
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
              </div>
            </div>
          </AspectRatio>
        </div>

        {/* CONTENT */}
        <div className="p-4 flex-grow flex flex-col">
          <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
            {description}
          </p>

          <div className="mt-auto inline-flex items-center text-amber-500 font-medium text-sm">
            Learn More
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const Services = () => {
  const [content, setContent] = useState(defaultContent.services);

  useEffect(() => {
    getPageContent('services').then(setContent);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="Our Services | Future Net Logistics" />
      <ScrollToTop />
      <Header />

      <main className="flex-grow pt-16 md:pt-20">
        {/* HERO */}
        <section className="bg-gradient-to-r from-brand-green to-emerald-700 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={content.hero.image}
              alt="Services"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-green to-emerald-700 opacity-90" />
          </div>

          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                {content.hero.title}
              </h1>
              <div className="w-20 h-1 bg-amber-400 mx-auto mb-6" />
              <p className="text-lg text-white/90">
                {content.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.items.map((service, index) => (
                <ServiceCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  icon={ICONS[service.icon] || <Package />}
                  link={service.link}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;

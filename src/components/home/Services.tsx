import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plane,
  ArrowRight,
  Truck,
  Package,
  Anchor,
  Warehouse,
  FileCheck,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { getPageContent, defaultContent } from "@/pages/api";

const ICONS: Record<string, JSX.Element> = {
  Anchor: <Anchor />,
  Plane: <Plane />,
  FileCheck: <FileCheck />,
  Truck: <Truck />,
  Warehouse: <Warehouse />,
  Package: <Package />,
};

/* -------------------- Service Card -------------------- */

const EnhancedServiceCard = ({
  image,
  title,
  description,
  icon,
  link
}: {
  image: string;
  title: string;
  description: string;
  icon: JSX.Element;
  link: string;
}) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group h-full rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-lg overflow-hidden"
    >
      <Link to={link} onClick={() => window.scrollTo(0, 0)} className="flex flex-col h-full">
        {/* Image */}
        <div className="relative overflow-hidden">
          <AspectRatio ratio={16 / 10}>
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </AspectRatio>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-4 gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-green text-white">
              {React.cloneElement(icon, { size: 18 })}
            </div>
            <h3 className="text-base font-semibold text-brand-navy">
              {title}
            </h3>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
            {description}
          </p>

          <div className="mt-auto pt-2 flex items-center text-sm font-medium text-brand-green">
            Learn More
            <motion.span
              className="ml-2"
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <ArrowRight size={14} />
            </motion.span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

/* -------------------- Services Section -------------------- */

export const Services = () => {
  const [content, setContent] = useState(defaultContent.home.services);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.services));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 }
  };

  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
      className="py-14 bg-gradient-to-b from-white to-brand-lightGray"
    >
      <div className="container mx-auto max-w-6xl px-4">
        {/* Heading */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy">
            {content.title}
          </h2>
          <div className="mx-auto mt-4 mb-5 h-1 w-24 rounded bg-brand-green" />
          <p className="mx-auto max-w-xl text-sm md:text-base text-gray-600">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {content.items.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="h-full"
            >
              <EnhancedServiceCard
                image={service.image}
                title={service.title}
                description={service.description}
                icon={ICONS[service.icon] || <Package />}
                link={service.link}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex justify-center"
        >
          <Link to="/services" onClick={() => window.scrollTo(0, 0)}>
            <Button className="group flex items-center gap-3 rounded-full bg-brand-navy px-6 py-2 text-sm text-white hover:bg-brand-navy/90">
              {content.ctaLabel}
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;

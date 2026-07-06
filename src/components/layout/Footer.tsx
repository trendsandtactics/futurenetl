import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  ArrowLeft,
  ArrowRight,
  Plane,
  Ship,
  Truck,
  Warehouse,
  Package,
  FileCheck,
  Boxes,
  Droplets,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPageContent, defaultContent } from "@/pages/api";

const SERVICE_ICONS: Record<string, JSX.Element> = {
  Ship: <Ship size={16} />,
  Plane: <Plane size={16} />,
  FileCheck: <FileCheck size={16} />,
  Truck: <Truck size={16} />,
  Warehouse: <Warehouse size={16} />,
  Package: <Package size={16} />,
  Boxes: <Boxes size={16} />,
  Droplets: <Droplets size={16} />,
};

export const Footer = () => {
  const [content, setContent] = useState(defaultContent.footer);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    getPageContent('footer').then(setContent);
  }, []);

  const offices = content.offices;

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % offices.length),
      5000
    );
    return () => clearInterval(timer);
  }, [offices.length]);

  const office = offices[index % offices.length];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <img
              src={content.logo}
              alt="Future Net Logistics LLC"
              className="h-14 brightness-0 invert"
            />

            <p className="text-gray-300 text-sm leading-relaxed">
              {content.tagline}
            </p>

            <div className="flex items-center gap-3 text-sm">


            </div>

            <a
              href={content.tariffUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors text-sm"
            >
              <FileCheck size={16} />
              {content.tariffLabel}
            </a>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-brand-green font-semibold text-lg border-b border-gray-700 pb-2">
              Our Services
            </h4>

            <div className="grid grid-cols-1 gap-2">
              {content.services.map((service, i) => (
                <Link
                  key={i}
                  to={service.link}
                  className="flex items-center gap-3 text-gray-300 hover:text-brand-green transition-all duration-300 group py-1.5"
                >
                  <span className="text-brand-green group-hover:scale-110 transition-transform">
                    {SERVICE_ICONS[service.icon] || <Package size={16} />}
                  </span>
                  <span className="text-sm">{service.title}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Offices Slider */}
          <div className="space-y-4">
            <h4 className="text-brand-green font-semibold text-lg border-b border-gray-700 pb-2">
              Our Offices
            </h4>

            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 min-h-[200px] border border-gray-700/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
                    <p className="font-semibold text-white">
                      {office.city}
                    </p>
                  </div>

                  <div className="flex gap-3 text-sm">
                    <MapPin
                      size={16}
                      className="text-brand-green mt-0.5 shrink-0"
                    />
                    <div className="text-gray-300 text-sm">
                      {office.address.map((line, i) => (
                        <p key={i} className="text-primary-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Phone size={16} className="text-brand-green" />
                    {office.phone}
                  </div>

                  {office.mobile && (
                    <p className="text-xs ml-7 text-white">
                      Mob: {office.mobile}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={() =>
                    setIndex((index - 1 + offices.length) % offices.length)
                  }
                  className="p-2 rounded-full bg-gray-700/50 hover:bg-brand-green/20 border border-gray-600 hover:border-brand-green transition-all"
                >
                  <ArrowLeft size={14} />
                </button>

                <button
                  onClick={() => setIndex((index + 1) % offices.length)}
                  className="p-2 rounded-full bg-gray-700/50 hover:bg-brand-green/20 border border-gray-600 hover:border-brand-green transition-all"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700/50">
        <div className="container mx-auto px-4 py-4">
          <p className="text-sm text-gray-400 text-center">
            {content.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { getPageContent, defaultContent } from "@/pages/api";

const VisionMission = () => {
  const [content, setContent] = useState(defaultContent.home.visionMission);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.visionMission));
  }, []);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-brand-navy p-6 rounded-lg text-white"
          >
            <div className="flex items-center gap-3 mb-3">
              <Eye className="w-7 h-7 text-white" />
              <h3 className="text-xl font-bold text-white">{content.visionTitle}</h3>
            </div>
            <p className="text-white/90 text-sm">
              {content.vision}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-brand-green p-6 rounded-lg text-white"
          >
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-7 h-7 text-white" />
              <h3 className="text-xl font-bold text-white">{content.missionTitle}</h3>
            </div>
            <p className="text-white/90 text-sm">
              {content.mission}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;

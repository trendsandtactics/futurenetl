
import { Suspense, lazy, useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Loader2 } from "lucide-react";
import Hero from "@/components/home/Hero";
import { useGeoRedirect } from "@/hooks/useGeoRedirect";
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

// Lazy load other components
const AboutUs = lazy(() => import("@/components/home/AboutUs"));
const Services = lazy(() => import("@/components/home/Services"));
const GlobalPresence = lazy(() => import("@/components/home/GlobalPresence"));
const QuickEnquiry = lazy(() => import("@/components/home/QuickEnquiry"));

// Loading component
const LoadingComponent = () => (
  <div className="flex items-center justify-center min-h-[100px]">
    <Loader2 className="h-6 w-6 animate-spin text-brand-gold" />
  </div>
);

const Index = () => {
  useGeoRedirect();
  const [seo, setSeo] = useState(defaultContent.home.seo);

  useEffect(() => {
    getPageContent('home').then((c) => setSeo(c.seo));
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Seo data={seo} defaultTitle="Future Net Logistics - Global Logistics Solutions" />
      <Header />
      <main id="main" className="flex-grow pt-16">
        <Hero />
        
        <Suspense fallback={<LoadingComponent />}>
          <AboutUs />
        </Suspense>

        <Suspense fallback={<LoadingComponent />}>
          <Services />
        </Suspense>
        
        <Suspense fallback={<LoadingComponent />}>
          <GlobalPresence />
        </Suspense>
        
        <Suspense fallback={<LoadingComponent />}>
          <QuickEnquiry />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

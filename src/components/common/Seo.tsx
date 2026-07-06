import React, { useEffect } from 'react';

interface SeoProps {
  data?: {
    title?: string;
    description?: string;
    keywords?: string;
  };
  defaultTitle?: string;
}

export const Seo: React.FC<SeoProps> = ({ data, defaultTitle }) => {
  const title = data?.title || defaultTitle || 'Future Net Logistics';
  const description = data?.description || '';
  const keywords = data?.keywords || '';

  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, value: string) => {
      if (!value) return;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('name=')) element.setAttribute('name', selector.split('"')[1]);
        if (selector.includes('property=')) element.setAttribute('property', selector.split('"')[1]);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[name="keywords"]', keywords);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
  }, [title, description, keywords]);

  return null;
};

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const TermsOfUsePage: React.FC = () => {
  const [content, setContent] = useState(defaultContent.terms);

  useEffect(() => {
    getPageContent('terms').then(setContent);
  }, []);

  return (
    <>
      <Seo data={content.seo} defaultTitle="Terms of Use | Future Net Logistics" />
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <h1 className="text-3xl font-bold mb-6 text-center">{content.title}</h1>

        <p>{content.intro}</p>

        {content.sections.map((section, index) => (
          <React.Fragment key={index}>
            <h2 className="text-xl font-semibold mt-6 mb-2">{section.title}</h2>
            {section.paragraphs.map((paragraph, pIndex) => (
              <p key={pIndex} className={pIndex > 0 ? "mt-2" : undefined}>
                {paragraph}
              </p>
            ))}
            {section.list && section.list.length > 0 && (
              <ul className="list-disc ml-6 mt-2">
                {section.list.map((item, lIndex) => (
                  <li key={lIndex}>{item}</li>
                ))}
              </ul>
            )}
            {(section as any).paragraphsAfter &&
              ((section as any).paragraphsAfter as string[]).map(
                (paragraph, aIndex) => (
                  <p key={`after-${aIndex}`} className="mt-2">
                    {paragraph}
                  </p>
                )
              )}
          </React.Fragment>
        ))}

        <p className="mt-6">{content.closing}</p>
      </main>
      <Footer />
    </>
  );
};

export default TermsOfUsePage;

import type { Metadata } from 'next';
import { ThemeAndLocaleProvider } from '@/components/ThemeAndLocaleProvider';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WorkSection } from '@/components/WorkSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { WhyWorkWithMeSection } from '@/components/WhyWorkWithMeSection';
import { ProcessSection } from '@/components/ProcessSection';
import { PricingSection } from '@/components/PricingSection';
import { FaqSection } from '@/components/FaqSection';
import { SiteFooter } from '@/components/SiteFooter';
import { CustomPricingModal } from '@/components/CustomPricingModal';
import { JsonLd } from '@/components/JsonLd';
import { FAQS } from '@/lib/ripeyield-data';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <ThemeAndLocaleProvider>
      <JsonLd data={faqSchema} />
      <div className="min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <WorkSection />
          <TestimonialsSection />
          <WhyWorkWithMeSection />
          <ProcessSection />
          <AboutSection />
          <PricingSection />
          <FaqSection />
        </main>
        <SiteFooter />
        <CustomPricingModal />
      </div>
    </ThemeAndLocaleProvider>
  );
}

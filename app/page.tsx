import HeroSection from '@/components/HeroSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import WhyChooseSection from '@/components/WhyChooseSection';
import GuaranteeSection from '@/components/GuaranteeSection';
import AboutUsSection from '@/components/AboutUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturedProducts />
      <WhyChooseSection />
      <GuaranteeSection />
      <AboutUsSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <Footer />
    </main>
  );
}

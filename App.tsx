import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { X } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import HowWeWork from './components/HowWeWork';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import FooterSection from './components/FooterSection';
import ContactForm from './components/ContactForm';

// Lazy load blog
const Blog = lazy(() => import('./components/Blog'));

// Fallback component
const LoadingFallback = () => (
  <div className="py-24 flex items-center justify-center text-xs font-heading font-black uppercase tracking-[0.3em] text-[#FF4D12]">
    Loading Experience...
  </div>
);

const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF4D12] origin-left z-[2500] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

const MainLayout: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleOpenContact = () => setIsContactOpen(true);
    window.addEventListener('open-contact-modal', handleOpenContact);
    return () => window.removeEventListener('open-contact-modal', handleOpenContact);
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#FF4D12] selection:text-white bg-[#EFECE6] text-[#111418] font-sans antialiased">
      <ScrollProgressBar />

      {/* Editorial Header */}
      <Header />

      <main className="relative z-10">
        {/* 1. Dark Cinematic Hero */}
        <section id="hero">
          <Hero />
        </section>

        {/* 2. Vibrant Electric Orange "ABOUT DANIEL" Section */}
        <section id="about">
          <AboutSection />
        </section>

        {/* 3. Warm Sand "WHAT WE DO" Services Section */}
        <section id="services">
          <Services />
        </section>

        {/* 4. Dark "SKILLS & ENGINEERING" Technical Stack */}
        <section id="skills">
          <Skills />
        </section>

        {/* 5. "OUR SIGNATURE WORK" Projects Showcase */}
        <section id="works">
          <Projects />
        </section>

        {/* 5. Dark "HOW WE WORK" Process with Circular Dial */}
        <section id="process">
          <HowWeWork />
        </section>

        {/* 6. "STORIES FROM OUR HAPPY CLIENTS" Editorial Testimonials */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* 8. "EVERYTHING YOU NEED TO KNOW" FAQ Accordion */}
        <section id="faq">
          <FAQSection />
        </section>

        {/* 9. Technical Blog / Insights */}
        <Suspense fallback={<LoadingFallback />}>
          <section id="blog">
            <Blog />
          </section>
        </Suspense>

        {/* 11. Giant Electric Orange Studio Footer */}
        <footer id="contact">
          <FooterSection />
        </footer>
      </main>

      {/* Slide-in / Modal Contact Drawer for quick project inquiries */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setIsContactOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsContactOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF4D12] text-white flex items-center justify-center transition-colors"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>
              <ContactForm />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="*" element={<MainLayout />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
};

export default App;

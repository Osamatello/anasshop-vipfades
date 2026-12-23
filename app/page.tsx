'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ShopExperience from '@/components/ShopExperience';
import InstagramReels from '@/components/InstagramReels';
import Statistics from '@/components/Statistics';
import Barbers from '@/components/Barbers';
import ClientExperiences from '@/components/ClientExperiences';
import Contact from '@/components/Contact';
import BarberFacts from '@/components/BarberFacts';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import FloatingChat from '@/components/FloatingChat';
import { useReveal } from '@/lib/use-reveal';
import GoogleReviewsProvider from '@/components/reviews/GoogleReviewsProvider';

export default function Home() {
  useReveal();

  return (
    <GoogleReviewsProvider>
    <main className="min-h-screen bg-brand-bg">
      <Header />
      <Hero />
      <InstagramReels />
      <Services />
      <ShopExperience />
      <Statistics />
      <Barbers />
      <ClientExperiences />
      <BarberFacts />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingChat />
    </main>
    </GoogleReviewsProvider>
  );
}

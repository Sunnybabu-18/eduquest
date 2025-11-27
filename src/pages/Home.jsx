import React from "react";
import MainLayout from "../layouts/MainLayout";

import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import CoursesSection from "../components/CoursesSection";
import TeamSection from "../components/TeamSection";
import PricingSection from "../components/PricingSection";
import BlogSection from "../components/BlogSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";

const Home = () => {
  return (
    <div className="pt-24">
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <TeamSection />
      <PricingSection />
      <BlogSection />
      <TestimonialsSection />
      <ContactSection />
    </MainLayout>
    </div>
  );
};

export default Home;
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import Testimonials from "../components/landing/Testimonials";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";
import Seo from "../components/Seo";

const Landing = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="relative min-h-screen bg-[#171717] text-[#e5e5e5]">
      <Seo
        title="Converge | AI-Powered Feedback Collection for React Apps"
        description="Converge helps React teams collect, analyze, and act on user feedback with a lightweight SDK, AI-powered insights, and a modern dashboard."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Converge",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "A feedback collection platform for React apps with a lightweight SDK, AI-powered insights, and a modern dashboard.",
          url: "https://converge-sdk.vercel.app/",
        }}
      />
      <Navbar onGetStarted={() => handleNavigation("/signup")} />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Hero onGetStarted={() => handleNavigation("/signup")} />
        <div className="space-y-32">
          <Features />
          <Testimonials />
          <CTA onGetStarted={() => handleNavigation("/signup")} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;

import React from "react";
import Hero from "../landingPageSections/hero";
import Header from "../landingPageSections/header";

import Portfolio from "../Components/portfolioComp";
import Resume from "../landingPageSections/resume";
import AboutMe from "../landingPageSections/aboutMe";
import Contact from "../landingPageSections/contact";
import Footer from "../landingPageSections/Footer";

export default function Home({ onHeroReady }) {
  return (
    <div className="min-w-0">
      <Header />
      <Hero onHeroReady={onHeroReady} />
      <AboutMe />
      <Portfolio />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}

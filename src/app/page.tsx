"use client";

import { useState } from "react";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Locale, portfolioContent } from "@/data/portfolio";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const content = portfolioContent[locale];

  return (
    <div className="min-h-screen text-zinc-100">
      <Navbar locale={locale} onChangeLocale={setLocale} nav={content.nav} />
      <main>
        <Hero hero={content.hero} infoStrip={content.infoStrip} />
        <Projects section={content.projectsSection} />
        <TechStack section={content.stackSection} />
        <Education section={content.educationSection} />
        <Contact section={content.contactSection} />
      </main>
    </div>
  );
}

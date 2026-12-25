import { Box } from "@chakra-ui/react";
import { HeroSection } from "./HeroSection/HeroSection";
import { ServicesSection } from "./Servicess/ServicesSection";
import { AboutSection } from "./About/AboutSection";
import { ProjectsSection } from "./ProjectsSection/ProjectsSection";
import { ContactSection } from "./GetInTouch/ContactSection";

export default function Home() {
  return (
    <>
    <Box>
      <HeroSection/>
      <ServicesSection/>
      <AboutSection/>
      <ProjectsSection/>
      <ContactSection/>
    </Box>
    </>
  );
}

import Image from "next/image";
import Banner from "./component/Banner";
import Introduction from "./component/Introduction";
import ProfessionalProject from "./component/professionalProject";
import EducationS from "./component/Education";
import PersonalSkillsSection from "./component/PersonalSkils";
import TestimonialSection from "./component/Testominal";
import ContactSection from "./component/ContactUs";

export default function Home() {
  return (
    <>
    
    <Banner/>
    <Introduction/>
    <EducationS/>
    <PersonalSkillsSection/>
    <ProfessionalProject/>
    <TestimonialSection/>
    <ContactSection/>    
    </>
  );
}

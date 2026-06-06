import Image from "next/image";
import Banner from "./component/Banner";
import Introduction from "./component/Introduction";
import ProfessionalProject from "./component/professionalProject";
import EducationS from "./component/Education";

export default function Home() {
  return (
    <>
    
    <Banner/>
    <Introduction/>
    <EducationS/>
    <ProfessionalProject/>
    
    </>
  );
}

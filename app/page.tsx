import About from "./component/section/Aboutus";
import Banner from "./component/section/Banner";
import Contact from "./component/section/Contact";
import Faq from "./component/section/Faq";
import Gallery from "./component/section/Gallery";
import Properties from "./component/section/Properties";
import Stats from "./component/section/Stats";
import Testimonial from "./component/section/Testimonial";

export default function Home() {
  return (
    <>
    <Banner/>
   
    <About/>
    <Properties/>
     <Stats/>
    <Gallery/>
    <Testimonial/>
    <Faq/>
    <Contact/>
    </>
  );
}

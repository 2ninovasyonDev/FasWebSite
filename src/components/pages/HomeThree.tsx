import FAQSection from "../Section/Common/FAQ/FAQSection";
import FooterSectionThree from "../Section/Common/Footer-3/FooterThree";
import LinkedInFeed from "../Section/Common/LinkedInFeed/LinkedInFeed";
import HomeHeader from "../Section/Common/Header/HomeHeader"; 
import PricingSection from "../Section/Common/Pricing/Pricing";
import Wrapper from "../Section/Common/Wrapper";
import ContentSectionTwo from "../Section/Home-3/Content-2/ContentTwo";
import ContentSection from "../Section/Home-3/Content/Content"; 
import HeroSection from "../Section/Home-3/Hero/Hero";
import ServiceSection from "../Section/Home-3/Service/Service";
// import StateSection from "../Section/Home-3/State/State";
import AuditProcessSection from "../Section/Common/AuditProcess/AuditProcessSection";

 
const HomeThree = () => {
  return (
    <Wrapper>
      <HomeHeader roundedBtn="true" logoSrc="/assets/images/logo/beyaz_logo.png" />
      <HeroSection />
      <ServiceSection />
      <ContentSection />
      <ContentSectionTwo />
      {/* <StateSection /> */}
      <PricingSection />
      <AuditProcessSection />
      <FAQSection />
      <LinkedInFeed />
      <FooterSectionThree />
    </Wrapper>
  );
};

export default HomeThree;
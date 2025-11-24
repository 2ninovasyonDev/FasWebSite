import Footer from "../Section/Common/Footer/Footer";
import Header from "../Section/Common/Header/Header";
import PageHeader from "../Section/Common/PageHeader/PageHeader";
import PricingSection from "../Section/Common/Pricing/Pricing";
import Wrapper from "../Section/Common/Wrapper";
  


const Pricing = () => {
  return (
    <Wrapper>
       <Header />
      <PageHeader title="Modüllerimiz" />
      <PricingSection />
      <Footer />
    </Wrapper>
  );
};

export default Pricing;
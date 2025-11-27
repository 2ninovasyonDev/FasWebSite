import EgitimlerSection from "../Section/Egitimler/EgitimlerSection";
import Footer from "../Section/Common/Footer/Footer";
import Header from "../Section/Common/Header/Header";
import PageHeader from "../Section/Common/PageHeader/PageHeader";
import Wrapper from "../Section/Common/Wrapper";

const Egitimler = () => {
  return (
    <Wrapper>
      <Header customLogo="/assets/images/logo/egitim_logo.png" />
      <PageHeader title="Eğitim Programlarımız" />
      <EgitimlerSection />
      <Footer />
    </Wrapper>
  );
};

export default Egitimler;


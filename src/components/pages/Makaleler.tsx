import MakalelerSection from "../Section/Makaleler/MakalelerSection";
import Footer from "../Section/Common/Footer/Footer";
import Header from "../Section/Common/Header/Header";
import PageHeader from "../Section/Common/PageHeader/PageHeader";
import Wrapper from "../Section/Common/Wrapper";

const Makaleler = () => {
  return (
    <Wrapper>
      <Header />
      <PageHeader title="Makaleler ve Teknik Dökümanlar" />
      <MakalelerSection />
      <Footer />
    </Wrapper>
  );
};

export default Makaleler;


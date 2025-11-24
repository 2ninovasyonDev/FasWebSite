import ReferencesSection from "../Section/References/ReferencesSection";
import Footer from "../Section/Common/Footer/Footer";
import Header from "../Section/Common/Header/Header";
import PageHeader from "../Section/Common/PageHeader/PageHeader";
import Wrapper from "../Section/Common/Wrapper";

const References = () => {
  return (
    <Wrapper>
      <Header />
      <PageHeader title="Referanslarımız" />
      <ReferencesSection />
      <Footer />
    </Wrapper>
  );
};

export default References;


import Footer from "../Section/Common/Footer/Footer";
import Header from "../Section/Common/Header/Header";
import PageHeader from "../Section/Common/PageHeader/PageHeader";
import Wrapper from "../Section/Common/Wrapper";
import FasContactInfo from "../Section/ContactUs/FasContact/FasContactInfo";
import FasOfficeMap from "../Section/ContactUs/FasContact/FasOfficeMap";

const Contactus = () => {
	return (
		<Wrapper>
			<Header />
			<PageHeader title="İletişime Geçin" />
			<FasContactInfo />
			<FasOfficeMap />
			<Footer />
		</Wrapper>
	);
};

export default Contactus;

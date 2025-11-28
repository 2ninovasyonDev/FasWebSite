import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeThree from "./components/pages/HomeThree";
import Aboutus from "./components/pages/Aboutus";
import Pricing from "./components/pages/Pricing";
import Service from "./components/pages/Service";
import SingleService from "./components/pages/SingleService";
import Team from "./components/pages/Team";
import SingleTeam from "./components/pages/SingleTeam";
import Portfolio from "./components/pages/PortfolioGrid";
import PortfolioClassicArea from "./components/pages/PortfolioClassic";
import SinglePortfolio from "./components/pages/SinglePortfolio";
import Contactus from "./components/pages/Contactus";
import Faq from "./components/pages/Faq";
import NotFound from "./error";
import Integrations from "./components/pages/Integrations";
import References from "./components/pages/References";
// import Blog from "./components/pages/Blog";
import Makaleler from "./components/pages/Makaleler";
import Egitimler from "./components/pages/Egitimler";
import PrivacyPolicy from "./components/pages/PrivacyPolicy";
import RefundPolicy from "./components/pages/RefundPolicy";
import Tanitim from "./components/pages/Tanitim";

const router = createBrowserRouter([
	{ path: "/", element: <HomeThree /> },
	{ path: "/hakkimizda", element: <Tanitim /> },
	{ path: "/tanitim", element: <Aboutus /> },
	{ path: "/denetim-araclari", element: <Pricing /> },
	{ path: "/hizmetler", element: <Service /> },
	{ path: "/hizmet-detay", element: <SingleService /> },
	{ path: "/ekip", element: <Team /> },
	{ path: "/ekip-detay", element: <SingleTeam /> },
	{ path: "/portfolyo", element: <Portfolio /> },
	{ path: "/portfolyo-klasik", element: <PortfolioClassicArea /> },
	{ path: "/portfolyo-detay", element: <SinglePortfolio /> },
	{ path: "/iletisim", element: <Contactus /> },
	{ path: "/sss", element: <Faq /> },
	{ path: "/entegrasyonlar", element: <Integrations /> },
	{ path: "/referanslar", element: <References /> },
	{ path: "/makaleler", element: <Makaleler /> },
	{ path: "/egitimler", element: <Egitimler /> },
	{ path: "/gizlilik-politikasi", element: <PrivacyPolicy /> },
	{ path: "/iptal-iade-kosullari", element: <RefundPolicy /> },
	{ path: "*", element: <NotFound /> },
]);

function App() {
	return (
		<>
			<RouterProvider router={router} />
		</>
	);
}

export default App;

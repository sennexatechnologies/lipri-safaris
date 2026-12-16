import Home from "./Home";
import { vehicles } from "./content";
import { currentRoute } from "./links";
import { AboutPage, EnquiryPage, FleetPage, NotFoundPage, VehiclePage } from "./Pages";
import { FloatingWhatsApp, Footer, Header } from "./SiteUI";

export default function App() {
  const route = currentRoute();
  const vehicle = vehicles.find(({ slug }) => route === `/fleet/${slug}`);
  let page = <NotFoundPage />;
  if (route === "/") page = <Home />;
  else if (route === "/fleet") page = <FleetPage />;
  else if (route === "/booking") page = <EnquiryPage booking />;
  else if (route === "/about") page = <AboutPage />;
  else if (route === "/contact") page = <EnquiryPage />;
  else if (vehicle) page = <VehiclePage vehicle={vehicle} />;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main-content" tabIndex={-1}>
        {page}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

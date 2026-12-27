import { Outlet } from "react-router";
import Footer from "@/Components/Common/Footer";
import BackToTop from "@/Components/Common/BackToTop";
import Header from "@/Components/Common/Header";
import ScrollToTop from "@/Components/Common/ScrollToTop";

// Main storefront shell: header, routed page, footer.
const AppLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
      <BackToTop />
    </>
  );
};

export default AppLayout;

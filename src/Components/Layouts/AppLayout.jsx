import { Outlet } from "react-router";
import Footer from "@/Components/Common/Footer";
import Header from "@/Components/Common/Header";

// Main storefront shell: header, routed page, footer.
const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default AppLayout;

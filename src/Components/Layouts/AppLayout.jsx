import { Outlet } from "react-router";
import Footer from "@/Components/Common/Footer";
import Header from "@/Components/Common/Header";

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

import { Outlet } from "react-router";
import Footer from "@/Components/Common/Footer";
import Header from "@/Components/Common/Header";
import { Toaster } from "sonner";

const AppLayout = () => {
  return (
    <>
      <Toaster 
        position="top-right" 
        richColors
        toastOptions={
          {style: {
            fontFamily: "IRANSansX"
          }}
        }
      />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default AppLayout;

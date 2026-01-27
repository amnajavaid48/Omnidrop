import DropSHipper from "@/components/DropShippers";
import FAQ from "@/components/FAQ";
import GetStarted from "@/components/GetStarted";
import Home from "@/components/Home";
import Footer from "@/components/layouts/Footer";
import Subscriptions from "@/components/Subscriptions";
// import Header from "@/components/layouts/Header";

const Pages = () => {
  return (
    <main>
      {/* <Header /> */}
      <Home />
      <DropSHipper />
      <FAQ />
      <Subscriptions />
      <GetStarted />
      <Footer />
    </main>
  );
};
export default Pages;

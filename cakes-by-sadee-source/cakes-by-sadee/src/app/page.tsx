import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Ribbon from "@/components/sections/Ribbon";
import Collection from "@/components/sections/Collection";
import CakeBuilder from "@/components/sections/CakeBuilder";
import CustomStudio from "@/components/sections/CustomStudio";
import SmallChops from "@/components/sections/SmallChops";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import Delivery from "@/components/sections/Delivery";
import { About, Reviews } from "@/components/sections/AboutAndReviews";
import Footer from "@/components/sections/Footer";
import ProductSheet from "@/components/order/ProductSheet";
import OrderBasket, { DeliveryAreaList } from "@/components/order/OrderBasket";
import MobileOrderBar from "@/components/order/MobileOrderBar";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Ribbon />
        <Collection />
        <CakeBuilder />
        <CustomStudio />
        <SmallChops />
        <Events />
        <Gallery />
        <Delivery />
        <Reviews />
        <About />
      </main>
      <Footer />
      <MobileOrderBar />
      <ProductSheet />
      <OrderBasket />
      {/* Area suggestions shared by every delivery/location field */}
      <DeliveryAreaList />
    </>
  );
}

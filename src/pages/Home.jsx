import Navbar from "../components/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/About/About";
import Products from "../components/Products/Products";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Clients from "../components/Clients/Clients";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Clients />
      <Footer />
    </>
  );
};

export default Home;
import Features from "../../components/home/Features.jsx";
import Hero from "../../components/home/Hero.jsx";
import Stats from "../../components/home/Stats.jsx";
import TrustedCompanies from "../../components/home/TrustedCompanies.jsx";
import WhyChooseUs from "../../components/home/WhyChooseUs.jsx";

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Features />
      <WhyChooseUs />
      <Stats />
    </>
  );
};

export default Home;

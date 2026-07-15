import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar/Navbar";
import Hero from "../../components/common/Hero/Hero";
import SearchBar from "../../components/search/SearchBar/SearchBar";
import Categories from "../../components/property/Categories/Categories";
import FeaturedProperties from "../../components/property/FeaturedProperties/FeaturedProperties";
import Statistics from "../../components/common/Statistics/Statistics";
import WhyChooseUs from "../../components/common/WhyChooseUs/WhyChooseUs";
import FeaturedCities from "../../components/property/FeaturedCities/FeaturedCities";
import LatestProperties from "../../components/property/LatestProperties/LatestProperties";
import Footer from "../../components/layout/Footer/Footer";
import { getStoredAuth } from "../../services/auth";

function Home() {
  const [auth, setAuth] = useState(getStoredAuth());

  useEffect(() => {
    setAuth(getStoredAuth());
  }, []);

  return (
    <>
      <Navbar />
      {auth.user ? (
        <section style={{ padding: "1rem 2rem", background: "#f0fdf4", color: "#166534" }}>
          <strong>Welcome back, {auth.user.fullName}!</strong> You are now signed in and can browse listings.
        </section>
      ) : null}
      <Hero />
      <SearchBar />
      <Categories />
      <FeaturedProperties />
      <Statistics />
      <WhyChooseUs />
      <FeaturedCities />
      <LatestProperties />
      <Footer />
    </>
  );
}

export default Home;
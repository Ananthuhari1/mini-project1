import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Menu from "./components/Menu";
import GetApp from "./components/GetApp";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Process />
      <Menu />
      <GetApp />
      <Testimonial />
      <Newsletter />
      <Footer />
    </>
  );
};

export default App;
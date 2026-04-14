import { useEffect, useState } from "react";
import API from "../api";

import Hero from "../components/Hero";
import About from "../components/About";
import Amenities from "../components/Amenities";
import Connectivity from "../components/Connectivity";
import Construction from "../components/Construction";
import FAQ from "../components/FAQ";

function Home() {
  const [content, setContent] = useState([]);

  useEffect(() => {
    API.get("/content").then(res => setContent(res.data));
  }, []);

  const getText = (section) =>
    content.find(c => c.section === section)?.text;

  return (
    <div>
      {/* HERO */}
      <Hero text={getText("hero")} />

      <div className="container mt-5">
        <About text={getText("about")} />
        <Amenities text={getText("amenities")} />
        <Connectivity text={getText("connectivity")} />
        <Construction text={getText("construction")} />
        <FAQ text={getText("faq")} />
      </div>
    </div>
  );
}

export default Home;
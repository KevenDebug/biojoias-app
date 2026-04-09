import { useState, useRef } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrackingDashboard from "@/components/TrackingDashboard";
import ProductShowcase from "@/components/ProductShowcase";
import OurStory from "@/components/OurStory";
import BudgetForm from "@/components/BudgetForm";
import Footer from "@/components/Footer";

const Index = () => {
  const [showTracking, setShowTracking] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const trackingRef = useRef<HTMLDivElement>(null);

  const handleSearch = (id: string) => {
    setSearchValue(id);
    setShowTracking(true);
    setTimeout(() => {
      trackingRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTrackFromProduct = (code: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSearchValue(code);
    setShowTracking(true);
    setTimeout(() => {
      trackingRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 600);
  };

  const handleNavigate = (section: string) => {
    if (section === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "contact") {
      document.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
    } else {
      const el = document.getElementById(section);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-background">
      <Header onNavigate={handleNavigate} />
      <div id="hero">
        <HeroSection onSearch={handleSearch} searchValue={searchValue} />
      </div>
      {showTracking && (
        <div ref={trackingRef}>
          <TrackingDashboard joiaId={searchValue}/>
        </div>
      )}
      <ProductShowcase onTrack={handleTrackFromProduct} />
      <OurStory />
      <BudgetForm />
      <Footer />
    </main>
  );
};

export default Index;

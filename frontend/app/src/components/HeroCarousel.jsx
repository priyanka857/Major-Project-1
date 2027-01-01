import React, { useEffect, useState } from "react";
import { Button, Badge } from "react-bootstrap";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

function HeroCarousel({ products = [], onSelectCategory }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const findImage = (keyword, fallbackIdx = 0) => {
    const match = products.find((p) =>
      `${p.category} ${p.name}`.toLowerCase().includes(keyword)
    );
    return match?.image || products[fallbackIdx]?.image || "";
  };

  const slides = [
    {
      id: "tech",
      tag: "FLASH SALE · UP TO 40% OFF",
      title: "Next-Gen Electronics & Smart Gadgets",
      subtitle:
        "Upgrade your daily setup with top-rated headphones, smartwatches, and flagship smartphones.",
      cta: "Shop Electronics",
      category: "Electronics",
      gradient:
        "linear-gradient(125deg, #042118 0%, #065F46 52%, #10B981 100%)",
      accent: "#FBBF24",
      image: findImage("headphone", 0),
      priceTag: "From ₹299.99",
    },
    {
      id: "fashion",
      tag: "NEW SEASON ARRIVALS",
      title: "Signature Style, Shoes & Accessories",
      subtitle:
        "Effortless fashion picks from iconic brands — designed to turn heads everywhere you go.",
      cta: "Explore Shoes",
      category: "Shoes",
      gradient:
        "linear-gradient(125deg, #052E2B 0%, #0F766E 52%, #059669 100%)",
      accent: "#6EE7B7",
      image: findImage("shoe", 2),
      priceTag: "Trending Now",
    },
    {
      id: "beauty",
      tag: "BESTSELLERS · TOP RATED",
      title: "Skincare, Fragrance & Everyday Luxury",
      subtitle:
        "Genuine beauty essentials and signature scents loved by thousands of shoppers.",
      cta: "Shop Fragrance",
      category: "Fragrance",
      gradient:
        "linear-gradient(125deg, #062C22 0%, #064E3B 48%, #0D9488 100%)",
      accent: "#FCD34D",
      image: findImage("perfume", 5),
      priceTag: "4.8★ Rated",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="nova-hero-carousel mb-4"
      style={{ background: current.gradient }}
      aria-label="Featured promotions"
    >
      <div className="nova-hero-grid-overlay" aria-hidden="true" />
      <div className="nova-hero-glow" aria-hidden="true" />

      <div className="nova-hero-inner row align-items-center g-4">
        <div className="col-lg-7 hero-copy-animate" key={current.id}>
          <Badge
            pill
            className="hero-promo-pill mb-3"
            style={{
              borderColor: current.accent,
              color: current.accent,
            }}
          >
            <span
              className="hero-pulse-dot"
              style={{ backgroundColor: current.accent }}
            />
            {current.tag}
          </Badge>

          <h1 className="nova-hero-title mb-3">{current.title}</h1>
          <p className="nova-hero-subtitle mb-4">{current.subtitle}</p>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <Button
              size="lg"
              className="hero-cta-btn px-4 py-2"
              style={{ backgroundColor: current.accent, borderColor: current.accent }}
              onClick={() => onSelectCategory(current.category)}
            >
              {current.cta}
              <ArrowRight size={18} strokeWidth={2.4} className="ms-2" aria-hidden="true" />
            </Button>

            <button
              type="button"
              className="hero-secondary-btn"
              onClick={() => {
                onSelectCategory("ALL");
                const el = document.getElementById("catalog-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Browse All ({products.length})
            </button>
          </div>
        </div>

        <div className="col-lg-5 d-none d-lg-flex justify-content-center">
          {current.image && (
            <div className="hero-showcase-card" key={`img-${current.id}`}>
              <span
                className="hero-floating-tag"
                style={{ backgroundColor: current.accent }}
              >
                {current.priceTag}
              </span>
              <img src={current.image} alt={current.title} />
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <button
        type="button"
        className="hero-nav-btn hero-nav-prev"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="hero-nav-btn hero-nav-next"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <div className="hero-dots" role="tablist" aria-label="Slide indicators">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            className={`hero-dot ${idx === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            aria-selected={idx === activeIndex}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroCarousel;

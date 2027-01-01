import React, { useEffect, useMemo, useState } from "react";
import { Row, Col, Form, InputGroup, Button } from "react-bootstrap";
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Award,
  Zap,
  Search,
} from "lucide-react";
import ProductScreen from "./Screens/ProductScreen";
import HeroCarousel from "./HeroCarousel";
import CategoryIcon from "./CategoryIcon";
import { listProducts } from "../action/productAction";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Loader";
import Message from "./Message";

function useCountdown(initialSeconds = 5 * 3600 + 42 * 60 + 18) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : initialSeconds));
    }, 1000);
    return () => clearInterval(id);
  }, [initialSeconds]);

  const hrs = String(Math.floor(remaining / 3600)).padStart(2, "0");
  const mins = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");
  return { hrs, mins, secs };
}

const TRUST_ITEMS = [
  {
    title: "Free Delivery",
    subtitle: "On orders above ₹499",
    icon: <Truck size={20} strokeWidth={2} aria-hidden="true" />,
  },
  {
    title: "7-Day Returns",
    subtitle: "Hassle-free refunds",
    icon: <RotateCcw size={20} strokeWidth={2} aria-hidden="true" />,
  },
  {
    title: "Secure Checkout",
    subtitle: "Encrypted payments",
    icon: <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />,
  },
  {
    title: "Verified Quality",
    subtitle: "100% genuine brands",
    icon: <Award size={20} strokeWidth={2} aria-hidden="true" />,
  },
];

function Home() {
  const dispatch = useDispatch();
  const productsList = useSelector((state) => state.productList);
  const { error, loading, products = [] } = productsList;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("featured");

  const { hrs, mins, secs } = useCountdown();

  useEffect(() => {
    dispatch(listProducts());
  }, [dispatch]);

  const categories = useMemo(() => {
    const unique = new Set(
      (products || []).map((p) => p.category).filter(Boolean)
    );
    return ["ALL", ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = (products || []).filter((p) => {
      const matchesCategory =
        selectedCategory === "ALL" || p.category === selectedCategory;
      const matchesSearch =
        !query ||
        (p.name || "").toLowerCase().includes(query) ||
        (p.brand || "").toLowerCase().includes(query) ||
        (p.category || "").toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return list;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const hasFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "ALL" ||
    sortBy !== "featured";

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("ALL");
    setSortBy("featured");
  };

  const handleCategoryPick = (cat) => {
    setSelectedCategory(cat);
    const el = document.getElementById("catalog-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Animated Promo Announcement Bar */}
      <div className="promo-ticker mb-3" aria-label="Store announcements">
        <div className="promo-ticker-track">
          <span>⚡ Mega Savings: Up to 35% OFF on Top Electronics</span>
          <span>🚚 Free Express Delivery on Orders Above ₹499</span>
          <span>🔄 Easy 7-Day Returns &amp; Instant Refunds</span>
          <span>🔒 100% Genuine Products &amp; Secure Checkout</span>
          <span>⚡ Mega Savings: Up to 35% OFF on Top Electronics</span>
          <span>🚚 Free Express Delivery on Orders Above ₹499</span>
          <span>🔄 Easy 7-Day Returns &amp; Instant Refunds</span>
          <span>🔒 100% Genuine Products &amp; Secure Checkout</span>
        </div>
      </div>

      {/* Interactive Auto-Playing Hero Carousel */}
      <HeroCarousel
        products={products || []}
        onSelectCategory={handleCategoryPick}
      />

      {/* Category Icon Rail (Meesho / Flipkart style) */}
      <section className="category-rail-card mb-4" aria-label="Shop by category">
        <div className="category-rail">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                className={`category-tile ${active ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                <CategoryIcon name={cat} active={active} />
                <span className="category-tile-label">
                  {cat === "ALL" ? "All" : cat}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trust & Assurance Strip */}
      <section className="mb-4" aria-label="Shopping benefits">
        <Row className="g-3">
          {TRUST_ITEMS.map((item) => (
            <Col key={item.title} xs={6} lg={3}>
              <div className="trust-card h-100">
                <div className="trust-icon">{item.icon}</div>
                <div>
                  <div className="trust-title">{item.title}</div>
                  <div className="trust-subtitle">{item.subtitle}</div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </section>

      {/* Flash Deals Header with Live Countdown + Search/Sort Toolbar */}
      <section id="catalog-section" className="deals-header-bar mb-3">
        <Row className="g-3 align-items-center">
          <Col xs={12} lg={5}>
            <div className="d-flex align-items-center flex-wrap gap-3">
              <div className="d-flex align-items-center gap-2">
                <span className="deals-bolt" aria-hidden="true">
                  <Zap size={19} strokeWidth={2.2} fill="currentColor" />
                </span>
                <div>
                  <h2 className="h5 fw-bold mb-0">
                    {selectedCategory === "ALL"
                      ? "Top Deals For You"
                      : selectedCategory}
                  </h2>
                  <span className="small text-muted">
                    Showing {filteredProducts.length} of {products?.length || 0} products
                  </span>
                </div>
              </div>

              {/* Live Countdown */}
              <div className="countdown-chip" aria-label="Deal ends in">
                <span className="countdown-label">Ends in</span>
                <span className="countdown-box">{hrs}</span>
                <span>:</span>
                <span className="countdown-box">{mins}</span>
                <span>:</span>
                <span className="countdown-box">{secs}</span>
              </div>
            </div>
          </Col>

          <Col xs={12} sm={7} lg={4}>
            <InputGroup>
              <InputGroup.Text className="search-icon-prefix">
                <Search size={16} strokeWidth={2.2} aria-hidden="true" />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search products, brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search products"
              />
            </InputGroup>
          </Col>

          <Col xs={8} sm={3} lg={2}>
            <Form.Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </Form.Select>
          </Col>

          <Col xs={4} sm={2} lg={1} className="text-end">
            <Button
              variant={hasFilters ? "outline-danger" : "outline-secondary"}
              size="sm"
              className="w-100"
              disabled={!hasFilters}
              onClick={clearFilters}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </section>

      {/* Product Grid */}
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white border rounded-4 p-5 text-center shadow-sm">
          <h3 className="h5 mb-2">No matching products found</h3>
          <p className="text-muted mb-3">
            Try another keyword or clear your selected category filter.
          </p>
          <Button variant="primary" size="sm" onClick={clearFilters}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <Row className="g-3 g-md-4">
          {filteredProducts.map((product, idx) => (
            <Col key={product._id} xs={12} sm={6} lg={4} xl={3}>
              <ProductScreen product={product} index={idx} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default Home;

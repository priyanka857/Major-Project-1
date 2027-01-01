import React, { useState } from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Heart, Star, ShoppingCart, Check, ArrowRight } from "lucide-react";
import { addToCart } from "../../action/cartAction";

function getDiscountInfo(id, price) {
  const numPrice = Number(price) || 0;
  const numericId = Number(id) || 1;
  const percent = 12 + ((numericId * 7) % 24); // deterministic 12%..35% off
  const mrp = numPrice > 0 ? numPrice / (1 - percent / 100) : 0;
  return { percent, mrp };
}

function ProductScreen({ product, index = 0 }) {
  const dispatch = useDispatch();
  const [wishlisted, setWishlisted] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("nova-wishlist") || "[]");
      return saved.includes(product._id);
    } catch {
      return false;
    }
  });
  const [added, setAdded] = useState(false);

  const inStock = Number(product.countInStock) > 0;
  const { percent, mrp } = getDiscountInfo(product._id, product.price);

  const formattedPrice = Number(product.price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const formattedMrp = mrp.toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !wishlisted;
    setWishlisted(next);
    try {
      const saved = JSON.parse(localStorage.getItem("nova-wishlist") || "[]");
      const updated = next
        ? Array.from(new Set([...saved, product._id]))
        : saved.filter((id) => id !== product._id);
      localStorage.setItem("nova-wishlist", JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const quickAddHandler = () => {
    if (!inStock) return;
    dispatch(addToCart(product._id, 1));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Card
      className="product-card h-100 d-flex flex-column card-reveal"
      style={{ animationDelay: `${Math.min(index * 55, 420)}ms` }}
    >
      <div className="product-img-wrap">
        <Link to={`/product/${product._id}`} className="d-block w-100 h-100">
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        {/* Discount Badge */}
        {inStock ? (
          <span className="discount-ribbon">{percent}% OFF</span>
        ) : (
          <span className="discount-ribbon out-ribbon">Sold Out</span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          className={`wishlist-btn ${wishlisted ? "active" : ""}`}
          onClick={toggleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          title={wishlisted ? "Wishlisted" : "Save to Wishlist"}
        >
          <Heart
            size={16}
            strokeWidth={2}
            fill={wishlisted ? "#EF4444" : "none"}
            color={wishlisted ? "#EF4444" : "#475569"}
            aria-hidden="true"
          />
        </button>
      </div>

      <Card.Body className="d-flex flex-column p-3">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
          <span className="small text-muted text-uppercase fw-semibold text-truncate">
            {product.brand || product.category}
          </span>

          {/* Flipkart-style Rating Pill */}
          <span className="rating-pill">
            <span>{Number(product.rating || 0).toFixed(1)}</span>
            <Star size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            <span className="rating-pill-count">
              ({product.numReviews || 0})
            </span>
          </span>
        </div>

        <Link to={`/product/${product._id}`} className="product-title-link mb-2">
          {product.name}
        </Link>

        {/* Price + MRP */}
        <div className="d-flex align-items-baseline flex-wrap gap-2 mb-3">
          <span className="product-price">₹{formattedPrice}</span>
          <span className="product-mrp">₹{formattedMrp}</span>
          <span className="product-save-text">{percent}% off</span>
        </div>

        {/* Action Row */}
        <div className="mt-auto d-flex gap-2">
          <Button
            type="button"
            size="sm"
            variant={added ? "success" : "primary"}
            disabled={!inStock}
            onClick={quickAddHandler}
            className="flex-grow-1 fw-semibold d-flex align-items-center justify-content-center gap-1 quick-add-btn"
          >
            {added ? (
              <>
                <Check size={15} strokeWidth={2.8} aria-hidden="true" />
                <span>Added</span>
              </>
            ) : inStock ? (
              <>
                <ShoppingCart size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            ) : (
              <span>Out of Stock</span>
            )}
          </Button>

          <Button
            as={Link}
            to={`/product/${product._id}`}
            variant="outline-primary"
            size="sm"
            className="px-2 d-flex align-items-center justify-content-center"
            title="View product details"
            aria-label={`View ${product.name}`}
          >
            <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductScreen;

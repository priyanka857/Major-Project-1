import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Row,
  Col,
  Image,
  ListGroup,
  Button,
  Card,
  Form,
  Badge,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Message from "../Message";
import Loader from "../Loader";
import Rating from "../Rating";
import { listProductDetails } from "../../action/productAction";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);

  const productDetails = useSelector((state) => state.productDetails);
  const { loading, error, product } = productDetails;

  useEffect(() => {
    dispatch(listProductDetails(id));
  }, [dispatch, id]);

  const addToCartHandler = () => {
    navigate(`/cart/${id}?qty=${qty}`);
  };

  const inStock = Number(product?.countInStock) > 0;
  const formattedPrice = Number(product?.price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <>
      <Link to="/" className="btn btn-outline-dark btn-sm mb-3">
        &larr; Back to Products
      </Link>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <Row className="g-4 align-items-start">
          {/* Product Image */}
          <Col xs={12} md={6} lg={5}>
            <div className="detail-image-card">
              <Image src={product.image} alt={product.name} fluid />
            </div>
          </Col>

          {/* Product Details */}
          <Col xs={12} md={6} lg={4}>
            <Card className="detail-info-card p-3 p-md-4">
              <div className="d-flex flex-wrap gap-2 mb-2">
                {product.brand && (
                  <Badge bg="light" text="dark" className="border">
                    {product.brand}
                  </Badge>
                )}
                {product.category && (
                  <Badge bg="secondary">{product.category}</Badge>
                )}
              </div>

              <h1 className="h3 fw-bold mb-2">{product.name}</h1>

              <div className="mb-3 pb-3 border-bottom">
                <Rating
                  value={product.rating}
                  text={`${product.rating || 0} (${product.numReviews || 0} reviews)`}
                />
              </div>

              <div className="h3 fw-bold text-primary mb-3">
                ₹{formattedPrice}
              </div>

              <div className="text-muted lh-base">
                <strong className="text-dark d-block mb-1">Description</strong>
                {product.description || "No description available."}
              </div>
            </Card>
          </Col>

          {/* Purchase Action Card */}
          <Col xs={12} md={12} lg={3}>
            <Card className="detail-action-card p-1">
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
                  <span className="text-muted">Price</span>
                  <strong className="fs-5">₹{formattedPrice}</strong>
                </ListGroup.Item>

                <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
                  <span className="text-muted">Status</span>
                  <Badge bg={inStock ? "success" : "danger"} pill>
                    {inStock ? "In Stock" : "Out of Stock"}
                  </Badge>
                </ListGroup.Item>

                {inStock && (
                  <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
                    <span className="text-muted">Quantity</span>
                    <Form.Select
                      size="sm"
                      style={{ width: "86px" }}
                      value={qty}
                      onChange={(e) => setQty(Number(e.target.value))}
                    >
                      {[...Array(product.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Select>
                  </ListGroup.Item>
                )}

                <ListGroup.Item className="py-3 border-0">
                  <Button
                    className="w-100 py-2 fw-semibold"
                    variant="primary"
                    type="button"
                    disabled={!inStock}
                    onClick={addToCartHandler}
                  >
                    {inStock ? "Add To Cart" : "Out of Stock"}
                  </Button>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      )}
    </>
  );
}

export default ProductDetails;

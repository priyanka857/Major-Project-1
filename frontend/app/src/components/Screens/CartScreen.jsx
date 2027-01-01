import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams, useLocation, useNavigate } from "react-router-dom";
import {
  Row,
  Col,
  ListGroup,
  Image,
  Form,
  Button,
  Card,
} from "react-bootstrap";
import Message from "../Message";
import { Trash2 } from "lucide-react";
import { addToCart, removeFromCart } from "../../action/cartAction";

function CartScreen() {
  const { id: productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const qty = Number(new URLSearchParams(location.search).get("qty")) || 1;
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const cartItems = Array.isArray(cart?.cartItems) ? cart.cartItems : [];

  useEffect(() => {
    if (productId) {
      dispatch(addToCart(productId, qty));
    }
  }, [dispatch, productId, qty]);

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate("/checkout?redirect=shipping");
  };

  const totalItems = cartItems.reduce((acc, item) => acc + Number(item.qty || 0), 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.qty || 0) * Number(item.price || 0),
    0
  );

  return (
    <Row className="g-4 align-items-start">
      <Col lg={8}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 fw-bold mb-0">Shopping Cart</h1>
          <Link to="/" className="btn btn-outline-secondary btn-sm">
            Continue Shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <Message>
            Your cart is empty. <Link to="/">Browse Products</Link>
          </Message>
        ) : (
          <div className="d-flex flex-column gap-3">
            {cartItems.map((item) => (
              <Card key={item.product} className="cart-item-card p-3">
                <Row className="align-items-center g-3">
                  <Col xs={3} sm={2}>
                    <Link to={`/product/${item.product}`}>
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="cart-item-thumb"
                      />
                    </Link>
                  </Col>

                  <Col xs={9} sm={4}>
                    <Link
                      to={`/product/${item.product}`}
                      className="text-decoration-none fw-semibold text-dark d-block"
                    >
                      {item.name}
                    </Link>
                    <span className="small text-muted d-sm-none">
                      ₹{Number(item.price || 0).toFixed(2)}
                    </span>
                  </Col>

                  <Col xs={4} sm={2} className="d-none d-sm-block fw-semibold">
                    ₹{Number(item.price || 0).toFixed(2)}
                  </Col>

                  <Col xs={6} sm={3}>
                    <Form.Select
                      size="sm"
                      aria-label={`Quantity for ${item.name}`}
                      value={item.qty}
                      onChange={(e) =>
                        dispatch(addToCart(item.product, Number(e.target.value)))
                      }
                    >
                      {Array.from(
                        { length: Math.max(1, item.countInStock || 1) },
                        (_, x) => (
                          <option key={x + 1} value={x + 1}>
                            Qty: {x + 1}
                          </option>
                        )
                      )}
                    </Form.Select>
                  </Col>

                  <Col xs={6} sm={1} className="text-end">
                    <Button
                      type="button"
                      variant="outline-danger"
                      size="sm"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCartHandler(item.product)}
                    >
                      <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
                    </Button>
                  </Col>
                </Row>
              </Card>
            ))}
          </div>
        )}
      </Col>

      <Col lg={4}>
        <Card className="summary-card p-1">
          <ListGroup variant="flush">
            <ListGroup.Item className="py-3">
              <h2 className="h5 fw-bold mb-1">Order Summary</h2>
              <div className="small text-muted">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
              </div>
            </ListGroup.Item>

            <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
              <span className="text-muted">Subtotal</span>
              <span className="fs-4 fw-bold">
                ₹{subtotal.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </ListGroup.Item>

            <ListGroup.Item className="py-3 border-0">
              <Button
                type="button"
                className="w-100 py-2 fw-semibold"
                variant="primary"
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
}

export default CartScreen;

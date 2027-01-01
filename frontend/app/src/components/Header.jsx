import React from "react";
import { Navbar, Container, Nav, NavDropdown, Badge } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Home, ShoppingCart, PackageCheck, User, LogOut } from "lucide-react";
import { logout } from "../action/userAction";

function NovaMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <rect width="64" height="64" rx="15" fill="#062C22" />
      <rect x="2" y="2" width="60" height="60" rx="13" stroke="#10B981" strokeWidth="3" />
      <path
        d="M17 47V17H24.5L39.5 38V17H47V47H39.5L24.5 26V47H17Z"
        fill="#10B981"
      />
      <circle cx="46.5" cy="16.5" r="4" fill="#FBBF24" />
    </svg>
  );
}

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const cart = useSelector((state) => state.cart);
  const cartItems = Array.isArray(cart?.cartItems) ? cart.cartItems : [];
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (Number(item.qty) || 0),
    0
  );

  const logoutHandler = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      collapseOnSelect
      variant="dark"
      className="site-navbar py-2"
    >
      <Container>
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="d-flex align-items-center gap-2 me-lg-4"
        >
          <NovaMark />
          <span className="brand-wordmark">NovaKart</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto align-items-lg-center gap-lg-1 mt-2 mt-lg-0">
            <Nav.Link as={NavLink} to="/" end className="d-flex align-items-center gap-1">
              <Home size={16} strokeWidth={2} aria-hidden="true" />
              <span>Home</span>
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/cart"
              className="d-flex align-items-center gap-1"
            >
              <ShoppingCart size={16} strokeWidth={2} aria-hidden="true" />
              <span>Cart</span>
              {cartCount > 0 && (
                <Badge pill className="cart-badge">
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
            <Nav.Link as={NavLink} to="/checkout" className="d-flex align-items-center gap-1">
              <PackageCheck size={16} strokeWidth={2} aria-hidden="true" />
              <span>Orders &amp; Checkout</span>
            </Nav.Link>

            {userInfo && userInfo.isAdmin && (
              <NavDropdown title="Admin" id="adminmenu">
                <NavDropdown.Item as={NavLink} to="/admin/productlist">
                  Manage Products
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/admin/userlist">
                  Manage Users
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/admin/orderlist">
                  Manage Orders
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>

          <Nav className="ms-auto align-items-lg-center gap-2 mt-2 mt-lg-0">
            {userInfo ? (
              <NavDropdown
                title={`Hi, ${userInfo.first_name || userInfo.username}`}
                id="username"
                align="end"
              >
                <NavDropdown.Item as={NavLink} to="/profile" className="d-flex align-items-center gap-2">
                  <User size={15} aria-hidden="true" />
                  <span>My Profile</span>
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={logoutHandler} className="d-flex align-items-center gap-2">
                  <LogOut size={15} aria-hidden="true" />
                  <span>Logout</span>
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/signup">
                  Signup
                </Nav.Link>
                <Nav.Link
                  as={NavLink}
                  to="/login"
                  className="btn btn-primary btn-sm px-3"
                >
                  Login
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;

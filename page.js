import React, { useState } from 'react';
import { Container, Navbar, Nav, Card, Button, Row, Col, Modal, ListGroup, Badge } from 'react-bootstrap';

const products = [
  { id: 1, name: 'Smartphone', price: 499.99 },
  { id: 2, name: 'Headphones', price: 99.99 },
  { id: 3, name: 'Keyboard', price: 59.99 },
  { id: 4, name: 'Monitor', price: 199.99 },
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">MyStore</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Button variant="outline-light" onClick={() => setShowCart(true)}>
              Cart <Badge bg="light" text="dark">{cartCount}</Badge>
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4" id="products">
        <h2 className="mb-4">Products</h2>
        <Row>
          {products.map((product) => (
            <Col key={product.id} md={6} lg={3} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>Price: ₹{product.price.toFixed(2)}</Card.Text>
                  <Button variant="primary" onClick={() => addToCart(product)}>
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal show={showCart} onHide={() => setShowCart(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Shopping Cart</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ListGroup>
              {cart.map((item) => (
                <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
                  <div>
                    {item.name} x {item.qty}
                  </div>
                  <div>
                    ₹{(item.qty * item.price).toFixed(2)}{' '}
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCart(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default App;

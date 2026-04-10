import React, { useState } from 'react';
import { Container, Row, Col, Button, Navbar } from 'react-bootstrap';
import PostList from './components/PostList';
import PostFormModal from './components/PostFormModal';

const App: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#home">Post Manager</Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        <Row>
          <Col>
            <PostList />
          </Col>
        </Row>

        <Row className="mt-3">
          <Col className="text-center">
            <Button
              variant="primary"
              className="btn-create shadow-sm"
              onClick={() => setShowModal(true)}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Crear Post
            </Button>
          </Col>
        </Row>
      </Container>

      <PostFormModal show={showModal} onHide={() => setShowModal(false)} />

      <footer className="text-center py-4 text-muted mt-5">
        &copy; 2026 Prueba TCIT para Beatriz Ortega
      </footer>
    </>
  );
};

export default App;

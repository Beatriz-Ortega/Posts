import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import type { Post } from '../features/posts/postsSlice';

interface EditPostModalProps {
  show: boolean;
  onHide: () => void;
  onConfirm: (id: number, description: string) => void;
  post: Post | null;
}

const EditPostModalContent: React.FC<EditPostModalProps> = ({ show, onHide, onConfirm, post }) => {
  const [description, setDescription] = useState(post.description);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(post.id, description);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header className="bg-success text-white">
        <Modal.Title>Editar Descripción</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre (Solo lectura)</Form.Label>
            <Form.Control
              type="text"
              value={post.name}
              readOnly
              disabled
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escribe la nueva descripción..."
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancelar
          </Button>
          <Button variant="success" type="submit">
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const EditPostModal: React.FC<EditPostModalProps> = ({ show, onHide, onConfirm, post }) => {
  if (!post) return null;

  return (
    <EditPostModalContent
      key={post.id}
      show={show}
      onHide={onHide}
      onConfirm={onConfirm}
      post={post}
    />
  );
};

export default EditPostModal;

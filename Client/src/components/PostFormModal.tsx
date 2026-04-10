import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useAppDispatch } from '../app/hooks';
import { createPost } from '../features/posts/postsSlice';

interface PostFormModalProps {
  show: boolean;
  onHide: () => void;
}

const PostFormModal: React.FC<PostFormModalProps> = ({ show, onHide }) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;

    if (form.checkValidity() === false || name.trim() === '') {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    dispatch(createPost({ name, description }));
    setName('');
    setDescription('');
    setValidated(false);
    onHide();
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setValidated(false);
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header className="bg-primary text-white">
        <Modal.Title>Crear Nuevo Post</Modal.Title>
      </Modal.Header>
      <Form noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="postName">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese el nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              isInvalid={validated && name.trim() === ''}
            />
            <Form.Control.Feedback type="invalid">
              El nombre del post es requerido.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="postDescription">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Ingrese la descripción"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit">
            Crear
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default PostFormModal;

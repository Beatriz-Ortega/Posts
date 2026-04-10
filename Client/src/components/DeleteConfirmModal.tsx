import React from 'react';
import { Modal, Button } from 'react-bootstrap';

interface DeleteConfirmModalProps {
  show: boolean;
  onHide: () => void;
  onConfirm: () => void;
  postName: string;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ show, onHide, onConfirm, postName }) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header className="bg-danger text-white">
        <Modal.Title>
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Confirmar Eliminación
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center py-4">
        <p className="fs-5 mb-0">
          ¿Estás seguro de que deseas eliminar el post: <br />
          <strong>"{postName}"</strong>?
        </p>
        <small className="text-muted">Esta acción no se puede deshacer.</small>
      </Modal.Body>
      <Modal.Footer className="justify-content-center border-0">
        <Button variant="secondary" onClick={onHide} className="px-4">
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} className="px-4">
          Eliminar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteConfirmModal;

import React, { useEffect, useState } from 'react';
import { Table, Button, OverlayTrigger, Tooltip, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchPosts, deletePost, updatePost } from '../features/posts/postsSlice';
import type { Post } from '../features/posts/postsSlice';
import DeleteConfirmModal from './DeleteConfirmModal';
import EditPostModal from './EditPostModal';
import 'bootstrap-icons/font/bootstrap-icons.css';

const PostList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: posts, status, error } = useAppSelector((state) => state.posts);

  // Delete Modal State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [postToDelete, setPostToDelete] = useState<{ id: number; name: string } | null>(null);

  // Edit Modal State
  const [showEditModal, setShowEditModal] = useState(false);
  const [postToEdit, setPostToEdit] = useState<Post | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  const handleDeleteClick = (id: number, name: string) => {
    setPostToDelete({ id, name });
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (postToDelete) {
      dispatch(deletePost(postToDelete.id));
      setShowDeleteModal(false);
      setPostToDelete(null);
    }
  };

  const handleEditClick = (post: Post) => {
    setPostToEdit(post);
    setShowEditModal(true);
  };

  const confirmEdit = (id: number, description: string) => {
    dispatch(updatePost({ id, description }));
    setShowEditModal(false);
    setPostToEdit(null);
  };

  const filteredPosts = posts.filter((post) =>
    post.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (status === 'loading') return <Spinner animation="border" />;
  if (status === 'failed') return <p className="text-danger">Error: {error}</p>;

  return (
    <div className="mt-4">
      <div className="mb-3">
        <div className="input-group">
          <span className="input-group-text bg-light">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Filtrar por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Table striped bordered hover responsive className="shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th className="text-center" style={{ width: '120px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredPosts.map((post) => (
            <tr key={post.id}>
              <td>{post.name}</td>
              <td>{post.description}</td>
              <td className="text-center">
                <div className="d-flex justify-content-center gap-4">
                  <OverlayTrigger
                    placement="top"
                    overlay={<Tooltip id={`tooltip-edit-${post.id}`}>Editar</Tooltip>}
                  >
                    <Button
                      variant="link"
                      className="text-success p-0 border-0"
                      onClick={() => handleEditClick(post)}
                    >
                      <i className="bi bi-pencil-square fs-5"></i>
                    </Button>
                  </OverlayTrigger>

                  <OverlayTrigger
                    placement="top"
                    overlay={<Tooltip id={`tooltip-delete-${post.id}`}>Eliminar</Tooltip>}
                  >
                    <Button
                      variant="link"
                      className="text-danger p-0 border-0"
                      onClick={() => handleDeleteClick(post.id, post.name)}
                    >
                      <i className="bi bi-trash-fill fs-5"></i>
                    </Button>
                  </OverlayTrigger>
                </div>
              </td>
            </tr>
          ))}
          {filteredPosts.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center text-muted">
                {searchTerm ? 'No se encontraron coincidencias' : 'No hay posts disponibles'}
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <DeleteConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        postName={postToDelete?.name || ''}
      />

      <EditPostModal
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        onConfirm={confirmEdit}
        post={postToEdit}
      />
    </div>
  );
};

export default PostList;

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchFurnitureById, deleteFurniture } from '../redux/furnitureSlice';
import './FurnitureDetail.css';

function FurnitureDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem, loading, error } = useSelector((state) => state.furniture);

  useEffect(() => {
    dispatch(fetchFurnitureById(id));
  }, [dispatch, id]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      dispatch(deleteFurniture(id));
      navigate('/');
    }
  };

  if (loading) {
    return <div className="loading">Loading furniture details...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!selectedItem) {
    return <div className="error">Furniture not found</div>;
  }

  return (
    <div className="furniture-detail">
      <div className="detail-container">
        <div className="detail-image">
          {selectedItem.imageUrl ? (
            <img src={selectedItem.imageUrl} alt={selectedItem.name} />
          ) : (
            <div className="no-image-large">No Image Available</div>
          )}
        </div>
        <div className="detail-info">
          <h1>{selectedItem.name}</h1>
          <p className="detail-category">Category: {selectedItem.category}</p>
          <p className="detail-price">${selectedItem.price}</p>
          <p className={`detail-stock ${selectedItem.inStock ? 'in-stock' : 'out-of-stock'}`}>
            {selectedItem.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </p>
          <div className="detail-description">
            <h3>Description</h3>
            <p>{selectedItem.description || 'No description available'}</p>
          </div>
          <div className="detail-buttons">
            <Link to={`/edit/${selectedItem.id}`} className="btn btn-edit">
              Edit
            </Link>
            <button onClick={handleDelete} className="btn btn-delete">
              Delete
            </button>
            <Link to="/" className="btn btn-back">
              Back to List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FurnitureDetail;
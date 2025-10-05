import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFurniture, deleteFurniture } from '../redux/furnitureSlice';
import { Link } from 'react-router-dom';
import './FurnitureList.css';

function FurnitureList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.furniture);

  useEffect(() => {
    dispatch(fetchFurniture());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      dispatch(deleteFurniture(id));
    }
  };

  if (loading) {
    return <div className="loading">Loading furniture...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="furniture-list">
      <h2>Our Furniture Collection</h2>
      {items.length === 0 ? (
        <p className="empty-message">No furniture items yet. Add some!</p>
      ) : (
        <div className="furniture-grid">
          {items.map((item) => (
            <div key={item.id} className="furniture-card">
              <div className="furniture-image">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
              </div>
              <div className="furniture-info">
                <h3>{item.name}</h3>
                <p className="category">{item.category}</p>
                <p className="description">{item.description}</p>
                <p className="price">${item.price}</p>
                <p className={`stock ${item.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {item.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                </p>
                <div className="button-group">
                  <Link to={`/furniture/${item.id}`} className="btn btn-view">
                    View Details
                  </Link>
                  <Link to={`/edit/${item.id}`} className="btn btn-edit">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FurnitureList;
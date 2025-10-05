import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFurniture, updateFurniture } from '../redux/furnitureSlice';
import { useNavigate } from 'react-router-dom';
import './FurnitureForm.css';

function FurnitureForm({ editMode = false, furnitureId = null }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem, loading } = useSelector((state) => state.furniture);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    imageUrl: '',
    inStock: true,
  });

  useEffect(() => {
    if (editMode && selectedItem) {
      setFormData({
        name: selectedItem.name || '',
        category: selectedItem.category || '',
        price: selectedItem.price || '',
        description: selectedItem.description || '',
        imageUrl: selectedItem.imageUrl || '',
        inStock: selectedItem.inStock !== undefined ? selectedItem.inStock : true,
      });
    }
  }, [editMode, selectedItem]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert price to number
    const dataToSubmit = {
      ...formData,
      price: parseFloat(formData.price),
    };

    try {
      if (editMode) {
        await dispatch(updateFurniture({ id: furnitureId, data: dataToSubmit })).unwrap();
        alert('Furniture updated successfully!');
      } else {
        await dispatch(addFurniture(dataToSubmit)).unwrap();
        alert('Furniture added successfully!');
      }
      navigate('/');
    } catch (error) {
      alert('Error: ' + error);
    }
  };

  return (
    <div className="furniture-form-container">
      <h2>{editMode ? 'Edit Furniture' : 'Add New Furniture'}</h2>
      <form onSubmit={handleSubmit} className="furniture-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Modern Sofa"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Sofa">Sofa</option>
            <option value="Chair">Chair</option>
            <option value="Table">Table</option>
            <option value="Bed">Bed</option>
            <option value="Cabinet">Cabinet</option>
            <option value="Desk">Desk</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="e.g., 299.99"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Describe the furniture item..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="inStock"
              checked={formData.inStock}
              onChange={handleChange}
            />
            In Stock
          </label>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn btn-submit" disabled={loading}>
            {loading ? 'Saving...' : editMode ? 'Update Furniture' : 'Add Furniture'}
          </button>
          <button
            type="button"
            className="btn btn-cancel"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default FurnitureForm;
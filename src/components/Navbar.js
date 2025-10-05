import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { exportFurnitureJSON, importFurnitureJSON } from '../redux/furnitureSlice';

function Navbar() {
  const dispatch = useDispatch();
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🪑 FurniStore
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link to="/add" className="navbar-link">
              Add Furniture
            </Link>
          </li>
        </ul>
      </div>
    
        <div className="navbar-actions" style={{display:'flex', gap:'8px'}}>
          <button onClick={() => dispatch(exportFurnitureJSON())}>Export JSON</button>
          <label style={{ display: 'inline-block', padding: '6px 12px', border: '1px solid #ccc', borderRadius:'6px', cursor:'pointer' }}>
            Import JSON
            <input type="file" accept="application/json" style={{ display: 'none' }}
              onChange={(e) => { if (e.target.files?.[0]) dispatch(importFurnitureJSON(e.target.files[0])); }}/>
          </label>
        </div>
        
</nav>
  );
}

export default Navbar;
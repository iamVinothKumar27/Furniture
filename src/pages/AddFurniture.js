import React from 'react';
import FurnitureForm from '../components/FurnitureForm';

function AddFurniture() {
  return (
    <div className="page">
      <FurnitureForm editMode={false} />
    </div>
  );
}

export default AddFurniture;
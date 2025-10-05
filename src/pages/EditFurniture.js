import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchFurnitureById } from '../redux/furnitureSlice';
import FurnitureForm from '../components/FurnitureForm';

function EditFurniture() {
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchFurnitureById(id));
  }, [dispatch, id]);

  return (
    <div className="page">
      <FurnitureForm editMode={true} furnitureId={id} />
    </div>
  );
}

export default EditFurniture;
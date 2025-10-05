import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { listAll, getById, create as createItem, update as updateItem, remove as removeItem, exportToFile, importFromFile } from '../storage/jsonStorage';

// Thunks using local JSON storage
export const fetchFurniture = createAsyncThunk('furniture/fetchAll', async () => {
  const data = await listAll();
  return data;
});

export const fetchFurnitureById = createAsyncThunk('furniture/fetchById', async (id) => {
  const data = await getById(id);
  if (!data) throw new Error('Not found');
  return data;
});

export const addFurniture = createAsyncThunk('furniture/add', async (item) => {
  const created = await createItem(item);
  return created;
});

export const updateFurniture = createAsyncThunk('furniture/update', async ({ id, updatedData }) => {
  const updated = await updateItem(id, updatedData);
  return updated;
});

export const deleteFurniture = createAsyncThunk('furniture/delete', async (id) => {
  await removeItem(id);
  return id;
});

const furnitureSlice = createSlice({
  name: 'furniture',
  initialState: {
    items: [],
    selectedItem: null,
    loading: false,
    error: null
  },
  reducers: {
    clearSelected: (state) => { state.selectedItem = null; },
    exportFurnitureJSON: (state) => { exportToFile('furniture.json'); },
    // reducer to be triggered after import to set items
    setAll: (state, action) => { state.items = action.payload; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFurniture.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchFurniture.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchFurniture.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(fetchFurnitureById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchFurnitureById.fulfilled, (state, action) => { state.loading = false; state.selectedItem = action.payload; })
      .addCase(fetchFurnitureById.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(addFurniture.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addFurniture.fulfilled, (state, action) => { state.loading = false; state.items.push(action.payload); })
      .addCase(addFurniture.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(updateFurniture.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(updateFurniture.fulfilled, (state, action) => {
        state.loading = false;
        const i = state.items.findIndex(it => String(it.id) === String(action.payload.id));
        if (i >= 0) state.items[i] = action.payload;
        if (state.selectedItem && String(state.selectedItem.id) === String(action.payload.id)) {
          state.selectedItem = action.payload;
        }
      })
      .addCase(updateFurniture.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(deleteFurniture.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(deleteFurniture.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(it => String(it.id) !== String(action.payload));
      })
      .addCase(deleteFurniture.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  }
});

export const { clearSelected, exportFurnitureJSON, setAll } = furnitureSlice.actions;

// Helper thunk to import from file and update state
export const importFurnitureJSON = (file) => async (dispatch) => {
  const arr = await importFromFile(file);
  dispatch(setAll(arr));
};

export default furnitureSlice.reducer;

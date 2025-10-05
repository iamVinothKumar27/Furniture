import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddFurniture from './pages/AddFurniture';
import EditFurniture from './pages/EditFurniture';
import FurnitureDetail from './components/FurnitureDetail';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<AddFurniture />} />
              <Route path="/edit/:id" element={<EditFurniture />} />
              <Route path="/furniture/:id" element={<FurnitureDetail />} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
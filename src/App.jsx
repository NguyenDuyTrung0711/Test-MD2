import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductList from "./components/ProductList.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import ProductAdd from "./components/ProductAdd.jsx";
import ProductEdit from "./components/ProductEdit.jsx";
import './styles/App.css'; // Import file CSS dùng chung

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/add" element={<ProductAdd />} />
        <Route path="/edit/:id" element={<ProductEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
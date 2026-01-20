import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductAdd() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleAdd = async (e) => {
    e.preventDefault(); 
    const newProduct = { name, price: Number(price), description };
    
    await axios.post('http://localhost:3001/products', newProduct);
    alert("Thêm sản phẩm thành công!");
    navigate('/'); // Chuyển về trang danh sách
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Thêm sản phẩm mới</h2>
        <form onSubmit={handleAdd}>
          <div className="form-group">
            <label>Tên sản phẩm:</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Giá:</label>
            <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Mô tả:</label>
            <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
          </div>
          <button type="submit" className="btn btn-success">Thêm</button>
          <button type="button" onClick={() => navigate('/')} className="btn btn-secondary" style={{marginLeft: '10px'}}>Trở lại</button>
        </form>
      </div>
    </div>
  );
}

export default ProductAdd;
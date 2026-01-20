import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    // Lấy thông tin cũ để hiển thị lên form
    axios.get(`http://localhost:3001/products/${id}`).then(res => {
      setName(res.data.name);
      setPrice(res.data.price);
      setDescription(res.data.description);
    });
  }, [id]);

 const handleUpdate = (e) => {
  e.preventDefault();
  axios.put(`http://localhost:3001/products/${id}`, { name, price, description })
    .then(() => {
      alert("Cập nhật thành công!");
      navigate('/');
    });
};

  return (
    <div className="container">
      <div className="card">
        <h2>Sửa sản phẩm</h2>
        <form onSubmit={handleUpdate}>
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
          <button type="submit" className="btn btn-primary">Lưu lại</button>
          <button type="button" onClick={() => navigate('/')} className="btn btn-secondary" style={{marginLeft: '10px'}}>Trở lại</button>
        </form>
      </div>
    </div>
  );
}

export default ProductEdit;
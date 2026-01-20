import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { id } = useParams(); // Lấy ID từ URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="container">
      <div className="card">
        <h2>Chi tiết sản phẩm</h2>
        <p><strong>Tên sản phẩm:</strong> {product.name}</p>
        <p><strong>Giá:</strong> {product.price.toLocaleString()} đ</p>
        <p><strong>Mô tả:</strong> {product.description}</p>
        <Link to="/" className="btn btn-secondary">Trở lại</Link>
      </div>
    </div>
  );
}

export default ProductDetail;
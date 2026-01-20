import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../styles/ProductList.css'; // Import CSS

function ProductList() {
  const [products, setProducts] = useState([]);

  // Lấy dữ liệu khi component được gắn vào (mount)
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:3001/products');
      setProducts(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy dữ liệu:", error);
    }
  };

  const deleteProduct = async (id) => {
    // Màn hình 5: Popup xác nhận
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) {
      await axios.delete(`http://localhost:3001/products/${id}`);
      alert("Xóa thành công!");
      fetchProducts(); // Tải lại danh sách sau khi xóa
    }
  };

  return (
    <div className="container">
      <h1>Danh sách sản phẩm</h1>
      <Link to="/add" className="btn btn-success">Thêm mới</Link>
      
      <table className="table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>
                <Link to={`/product/${item.id}`}>{item.name}</Link>
              </td>
              <td>{item.description}</td>
              <td>{item.price.toLocaleString()} đ</td>
              <td>
                <Link to={`/edit/${item.id}`} className="btn btn-primary" style={{marginRight: '5px'}}>Sửa</Link>
                <button onClick={() => deleteProduct(item.id)} className="btn btn-danger">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
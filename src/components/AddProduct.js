import React, { useState } from 'react';
import { createProduct } from '../services/api';

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    price: ''
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct(product);
    alert('Product added successfully!');
    setProduct({ name: '', price: '' });
  };

  return (
    <div>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddProduct;

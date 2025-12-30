import React, { useEffect, useState } from 'react';
import { fetchProducts, deleteProduct } from '../services/api';

function ProductList() {
  // State to store products
  const [products, setProducts] = useState([]);

  // State to show loading text
  const [loading, setLoading] = useState(true);

  // This runs when the page loads
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetchProducts();
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter(product => product._id !== id));
  };

  // Loading state
  if (loading) {
    return <h3>Loading products...</h3>;
  }

  return (
    <div>
      <h2>Product List</h2>

      {products.length === 0 && <p>No products found</p>}

      {products.map(product => (
        <div key={product._id}>
          <strong>{product.name}</strong> - ₹{product.price}
          <button onClick={() => handleDelete(product._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

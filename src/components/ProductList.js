import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProducts, deleteProduct } from '../services/api';
import './ProductList.css';

const BACKEND_URL = 'http://localhost:3000';

function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetchProducts();
      setProducts(response?.data?.data || []);
    } catch (err) {
      console.error('Error fetching products', err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      try {
        await deleteProduct(id);
        setProducts(prev => prev.filter(p => p._id !== id));
      } catch (err) {
        console.error('Delete failed', err);
        alert('Failed to delete product');
      }
    }
  };

  // Filter products by search term
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      {/* Header */}
      <div className="products-header">
        <div>
          <h1>Products Catalog</h1>
          <p className="product-count">
            {sortedProducts.length} of {products.length} products
          </p>
        </div>
        <button 
          className="btn-refresh"
          onClick={loadProducts}
          title="Refresh products"
        >
          ↻ Refresh
        </button>
      </div>

      {error && (
        <div className="error-banner">
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}

      {/* Controls */}
      <div className="products-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              className="btn-clear"
              onClick={() => setSearchTerm('')}
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      {sortedProducts.length === 0 ? (
        <div className="no-products">
          <p>No products found</p>
          {searchTerm && (
            <small>Try a different search term</small>
          )}
        </div>
      ) : (
        <div className="products-grid">
          {sortedProducts.map(product => {
            const imageUrl = product.image
              ? `${BACKEND_URL}${product.image}`
              : null;

            return (
              <div key={product._id} className="product-card">
                {/* Image Container */}
                <div className="product-image-container">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="product-image"
                      onError={(e) => {
                        console.error('Image failed:', imageUrl);
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="product-image-placeholder">
                      No Image
                    </div>
                  )}
                  
                  {/* Stock Badge */}
                  <div className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </div>
                </div>

                {/* Product Info */}
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  
                  {product.description && (
                    <p className="product-description">{product.description}</p>
                  )}

                  <div className="product-price">
                    ₹{product.price.toLocaleString('en-IN')}
                  </div>

                  {/* Actions */}
                  <div className="product-actions">
                    <button
                      onClick={() => handleDelete(product._id, product.name)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => navigate(`/product/${product._id}`)}
                      className="btn-view"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductList;

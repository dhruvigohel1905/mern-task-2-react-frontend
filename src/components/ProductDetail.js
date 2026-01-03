import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProducts, deleteProduct } from '../services/api';
import './ProductDetail.css';

const BACKEND_URL = 'http://localhost:3000';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError('');
      // Fetch all products and find the one with matching ID
      const response = await fetchProducts(1, 100);
      const products = response?.data?.data || [];
      const foundProduct = products.find(p => p._id === id);

      if (!foundProduct) {
        setError('Product not found');
        setProduct(null);
      } else {
        setProduct(foundProduct);
      }
    } catch (err) {
      console.error('Error fetching product', err);
      setError('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      try {
        await deleteProduct(id);
        navigate('/');
      } catch (err) {
        console.error('Delete failed', err);
        alert('Failed to delete product');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="product-detail-card">
          <button 
            className="btn-action btn-back"
            onClick={() => navigate('/')}
          >
            Back to Products
          </button>
          {error && (
            <div className="error-container">
              {error}
            </div>
          )}
          <div className="not-found">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist or has been deleted.</p>
            <button 
              className="btn-action btn-back"
              onClick={() => navigate('/')}
            >
              Return to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const imageUrl = product.image
    ? `${BACKEND_URL}${product.image}`
    : null;

  const createdDate = new Date(product.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const updatedDate = new Date(product.updatedAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        {/* Back Button */}
        <button 
          className="btn-action btn-back"
          onClick={() => navigate('/')}
          style={{ marginBottom: '30px', width: 'fit-content' }}
        >
          Back to Products
        </button>

        {/* Main Content */}
        <div className="product-detail-header">
          {/* Image Section */}
          <div className="product-image-section">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="product-image-large"
                onError={(e) => {
                  console.error('Image failed to load:', imageUrl);
                  e.target.style.display = 'none';
                }}
              />
            ) : (
              <div className="product-image-placeholder-large">
                📷
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="product-info-section">
            <h1 className="product-detail-name">{product.name}</h1>

            <div className="product-detail-price">
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            {product.description && (
              <p className="product-detail-description">
                {product.description}
              </p>
            )}

            {/* Meta Information */}
            <div className="product-detail-meta">
              <div className="meta-item">
                <span className="meta-label">Stock Status</span>
                <span className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Product ID</span>
                <span className="meta-value">{product._id}</span>
              </div>
            </div>

            {/* Timestamps */}
            <div className="product-timestamps">
              <div className="timestamp">
                <span><strong>Created:</strong></span>
                <span>{createdDate}</span>
              </div>
              <div className="timestamp">
                <span><strong>Last Updated:</strong></span>
                <span>{updatedDate}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="product-actions">
              <button
                className="btn-action btn-delete"
                onClick={handleDelete}
              >
                Delete Product
              </button>
              <button
                className="btn-action btn-edit"
                onClick={() => alert('Edit feature coming soon!')}
              >
                Edit Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

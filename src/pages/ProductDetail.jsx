import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getProduct(id);
      setProduct(response.data.data.product || response.data.data);
      setSelectedImage(0);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        'Failed to load product details.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 99)) {
      setQuantity(newQuantity);
    }
  };

  // Check if product is on sale
  const isOnSale = product?.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercent = isOnSale 
    ? Math.round((1 - product.price / product.compareAtPrice) * 100) 
    : 0;

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <div className="error-container">
          <span className="error-icon">😕</span>
          <h2>Product not found</h2>
          <p>{error || 'This product does not exist.'}</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Get images array
  const images = product.images || [];
  const currentImage = images[selectedImage] || 'https://via.placeholder.com/500x400?text=No+Image';

  return (
    <div className="product-detail-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="product-detail-container">
        <div className="product-detail-images">
          <div className="product-detail-main-image">
            <img 
              src={currentImage} 
              alt={product.name}
            />
            {isOnSale && (
              <span className="sale-badge-large">-{discountPercent}% OFF</span>
            )}
          </div>
          
          {/* Image thumbnails */}
          {images.length > 1 && (
            <div className="product-thumbnails">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info">
          {product.featured && (
            <span className="featured-tag">⭐ Featured Product</span>
          )}
          
          <h1 className="product-detail-name">{product.name}</h1>
          
          {/* Rating */}
          {product.rating && (
            <div className="product-detail-rating">
              <span className="stars">
                {'★'.repeat(Math.round(product.rating))}
                {'☆'.repeat(5 - Math.round(product.rating))}
              </span>
              <span className="rating-value">{product.rating}</span>
              <span className="review-count">({product.reviewCount || 0} reviews)</span>
            </div>
          )}
          
          <div className="product-detail-pricing">
            <span className="product-detail-price">${product.price?.toFixed(2)}</span>
            {isOnSale && (
              <>
                <span className="product-detail-compare-price">${product.compareAtPrice?.toFixed(2)}</span>
                <span className="discount-badge">Save {discountPercent}%</span>
              </>
            )}
          </div>

          <div className="product-detail-stock">
            {product.stock > 0 ? (
              <span className="in-stock">✓ In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-of-stock">✕ Out of Stock</span>
            )}
          </div>

          <p className="product-detail-description">
            {product.description}
          </p>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="product-tags">
              {product.tags.map((tag, index) => (
                <span key={index} className="product-tag">{tag}</span>
              ))}
            </div>
          )}

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="product-specifications">
              <h3>Specifications</h3>
              <div className="specs-grid">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="spec-item">
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="product-detail-actions">
            <div className="quantity-selector">
              <button 
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="qty-btn"
              >
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= (product.stock || 99)}
                className="qty-btn"
              >
                +
              </button>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`btn btn-add-to-cart ${addedToCart ? 'added' : ''}`}
            >
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
          </div>

          <Link to="/cart" className="btn btn-secondary view-cart-btn">
            View Cart
          </Link>

          {/* SKU */}
          {product.sku && (
            <p className="product-sku">SKU: {product.sku}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

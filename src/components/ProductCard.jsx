import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  // Get first image from images array
  const productImage = product.images?.[0] || 'https://via.placeholder.com/300x200?text=No+Image';
  
  // Check if product is on sale
  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercent = isOnSale 
    ? Math.round((1 - product.price / product.compareAtPrice) * 100) 
    : 0;

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image-container">
        <img 
          src={productImage} 
          alt={product.name}
          className="product-image"
        />
        {product.stock === 0 && (
          <span className="out-of-stock-badge">Out of Stock</span>
        )}
        {product.featured && product.stock > 0 && (
          <span className="featured-badge">Featured</span>
        )}
        {isOnSale && product.stock > 0 && (
          <span className="sale-badge">-{discountPercent}%</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        {/* Rating */}
        {product.rating && (
          <div className="product-rating">
            <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span className="rating-text">{product.rating} ({product.reviewCount || 0})</span>
          </div>
        )}
        
        <p className="product-description">
          {product.description?.substring(0, 80)}
          {product.description?.length > 80 ? '...' : ''}
        </p>
        
        <div className="product-footer">
          <div className="product-pricing">
            <span className="product-price">${product.price?.toFixed(2)}</span>
            {isOnSale && (
              <span className="product-compare-price">${product.compareAtPrice?.toFixed(2)}</span>
            )}
          </div>
          <button 
            className="btn btn-add-cart"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

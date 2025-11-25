import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getOrders();
      setOrders(response.data.data.orders || response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        'Failed to load orders. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'status-pending',
      processing: 'status-processing',
      shipped: 'status-shipped',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled'
    };
    return colors[status] || 'status-pending';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      processing: '📦',
      shipped: '🚚',
      delivered: '✅',
      cancelled: '❌'
    };
    return icons[status] || '📋';
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="error-container">
          <span className="error-icon">😕</span>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button onClick={fetchOrders} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h1>Order History</h1>
          <p className="orders-subtitle">Track and manage your orders</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <span className="empty-orders-icon">📋</span>
            <h2>No orders yet</h2>
            <p>When you place orders, they will appear here.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div className="order-info">
                    <span className="order-id">Order #{order.id?.slice(-8) || order.id}</span>
                    <span className="order-date">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'N/A'}
                    </span>
                  </div>
                  <span className={`order-status ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items?.slice(0, 3).map((item, index) => (
                    <div key={index} className="order-item">
                      <img 
                        src={item.product?.image || item.image || 'https://via.placeholder.com/60x60?text=No+Image'} 
                        alt={item.product?.name || item.name}
                        className="order-item-image"
                      />
                      <div className="order-item-details">
                        <span className="order-item-name">
                          {item.product?.name || item.name || 'Product'}
                        </span>
                        <span className="order-item-qty">
                          Qty: {item.quantity} × ${item.price?.toFixed(2) || '0.00'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {order.items?.length > 3 && (
                    <span className="order-more-items">
                      +{order.items.length - 3} more items
                    </span>
                  )}
                </div>

                <div className="order-card-footer">
                  <div className="order-total">
                    <span className="total-label">Total</span>
                    <span className="total-amount">${order.total?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="order-actions">
                    {order.status === 'delivered' && (
                      <button className="btn btn-secondary btn-sm">
                        Buy Again
                      </button>
                    )}
                    {(order.status === 'pending' || order.status === 'processing') && (
                      <span className="order-tracking">
                        🔄 Processing your order
                      </span>
                    )}
                    {order.status === 'shipped' && (
                      <span className="order-tracking">
                        📍 On the way
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;


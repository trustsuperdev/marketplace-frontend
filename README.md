# Marketplace Frontend

A modern React-based e-commerce frontend application built with Vite. This application provides a complete shopping experience with user authentication, product browsing, and cart management.

## 🚀 Features

### Core Features
- **User Authentication** - Login/logout with JWT token management
- **Product Catalog** - Browse products with images, prices, and ratings
- **Product Details** - View detailed product information with image gallery
- **Shopping Cart** - Add, update, and remove items with real-time totals
- **Protected Routes** - Secure pages requiring authentication

### Additional Features
- **Product Filtering** - Filter by category, price range, and search
- **Product Sorting** - Sort by price or name
- **User Profile** - View and edit profile information
- **Order History** - View past orders and their status
- **Responsive Design** - Optimized for desktop and mobile devices
- **Sale Prices** - Display discounts with original price comparison
- **Product Ratings** - Star ratings with review counts

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **Context API** - State management for auth and cart

## 📁 Project Structure

```
src/
├── components/
│   ├── Cart.jsx           # Shopping cart with item management
│   ├── Navbar.jsx         # Navigation with user dropdown
│   ├── ProductCard.jsx    # Product card for grid display
│   └── ProtectedRoute.jsx # Route guard for authenticated routes
├── context/
│   ├── AuthContext.jsx    # Authentication state management
│   └── CartContext.jsx    # Shopping cart state management
├── pages/
│   ├── Login.jsx          # User login page
│   ├── Orders.jsx         # Order history page
│   ├── ProductDetail.jsx  # Single product view
│   ├── Products.jsx       # Product listing with filters
│   └── Profile.jsx        # User profile management
├── services/
│   └── api.js             # Axios API configuration
├── App.jsx                # Main app with routing
├── App.css                # Component styles
├── index.css              # Global styles
└── main.jsx               # Application entry point
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on `http://localhost:3000`

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🔗 API Integration

This frontend connects to the Marketplace Backend API:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login` | POST | User authentication |
| `/api/auth/profile` | GET | Get user profile |
| `/api/products` | GET | List all products |
| `/api/products/:id` | GET | Get product details |
| `/api/categories` | GET | List categories |
| `/api/orders` | GET | Get user orders |
| `/api/cart` | GET/POST | Cart operations |

## 🔐 Authentication

The app uses JWT (JSON Web Token) authentication:

1. User logs in with email/password
2. Server returns JWT token
3. Token is stored in `localStorage`
4. Token is automatically attached to API requests via Axios interceptor
5. Protected routes redirect to login if not authenticated

## 📱 Pages

| Route | Component | Auth Required | Description |
|-------|-----------|---------------|-------------|
| `/` | - | No | Redirects to /products |
| `/login` | Login | No | User login form |
| `/products` | Products | No | Product listing with filters |
| `/products/:id` | ProductDetail | No | Product details page |
| `/cart` | Cart | Yes | Shopping cart |
| `/profile` | Profile | Yes | User profile |
| `/orders` | Orders | Yes | Order history |

## 🎨 Styling

The application uses custom CSS with:

- **CSS Variables** - Consistent theming with color palette
- **Responsive Design** - Mobile-first approach
- **Modern Typography** - DM Sans & Playfair Display fonts
- **Smooth Animations** - Transitions and hover effects

## 📦 Dependencies

```json
{
  "axios": "^1.x",
  "react": "^19.x",
  "react-dom": "^19.x",
  "react-router-dom": "^7.x"
}
```

## 🧪 Test Credentials

For testing the application:

- **Email:** `john.doe@example.com`
- **Password:** `password123`

## 📄 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is for assessment purposes.

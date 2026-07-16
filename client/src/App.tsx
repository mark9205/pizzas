import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { CheckoutPage } from './components/CheckoutPage';
import { CartProvider, useCart } from './contexts/CartContext';

function App() {
  const [currentUser, setCurrentUser] = useState<{id: number, username: string, email: string} | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('currentUser');
    
    if (token && user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const handleAuthChange = (user: {id: number, username: string, email: string} | null) => {
    setCurrentUser(user);
  };

  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={<Login onAuthChange={handleAuthChange} />} 
          />
          
          <Route 
            path="/register" 
            element={<Register onAuthChange={handleAuthChange} />} 
          />
          
          <Route 
            path="/" 
            element={
              <ProtectedRoute 
                isAuthenticated={!!currentUser} 
                element={<Dashboard />} 
              />
            } 
          />
          
          <Route 
            path="/checkout" 
            element={<CheckoutPage />} 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

function Dashboard() {
  const { cart, totalQuantity, totalPrice, removeFromCart, clearCart } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    window.location.href = '/login';
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>Pizza Store</h1>
          <div style={styles.headerActions}>
            <span style={styles.cartInfo}>
              Корзина: {totalQuantity} товаров ({totalPrice} ₽)
            </span>
            <button style={styles.logoutButton} onClick={handleLogout}>
              Выйти
            </button>
          </div>
        </div>
      </header>
      
      <main style={styles.main}>
        <div style={styles.layout}>
          <div style={styles.menuSection}>
            <Menu cart={cart} />
          </div>
          <div style={styles.cartSection}>
            <Cart cart={cart} onRemoveItem={removeFromCart} onClearCart={clearCart} />
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '20px'
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    margin: 0,
    fontSize: '28px'
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  cartInfo: {
    fontSize: '16px'
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  main: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px'
  },
  menuSection: {
    minHeight: '500px'
  },
  cartSection: {
    position: 'sticky' as const,
    top: '20px',
    height: 'fit-content' as const
  }
};

export { App };

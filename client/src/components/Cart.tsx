import { useState, useEffect } from 'react';
import { CartItem, calculateCartTotal, calculateTotalQuantity } from '../types/cart';

interface CartProps {
  cart: CartItem[];
  onRemoveItem: (pizzaId: number) => void;
  onClearCart: () => void;
}

export function Cart({ cart, onRemoveItem, onClearCart }: CartProps) {
  const totalPrice = calculateCartTotal(cart);
  const totalQuantity = calculateTotalQuantity(cart);

  const [localCart, setLocalCart] = useState<CartItem[]>(cart);

  useEffect(() => {
    setLocalCart(cart);
  }, [cart]);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Корзина ({totalQuantity} товаров)</h2>
      <div style={styles.cartItems}>
        {localCart.map((item, index) => (
          <div key={`${item.pizza.id}-${index}`} style={styles.cartItem}>
            <div style={styles.cartItemInfo}>
              <h4 style={styles.cartItemName}>{item.pizza.name}</h4>
              <p style={styles.cartItemPrice}>{item.pizza.price} ₽ × {item.quantity} = {item.pizza.price * item.quantity} ₽</p>
            </div>
            <div style={styles.cartItemActions}>
              <button
                style={styles.removeItemButton}
                onClick={() => onRemoveItem(item.pizza.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={styles.cartSummary}>
        <p style={styles.totalText}>Итого: {totalPrice} ₽</p>
        <div style={styles.buttonGroup}>
          <button style={styles.clearButton} onClick={onClearCart}>
            Очистить
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '24px'
  } as React.CSSProperties,
  title: {
    margin: '0 0 20px 0',
    fontSize: '24px',
    color: '#1f2937'
  } as React.CSSProperties,
  cartItems: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
    marginBottom: '24px'
  } as React.CSSProperties,
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#f9fafb',
    borderRadius: '8px'
  } as React.CSSProperties,
  cartItemInfo: {
    flex: 1
  } as React.CSSProperties,
  cartItemName: {
    margin: '0 0 8px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937'
  } as React.CSSProperties,
  cartItemPrice: {
    margin: 0,
    fontSize: '14px',
    color: '#6b7280'
  } as React.CSSProperties,
  cartItemActions: {
    display: 'flex',
    alignItems: 'center'
  } as React.CSSProperties,
  removeItemButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  } as React.CSSProperties,
  cartSummary: {
    borderTop: '1px solid #e5e7eb',
    paddingTop: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as React.CSSProperties,
  totalText: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937'
  } as React.CSSProperties,
  buttonGroup: {
    display: 'flex',
    gap: '12px'
  } as React.CSSProperties,
  clearButton: {
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  } as React.CSSProperties,
  checkoutButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  } as React.CSSProperties
};

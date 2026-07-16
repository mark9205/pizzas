import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { pizzas, Pizza } from '../data/pizzas';
import { CartItem } from '../types/cart';
import { useCart } from '../contexts/CartContext';

interface MenuProps {
  cart: CartItem[];
}

export function Menu({ cart }: MenuProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        parsedCart.forEach((item: any) => {
          if (item.pizza.id && !quantities[item.pizza.id]) {
            setQuantities(prev => ({ ...prev, [item.pizza.id]: item.quantity }));
          }
        });
      } catch (e) {
        console.error('Ошибка при загрузке количеств:', e);
      }
    }
  }, []);

  const handleNavigateToCheckout = () => {
    navigate('/checkout');
  };

  const getQuantity = (pizzaId: number): number => {
    const cartItem = cart.find(item => item.pizza.id === pizzaId);
    if (cartItem) {
      return cartItem.quantity;
    }
    return quantities[pizzaId] || 0;
  };

  const handleAddToCart = (pizza: Pizza) => {
    const currentQty = quantities[pizza.id] || 0;
    const newQty = Math.min(currentQty + 1, 10);
    setQuantities(prev => ({
      ...prev,
      [pizza.id]: newQty
    }));
    addToCart(pizza.id, 1);
  };

  const handleRemoveFromCart = (pizzaId: number) => {
    const currentQty = quantities[pizzaId] || 0;
    if (currentQty > 0) {
      const newQty = Math.max(currentQty - 1, 0);
      setQuantities(prev => ({
        ...prev,
        [pizzaId]: newQty
      }));
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Наши пиццы</h2>
      <div style={styles.pizzaGrid}>
        {pizzas.map(pizza => {
          const quantity = getQuantity(pizza.id);
          return (
            <div key={pizza.id} style={styles.pizzaCard}>
              <img src={pizza.image} alt={pizza.name} style={styles.image} />
              <h3 style={styles.name}>{pizza.name}</h3>
              <p style={styles.description}>{pizza.description}</p>
              <p style={styles.price}>{pizza.price} ₽</p>
              {quantity > 0 ? (
                <div style={styles.quantityControl}>
                  <button
                    style={styles.quantityButton}
                    onClick={() => handleRemoveFromCart(pizza.id)}
                  >
                    -
                  </button>
                  <span style={styles.quantity}>{quantity}</span>
                  <button
                    style={styles.quantityButton}
                    onClick={() => handleAddToCart(pizza)}
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  style={styles.addButton}
                  onClick={() => handleAddToCart(pizza)}
                >
                  В корзину
                </button>
              )}
            </div>
          );
        })}
      </div>
      {cart.length > 0 && (
        <div style={styles.checkoutButtonContainer}>
          <button style={styles.checkoutButton} onClick={handleNavigateToCheckout}>
            Перейти в корзину
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    textAlign: 'center' as const,
    color: '#1f2937',
    marginBottom: '30px',
    fontSize: '32px'
  } as React.CSSProperties,
  pizzaGrid: {
    display: 'grid' as const,
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px'
  } as React.CSSProperties,
  pizzaCard: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s'
  } as React.CSSProperties,
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover' as const
  },
  name: {
    margin: '0',
    fontSize: '20px',
    color: '#1f2937',
    padding: '16px'
  } as React.CSSProperties,
  description: {
    color: '#6b7280',
    fontSize: '14px',
    padding: '0 16px 12px'
  } as React.CSSProperties,
  price: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb',
    padding: '8px 16px'
  } as React.CSSProperties,
  addButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color 0.2s'
  } as React.CSSProperties,
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    justifyContent: 'center'
  } as React.CSSProperties,
  quantityButton: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#e5e7eb',
    fontSize: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  } as React.CSSProperties,
  quantity: {
    fontSize: '16px',
    fontWeight: '600',
    minWidth: '24px',
    textAlign: 'center' as const
  } as React.CSSProperties,
  checkoutButtonContainer: {
    marginTop: '24px',
    textAlign: 'center' as const
  } as React.CSSProperties,
  checkoutButton: {
    backgroundColor: '#059669',
    color: 'white',
    border: 'none',
    padding: '14px 28px',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  } as React.CSSProperties
};

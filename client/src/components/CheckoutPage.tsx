import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { PaymentPage } from './PaymentPage';
import { SuccessPage } from './SuccessPage';

export function CheckoutPage() {
  const { cart, clearCart, totalQuantity, totalPrice } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<string>('Картой при получении');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'Картой онлайн') {
      setShowPaymentForm(true);
    } else {
      setShowSuccess(true);
      clearCart();
      setTimeout(() => {
        navigate('/');
      }, 5000);
    }
  };

  const handlePaymentSuccess = () => {
    setShowSuccess(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  if (cart.length === 0 && !showSuccess) {
    return (
      <div style={styles.container}>
        <div style={styles.checkoutContainer}>
          <h2 style={styles.title}>Оформление заказа</h2>
          <div style={styles.emptyCart}>
            <p>Корзина пуста</p>
            <button style={styles.backButton} onClick={() => navigate('/')}>
              Вернуться на главную
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showPaymentForm) {
    return <PaymentPage onPaymentSuccess={handlePaymentSuccess} />;
  }

  if (showSuccess) {
    return <SuccessPage />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.checkoutContainer}>
        <h2 style={styles.title}>Оформление заказа</h2>
        
        <div style={styles.orderSummary}>
          <h3 style={styles.summaryTitle}>Состав заказа</h3>
          {cart.map((item, index) => (
            <div key={`${item.pizza.id}-${index}`} style={styles.orderItem}>
              <div style={styles.orderItemName}>{item.pizza.name}</div>
              <div style={styles.orderItemDetails}>
                {item.pizza.price} ₽ × {item.quantity} = {item.pizza.price * item.quantity} ₽
              </div>
            </div>
          ))}
        </div>

        <div style={styles.totalSection}>
          <div style={styles.totalRow}>
            <span style={styles.totalLabel}>Итого:</span>
            <span style={styles.totalPrice}>{totalPrice} ₽</span>
          </div>
          <div style={styles.totalRow}>
            <span style={styles.totalLabel}>Товаров:</span>
            <span style={styles.totalQuantity}>{totalQuantity}</span>
          </div>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Имя</label>
            <input type="text" style={styles.input} placeholder="Введите ваше имя" required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Телефон</label>
            <input type="tel" style={styles.input} placeholder="+7 (999) 000-00-00" required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Город</label>
            <input type="text" list="cities" style={styles.input} placeholder="Выберите город" required />
            <datalist id="cities">
              <option value="Москва" />
              <option value="Санкт-Петербург" />
              <option value="Новосибирск" />
              <option value="Екатеринбург" />
              <option value="Казань" />
              <option value="Нижний Новгород" />
              <option value="Челябинск" />
              <option value="Самара" />
              <option value="Омск" />
              <option value="Ростов-на-Дону" />
              <option value="Уфа" />
              <option value="Красноярск" />
              <option value="Воронеж" />
              <option value="Пермь" />
              <option value="Волгоград" />
            </datalist>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Улица, дом, квартира</label>
            <textarea style={styles.textarea} placeholder="Улица, дом, квартира" rows={3} required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Способ оплаты</label>
            <select 
              style={styles.select}
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option>Картой при получении</option>
              <option>Картой онлайн</option>
              <option>Наличными</option>
            </select>
          </div>

          <button type="submit" style={styles.payButton}>
            Оформить заказ
          </button>
        </form>

        <div style={styles.successMessage}>
          <p>Нажимая кнопку "Оформить заказ", вы соглашаетесь с условиями обработки персональных данных</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '40px 20px'
  },
  checkoutContainer: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '32px'
  },
  title: {
    margin: '0 0 32px 0',
    fontSize: '28px',
    textAlign: 'center' as const,
    color: '#1f2937'
  } as React.CSSProperties,
  emptyCart: {
    textAlign: 'center' as const,
    padding: '60px 20px'
  } as React.CSSProperties,
  backButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  } as React.CSSProperties,
  orderSummary: {
    marginBottom: '32px'
  } as React.CSSProperties,
  summaryTitle: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    color: '#1f2937'
  } as React.CSSProperties,
  orderItem: {
    padding: '12px 0',
    borderBottom: '1px solid #e5e7eb'
  } as React.CSSProperties,
  orderItemName: {
    margin: '0 0 4px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937'
  } as React.CSSProperties,
  orderItemDetails: {
    margin: 0,
    fontSize: '14px',
    color: '#6b7280'
  } as React.CSSProperties,
  totalSection: {
    borderTop: '2px solid #f3f4f6',
    paddingTop: '24px',
    marginBottom: '32px'
  } as React.CSSProperties,
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px'
  } as React.CSSProperties,
  totalLabel: {
    fontSize: '16px',
    color: '#374151'
  } as React.CSSProperties,
  totalPrice: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb'
  } as React.CSSProperties,
  totalQuantity: {
    fontSize: '16px',
    color: '#6b7280'
  } as React.CSSProperties,
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  } as React.CSSProperties,
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  } as React.CSSProperties,
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151'
  },
  input: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  textarea: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    fontFamily: 'inherit'
  } as React.CSSProperties,
  select: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    backgroundColor: 'white'
  },
  payButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '16px',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '16px',
    transition: 'background-color 0.2s'
  } as React.CSSProperties,
  successMessage: {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: '#f0fdf4',
    borderRadius: '8px',
    border: '1px solid #bbf7d0'
  } as React.CSSProperties
};

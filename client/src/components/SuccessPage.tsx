export function SuccessPage() {
  return (
    <div style={styles.container}>
      <div style={styles.successContainer}>
        <div style={styles.checkmark}>
          <svg viewBox="0 0 24 24" style={styles.checkmarkIcon}>
            <path fill="none" stroke="white" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 style={styles.title}>Заказ успешно оформлен!</h2>
        <p style={styles.message}>
          Спасибо за заказ! Мы свяжемся с вами в ближайшее время для подтверждения.
        </p>
        <div style={styles.infoBox}>
          <p style={styles.infoText}>
            Если вы выбрали оплату картой при получении, оплата будет произведена при доставке.
            Для онлайн-оплаты деньги будут списаны с вашей карты.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  successContainer: {
    maxWidth: '500px',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '48px 32px',
    textAlign: 'center' as const
  } as React.CSSProperties,
  checkmark: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#10b981',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px'
  } as React.CSSProperties,
  checkmarkIcon: {
    width: '40px',
    height: '40px',
    stroke: 'white'
  },
  title: {
    margin: '0 0 16px 0',
    fontSize: '28px',
    color: '#1f2937'
  } as React.CSSProperties,
  message: {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '32px'
  } as React.CSSProperties,
  infoBox: {
    padding: '20px',
    backgroundColor: '#f0fdf4',
    borderRadius: '8px',
    border: '1px solid #bbf7d0'
  } as React.CSSProperties,
  infoText: {
    margin: 0,
    fontSize: '14px',
    color: '#15803d'
  } as React.CSSProperties
};

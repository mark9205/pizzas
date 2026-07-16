interface PaymentPageProps {
  onPaymentSuccess: () => void;
}

export function PaymentPage({ onPaymentSuccess }: PaymentPageProps) {
  return (
    <div style={styles.container}>
      <div style={styles.paymentContainer}>
        <h2 style={styles.title}>Оплата картой</h2>
        
        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Номер карты</label>
            <input type="text" style={styles.input} placeholder="0000 0000 0000 0000" maxLength={19} />
          </div>

          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Срок действия</label>
              <input type="text" style={styles.input} placeholder="MM/YY" maxLength={5} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>CVC/CVV</label>
              <input type="text" style={styles.input} placeholder="123" maxLength={3} />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>На кого оформлена</label>
            <input type="text" style={styles.input} placeholder="ИВАНОВ ИВАН" />
          </div>

          <button type="submit" style={styles.payButton} onClick={onPaymentSuccess}>
            Оплатить
          </button>
        </form>

        <div style={styles.infoMessage}>
          <p>Безопасно зашифровано. При нажатии "Оплатить" средства будут заблокированы.</p>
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
  paymentContainer: {
    maxWidth: '500px',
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
  formRow: {
    display: 'flex',
    gap: '20px'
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
  infoMessage: {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: '#eff6ff',
    borderRadius: '8px',
    border: '1px solid #dbeafe'
  } as React.CSSProperties,
  infoMessageText: {
    margin: 0,
    fontSize: '14px',
    color: '#1e40af'
  } as React.CSSProperties
};

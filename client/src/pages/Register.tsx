import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  success: boolean;
  message?: string;
  data?: {
    id: number;
    username: string;
    email: string;
    createdAt: string;
  };
  token?: string;
}

export function Register({ onAuthChange }: { onAuthChange: (user: {id: number, username: string, email: string} | null) => void }) {
  const [formData, setFormData] = useState<RegisterInput>({
    username: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post<RegisterResponse>('/api/auth/register', formData);

      if (response.data.success) {
        await handleLogin(formData.username, formData.password);
      }
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 409) {
          setError('Пользователь с таким именем уже существует');
        } else if (err.response?.status === 400) {
          setError('Неверные данные. Пожалуйста, проверьте введенные данные.');
        } else {
          setError('Ошибка при регистрации. Пожалуйста, попробуйте снова.');
        }
      } else {
        setError('Неожиданная ошибка. Пожалуйста, попробуйте снова.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (username: string, password: string) => {
    try {
      const response = await axios.post<RegisterResponse>('/api/auth/login', {
        username,
        password
      });

      if (response.data.success && response.data.data) {
        localStorage.setItem('authToken', response.data.token || '');
        localStorage.setItem('currentUser', JSON.stringify(response.data.data));
        
        onAuthChange(response.data.data);
        
        setSuccess(true);
        
        setTimeout(() => {
          navigate('/');
        }, 2000);
      }
    } catch (err) {
      setError('Ошибка при входе после регистрации. Попробуйте войти вручную.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.title}>Регистрация</h1>
        
        {success && (
          <div style={styles.successMessage}>
            Регистрация успешна! Перенаправление...
          </div>
        )}

        {error && (
          <div style={styles.errorMessage}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="username">
              Имя пользователя
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Выберите имя пользователя"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">
              Электронная почта
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="user@example.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="password">
              Пароль
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="••••••••"
              minLength={6}
            />
            <span style={styles.hint}>
              Минимум 6 символов
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{ ...styles.button, ...(isLoading ? styles.buttonDisabled : {}) }}
          >
            {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>

        <p style={styles.linkContainer}>
          Уже есть аккаунт?{' '}
          <a href="/login" style={styles.link}>
            Войти
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px'
  },
  formContainer: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px'
  },
  title: {
    textAlign: 'center' as const,
    color: '#1f2937',
    marginBottom: '30px',
    fontSize: '28px'
  } as React.CSSProperties,
  successMessage: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    textAlign: 'center'
  } as React.CSSProperties,
  errorMessage: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    textAlign: 'center'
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
    borderRadius: '6px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  hint: {
    fontSize: '12px',
    color: '#6b7280'
  },
  button: {
    backgroundColor: '#059669',
    color: 'white',
    padding: '14px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  buttonDisabled: {
    backgroundColor: '#6ee7b7',
    cursor: 'not-allowed'
  },
  linkContainer: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: '#6b7280'
  } as React.CSSProperties,
  link: {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '500'
  }
};

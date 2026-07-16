import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem } from '../types/cart';
import { Pizza } from '../data/pizzas';

interface CartContextType {
  cart: CartItem[];
  addToCart: (pizzaId: number, quantity: number) => void;
  removeFromCart: (pizzaId: number) => void;
  clearCart: () => void;
  totalQuantity: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
      } catch (e) {
        console.error('Ошибка при загрузке корзины:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (pizzaId: number, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.pizza.id === pizzaId);
      if (existingItem) {
        return prevCart.map(item =>
          item.pizza.id === pizzaId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      const pizza = pizzasData.find((p: Pizza) => p.id === pizzaId);
      return [...prevCart, { pizza: pizza || { id: pizzaId, name: '', description: '', price: 0, image: '' }, quantity }];
    });
  };

  const removeFromCart = (pizzaId: number) => {
    setCart(prevCart => prevCart.filter(item => item.pizza.id !== pizzaId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.pizza.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalQuantity, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

const pizzasData: Pizza[] = [
  {
    id: 1,
    name: 'Пепперони фреш',
    description: '30 см, традиционное тесто 30, 580 г\nПикантная пепперони, увеличенная порция моцареллы, томаты, фирменный томатный соус',
    price: 580,
    image: 'https://media.dodostatic.net/image/r:1875x1875/0198bf57bc517218ab93c762f4b0193e.webp'
  },
  {
    id: 2,
    name: 'Ветчина и грибы',
    description: '30 см, традиционное тесто 30, 580 г\nВетчина, шампиньоны, увеличенная порция моцареллы, фирменный томатный соус',
    price: 550,
    image: 'https://media.dodostatic.net/image/r:1875x1875/0198c659b357718f9c77ad0dc392dadf.webp'
  },
  {
    id: 3,
    name: 'Овощи и грибы',
    description: '30 см, традиционное тесто 30, 610 г\nШампиньоны, томаты, сладкий перец, красный лук, кубики брынзы, моцарелла, фирменный томатный соус, итальянские травы',
    price: 590,
    image: 'https://media.dodostatic.net/image/r:1875x1875/019d393af27672229e382b37b1988f6c.webp'
  },
  {
    id: 4,
    name: 'Маргарита',
    description: 'Классическая пицца с томатным соусом, моцареллой и свежим базиликом',
    price: 450,
    image: 'https://images.unsplash.com/photo-1574071318503-3b855913041f?w=500&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Четыре сыра',
    description: 'Пицца с сместью четырех видов сыра: моцарелла, голубой сыр, пармезан и проволоне',
    price: 620,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=300&fit=crop'
  }
];

(window as any).pizzasData = pizzasData;

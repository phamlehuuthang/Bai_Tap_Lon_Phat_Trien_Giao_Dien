import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const FloatingCart = () => {
  const { cartCount } = useCart();

  if (cartCount === 0) return null;

  return (
    <Link 
      to="/gio-hang" 
      className="fixed bottom-10 right-10 z-50 bg-[#e74c3c] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 group no-underline"
    >
      <i className="fas fa-shopping-cart text-white text-2xl"></i>
      
      {/* Badge */}
      <div className="absolute -top-1 -right-1 bg-[#4caf50] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-primary shadow-lg">
        {cartCount}
      </div>
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
        Xem giỏ hàng
      </span>
    </Link>
  );
};

export default FloatingCart;

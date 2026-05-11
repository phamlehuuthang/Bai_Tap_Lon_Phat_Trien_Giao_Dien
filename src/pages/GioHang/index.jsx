import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const GioHang = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Giỏ hàng của bạn đang trống!');
      return;
    }
    alert('Đã gửi đơn hàng thành công!');
    clearCart();
  };

  const formatPrice = (price) => new Intl.NumberFormat('vi-VN').format(price) + '₫';

  return (
    <div className="bg-primary-dark min-h-screen pt-24 pb-32 text-white">
      <div className="max-w-[1400px] mx-auto px-4 xl:px-20 mt-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-white/5 pb-10">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter italic mb-2">GIỎ <span className="text-accent italic">HÀNG</span></h1>
            <p className="text-gray-500 font-medium uppercase tracking-[0.2em] text-xs">Bạn đang có {cartItems.length} sản phẩm trong giỏ hàng</p>
          </div>
          <Link to="/san-pham/all" className="text-accent font-black uppercase tracking-widest text-sm hover:underline mb-2">
            Tiếp tục mua sắm <i className="fas fa-arrow-right ml-2 text-[10px]"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* List Section */}
          <div className="lg:col-span-8 space-y-4 animate-fadeInLeft">
            {cartItems.map((item) => (
              <div key={`${item.type}-${item.id}`} className="bg-primary/30 border border-white/5 p-6 rounded-[35px] backdrop-blur-md hover:border-accent/30 transition-all group">
                <div className="flex flex-col sm:flex-row items-center gap-8">
                  {/* Image */}
                  <div className="relative w-32 h-32 shrink-0 bg-white/5 rounded-3xl p-4 overflow-hidden">
                    <img 
                      src={item.image.replace('../../imgs/', '/imgs/')} 
                      alt={item.name} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-grow text-center sm:text-left">
                    <h5 className="text-lg font-black uppercase tracking-tight mb-1 group-hover:text-accent transition-colors">{item.name}</h5>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-4">Loại: {item.type}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <span className="text-accent font-black">{formatPrice(item.price)}</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col items-center sm:items-end gap-4 w-full sm:w-auto">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1 shrink-0">
                      <button 
                        className="w-8 h-8 flex items-center justify-center hover:text-accent transition-colors"
                        onClick={() => updateQuantity(item.id, item.type, Math.max(1, item.quantity - 1))}
                      >
                        <i className="fas fa-minus text-[10px]"></i>
                      </button>
                      <input 
                        type="number" 
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, item.type, Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-12 bg-transparent text-center font-black text-base outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button 
                        className="w-8 h-8 flex items-center justify-center hover:text-accent transition-colors"
                        onClick={() => updateQuantity(item.id, item.type, item.quantity + 1)}
                      >
                        <i className="fas fa-plus text-[10px]"></i>
                      </button>
                    </div>
                    <div className="text-xl font-black">{formatPrice(item.price * item.quantity)}</div>
                    <button 
                      className="text-accent border border-accent/30 px-4 py-1.5 rounded-lg hover:bg-accent hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.1em]"
                      onClick={() => removeFromCart(item.id, item.type)}
                    >
                      Xóa sản phẩm
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {cartItems.length === 0 && (
              <div className="text-center py-32 bg-primary/20 rounded-[50px] border border-dashed border-white/10">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                  <i className="fas fa-shopping-bag text-3xl text-gray-700"></i>
                </div>
                <p className="text-2xl font-black uppercase tracking-tighter text-gray-500">Giỏ hàng trống</p>
                <Link to="/san-pham/all" className="mt-8 inline-block bg-accent text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">
                  Khám phá ngay
                </Link>
              </div>
            )}
          </div>

          {/* Checkout Side */}
          <div className="lg:col-span-4 animate-fadeInRight">
            <div className="sticky top-24 space-y-8">
              <div className="bg-primary/30 border border-white/5 p-10 rounded-[40px] backdrop-blur-xl shadow-2xl">
                <h3 className="text-xl font-black uppercase tracking-widest mb-10 border-b border-white/5 pb-6">Tổng đơn hàng</h3>
                
                <div className="space-y-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Tạm tính</span>
                    <span className="font-bold">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Phí vận chuyển</span>
                    <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">Miễn phí</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Giảm giá</span>
                    <span className="font-bold">0₫</span>
                  </div>
                  
                  <div className="pt-8 mt-4 border-t border-white/5 flex justify-between items-end">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-500">Tổng cộng</span>
                    <span className="text-4xl font-black text-accent">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  <button 
                    className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg transition-all hover:bg-accent/80 hover:scale-[1.02] active:scale-95 shadow-2xl uppercase tracking-widest"
                    onClick={handleCheckout}
                  >
                    Thanh toán <i className="fas fa-lock ml-2 text-sm"></i>
                  </button>
                  <button 
                    className="w-full bg-white/5 border border-white/10 text-gray-400 py-3 rounded-xl font-bold text-xs hover:text-accent hover:border-accent transition-all uppercase tracking-widest"
                    onClick={clearCart}
                  >
                    Xóa tất cả sản phẩm
                  </button>
                </div>
              </div>

              {/* Trust Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: 'fa-shield-alt', label: 'Bảo mật' },
                  { icon: 'fa-shipping-fast', label: 'Siêu tốc' },
                  { icon: 'fa-undo', label: 'Đổi trả' }
                ].map((item, i) => (
                  <div key={i} className="bg-primary-dark border border-white/5 p-4 rounded-2xl text-center space-y-2">
                    <i className={`fas ${item.icon} text-accent text-lg`}></i>
                    <p className="text-[8px] font-black uppercase text-gray-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GioHang;

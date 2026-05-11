import { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError(true);
    } else {
      setError(false);
      alert('Đăng ký thành công! Cảm ơn bạn đã đăng ký nhận ưu đãi từ Sporty.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-primary-dark border-t border-white/5">
      {/* 1. Newsletter Section (Red Bar) */}
      <div className="bg-accent py-12 px-4 relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-10 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700 pointer-events-none">
          <i className="fas fa-paper-plane text-[150px] text-white"></i>
        </div>
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <div className="text-center lg:text-left">
            <h4 className="text-white text-3xl font-black uppercase tracking-tighter italic mb-2">
              Đăng ký nhận <span className="text-primary-dark">ưu đãi 200k</span>
            </h4>
            <p className="text-white/80 font-medium text-sm">Cập nhật xu hướng bơi lội và mã giảm giá mới nhất mỗi tuần.</p>
          </div>
          
          <form onSubmit={handleRegister} className="w-full max-w-md">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                className={`flex-grow px-6 py-4 bg-white/10 text-white border-2 ${error ? 'border-primary-dark' : 'border-white/20'} rounded-xl outline-none placeholder:text-white/60 focus:border-white transition-all`}
                type="email"
                placeholder="Nhập email của bạn..."
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(false);
                }}
              />
              <button 
                type="submit"
                className="bg-white text-accent px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl whitespace-nowrap"
              >
                Đăng ký ngay
              </button>
            </div>
            {error && (
              <p className="text-primary-dark text-[10px] font-black uppercase mt-2 text-center sm:text-left tracking-widest">Email không hợp lệ!</p>
            )}
          </form>
        </div>
      </div>

      {/* 2. Main Links Section */}
      <div className="max-w-[1400px] mx-auto px-4 xl:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="text-4xl font-black text-white italic tracking-tighter group">
              SPO<span className="text-accent group-hover:text-white transition-colors">RTY</span>
            </Link>
            <p className="text-gray-500 leading-relaxed text-sm max-w-xs">
              Dẫn đầu thị trường trang thiết bị bơi lội tại Việt Nam. Cam kết chất lượng và hiệu suất vượt trội cho mọi vận động viên chuyên nghiệp.
            </p>
            <div className="flex gap-4">
              {['facebook-f', 'instagram', 'youtube', 'tiktok'].map(icon => (
                <a key={icon} href="#" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-500 hover:border-accent hover:text-accent transition-all">
                  <i className={`fab fa-${icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-8">Mua sắm</h4>
              <ul className="space-y-4">
                <li><Link to="/san-pham/do-boi" className="text-sm text-gray-500 hover:text-white transition-colors">Đồ bơi thi đấu</Link></li>
                <li><Link to="/san-pham/phu-kien" className="text-sm text-gray-500 hover:text-white transition-colors">Phụ kiện bơi</Link></li>
                <li><Link to="/san-pham/giam-gia" className="text-sm text-gray-500 hover:text-white transition-colors">Hàng giảm giá</Link></li>
                <li><Link to="/san-pham/all" className="text-sm text-gray-500 hover:text-white transition-colors">Tất cả sản phẩm</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-8">Thông tin</h4>
              <ul className="space-y-4">
                <li><Link to="/hoai-dap" className="text-sm text-gray-500 hover:text-white transition-colors">Hỏi đáp (FAQ)</Link></li>
                <li><Link to="/giao-tra" className="text-sm text-gray-500 hover:text-white transition-colors">Giao & Trả hàng</Link></li>
                <li><Link to="/chinh-sach" className="text-sm text-gray-500 hover:text-white transition-colors">Chính sách chung</Link></li>
                <li><Link to="/gioi-thieu" className="text-sm text-gray-500 hover:text-white transition-colors">Về Sporty</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-8">Hỗ trợ</h4>
              <ul className="space-y-4">
                <li>
                  <p className="text-[10px] font-black uppercase text-gray-600 mb-1">Hotline 24/7</p>
                  <a href="tel:0966086570" className="text-sm font-bold text-gray-300 hover:text-accent transition-colors">0966 086 570</a>
                </li>
                <li>
                  <p className="text-[10px] font-black uppercase text-gray-600 mb-1">Email</p>
                  <a href="mailto:support@sporty.com" className="text-sm font-bold text-gray-300 hover:text-accent transition-colors">support@sporty.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="border-t border-white/5 py-8">
        <div className="max-w-[1400px] mx-auto px-4 xl:px-20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">© 2024 Sporty. Thiết kế bởi Thang & Tru.</p>
          <div className="flex gap-6 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
            <i className="fab fa-cc-visa text-2xl"></i>
            <i className="fab fa-cc-mastercard text-2xl"></i>
            <i className="fab fa-cc-paypal text-2xl"></i>
            <i className="fab fa-cc-apple-pay text-2xl"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';

import SearchBar from './SearchBar';

const Header = () => {
  const location = useLocation();
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;
  const isProductActive = location.pathname.startsWith('/san-pham');

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary-dark shadow-lg">
      <nav className="max-w-[1600px] mx-auto px-4 xl:px-20 h-16 flex items-center justify-between">
        <Link 
          className="text-3xl font-black text-white no-underline tracking-tighter shrink-0 group flex items-center italic" 
          to="/"
        >
          <span className="group-hover:text-accent transition-all duration-300">SPO</span>
          <span className="text-accent group-hover:text-white transition-all duration-300">RTY</span>
          <span className="ml-1 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">.</span>
        </Link>
        
        <div className="flex-grow mx-8 xl:mx-16 max-w-md hidden xl:block">
          <SearchBar placeholder="Tìm kiếm trang thiết bị bơi..." />
        </div>
        
        {/* Mobile Toggle */}
        <button 
          className="xl:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-6 h-0.5 bg-current"></div>
        </button>

        {/* Navigation */}
        <div className={`${isMenuOpen ? 'flex' : 'hidden'} xl:flex flex-col xl:flex-row items-center absolute xl:static top-16 left-0 w-full xl:w-auto bg-primary-dark xl:bg-transparent border-t xl:border-none border-white/10 p-4 xl:p-0 transition-all`}>
          <ul className="flex flex-col xl:flex-row xl:gap-8 list-none p-0 m-0 w-full xl:w-auto text-center xl:text-left">
            <li className="nav-item">
              <Link 
                className={`block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider ${isActive('/') ? 'text-accent' : 'text-white hover:text-accent'}`} 
                to="/"
              >
                Trang chủ
              </Link>
            </li>
            
            {/* Products Dropdown */}
            <li className="nav-item relative group xl:-mr-4">
              <button 
                className={`w-full xl:w-auto block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider flex items-center justify-center gap-1 ${isProductActive ? 'text-accent' : 'text-white hover:text-accent'}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                Sản phẩm
                <svg className={`w-3 h-3 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <ul className={`${isDropdownOpen ? 'block' : 'hidden'} xl:group-hover:block xl:absolute xl:top-full xl:left-0 bg-white text-black py-3 xl:rounded xl:shadow-2xl min-w-[200px] list-none m-0 mt-2 xl:mt-4 xl:animate-fadeIn`}>
                <li>
                  <Link className="block px-6 py-2 text-[13px] no-underline text-black hover:bg-gray-100 font-medium transition-colors" to="/san-pham/do-boi">
                    Đồ bơi
                  </Link>
                </li>
                <li>
                  <Link className="block px-6 py-2 text-[13px] no-underline text-black hover:bg-gray-100 font-medium transition-colors" to="/san-pham/phu-kien">
                    Phụ kiện bơi
                  </Link>
                </li>
                <li>
                  <Link className="block px-6 py-2 text-[13px] no-underline text-black hover:bg-gray-100 font-medium transition-colors" to="/san-pham/giam-gia">
                    Hàng giảm giá
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link 
                className={`block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider ${isActive('/gioi-thieu') ? 'text-accent' : 'text-white hover:text-accent'}`} 
                to="/gioi-thieu"
              >
                Giới thiệu
              </Link>
            </li>
            
            <li className="nav-item">
              <Link 
                className={`block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider ${isActive('/lien-he') ? 'text-accent' : 'text-white hover:text-accent'}`} 
                to="/lien-he"
              >
                Liên hệ
              </Link>
            </li>

            <li className="nav-item">
              <Link 
                className={`block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider flex items-center justify-center gap-2 relative ${isActive('/gio-hang') ? 'text-accent' : 'text-white hover:text-accent'}`} 
                to="/gio-hang"
              >
                <i className="fas fa-shopping-cart text-[11px]"></i> Giỏ hàng
                {cartCount > 0 && (
                  <span className="xl:absolute -top-3 -right-4 bg-accent text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

            <li className="nav-item">
              <Link 
                className={`block py-2 xl:py-0 text-[13px] font-bold no-underline transition-colors uppercase tracking-wider flex items-center justify-center gap-2 ${isActive('/dang-ky') ? 'text-accent' : 'text-white hover:text-accent'}`} 
                to="/dang-ky"
              >
                <i className="fas fa-user text-[11px]"></i> Đăng ký / Đăng nhập
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;

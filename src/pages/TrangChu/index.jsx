import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import SearchBar from '../../components/common/SearchBar';

const TrangChu = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden bg-primary-dark min-h-screen text-white font-light">
      {/* 1. HERO SECTION - Immersive & Dynamic */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        {/* Video or Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/swimmer1.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center scale-105 animate-slowZoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary-dark/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 xl:px-20 relative z-10">
          <div className="max-w-3xl animate-fadeInLeft">
            <div className="inline-block px-4 py-1 bg-accent/20 border border-accent/40 text-accent text-xs font-black tracking-[0.3em] uppercase rounded-full mb-6">
              New Season 2024
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter uppercase italic">
              PHÁ VỠ <br/> <span className="text-accent italic">GIỚI HẠN</span>
            </h1>
            <p className="mb-10 text-xl md:text-2xl text-gray-300 font-light max-w-xl leading-relaxed">
              Trang bị chuyên nghiệp giúp bạn chinh phục mọi đường đua xanh. Công nghệ nén cơ và kháng nước đỉnh cao.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/san-pham/all"
                className="bg-accent text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl"
              >
                Mua sắm ngay
              </Link>
              <Link 
                to="/san-pham/giam-gia"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-primary-dark transition-all"
              >
                Ưu đãi đặc biệt
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-[10px] font-bold uppercase tracking-widest">Cuộn để khám phá</span>
          <div className="w-px h-12 bg-white"></div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION - Premium Hover Cards */}
      <section className="py-24 bg-primary-dark relative">
        <div className="container mx-auto px-4 xl:px-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">DANH MỤC <span className="text-accent">NỔI BẬT</span></h2>
              <p className="text-gray-500 font-medium">Lựa chọn trang thiết bị phù hợp nhất cho phong cách bơi của bạn</p>
            </div>
            <Link to="/san-pham/all" className="text-accent font-black uppercase tracking-widest text-sm hover:underline flex items-center gap-2">
              Xem tất cả <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Category 1 */}
            <Link to="/san-pham/do-boi" className="group relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl">
              <img src="/img/swimmer2.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Đồ bơi" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <h3 className="text-3xl font-black uppercase mb-2">Đồ bơi thi đấu</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  Công nghệ vải nén cơ học giúp giảm mệt mỏi và tối ưu hóa tốc độ.
                </p>
                <span className="inline-block w-12 h-1 bg-accent group-hover:w-full transition-all duration-500"></span>
              </div>
            </Link>

            {/* Category 2 */}
            <Link to="/san-pham/phu-kien" className="group relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl">
              <img src="/img/swimmer3.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Phụ kiện" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <h3 className="text-3xl font-black uppercase mb-2">Phụ kiện bơi</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  Kính bơi, mũ bơi và trang thiết bị tập luyện cao cấp nhất.
                </p>
                <span className="inline-block w-12 h-1 bg-accent group-hover:w-full transition-all duration-500"></span>
              </div>
            </Link>

            {/* Category 3 - Promo */}
            <div className="bg-accent rounded-[40px] p-12 flex flex-col justify-center items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                <i className="fas fa-tags text-[150px]"></i>
              </div>
              <h3 className="text-5xl font-black uppercase italic mb-6 leading-none tracking-tighter">ƯU ĐÃI <br/> KHỦNG</h3>
              <p className="text-white/80 font-bold uppercase tracking-widest text-sm mb-10">Lên đến 50% cho tất cả phụ kiện</p>
              <Link 
                to="/san-pham/giam-gia"
                className="bg-primary-dark text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
              >
                Săn ngay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEARCH & CTA SECTION - Integrated & Professional */}
      <section className="py-24 bg-primary-darker relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <img src="/img/water.png" className="w-full h-full object-cover" alt="" />
        </div>
        
        <div className="container mx-auto px-4 xl:px-20 relative z-10">
          <div className="bg-primary/30 border border-white/5 backdrop-blur-xl p-12 md:p-20 rounded-[50px] shadow-2xl">
            <div className="max-w-3xl mx-auto text-center space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">BẠN ĐANG TÌM KIẾM <span className="text-accent">GÌ?</span></h2>
                <p className="text-gray-400 font-medium">Khám phá hơn 500+ sản phẩm bơi lội chuyên nghiệp tại Sporty</p>
              </div>
              
              <div className="max-w-xl mx-auto">
                <SearchBar 
                  placeholder="Gõ tên kính bơi, đồ bơi nam, đồ bơi nữ..." 
                  className="scale-110 md:scale-125"
                />
              </div>

              <div className="pt-10 flex flex-wrap justify-center gap-10 opacity-60">
                <div className="flex items-center gap-2"><i className="fas fa-shipping-fast text-accent"></i> <span className="text-xs font-bold uppercase">Giao hàng 24h</span></div>
                <div className="flex items-center gap-2"><i className="fas fa-undo text-accent"></i> <span className="text-xs font-bold uppercase">Đổi trả 7 ngày</span></div>
                <div className="flex items-center gap-2"><i className="fas fa-headset text-accent"></i> <span className="text-xs font-bold uppercase">Hỗ trợ 24/7</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default TrangChu;

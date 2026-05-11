const GiaoTra = () => {
  return (
    <div className="bg-primary-dark min-h-screen pt-24 pb-32 text-white font-light">
      <div className="max-w-5xl mx-auto px-4 mt-10">
        
        {/* Header Section */}
        <div className="text-center mb-24 animate-fadeIn">
          <div className="inline-block px-4 py-1 bg-accent/20 border border-accent/40 text-accent text-xs font-black tracking-[0.3em] uppercase rounded-full mb-6">
            Hỗ trợ khách hàng
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter italic">GIAO HÀNG <span className="text-accent italic">& TRẢ HÀNG</span></h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-medium">Quy trình chuyên nghiệp, minh bạch, đảm bảo quyền lợi tuyệt đối cho khách hàng của Sporty.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Shipping Section */}
          <div className="space-y-12 animate-fadeInLeft">
            <div className="bg-primary/30 border border-white/5 p-10 rounded-[40px] backdrop-blur-md relative overflow-hidden group">
              <div className="absolute right-0 top-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <i className="fas fa-shipping-fast text-[100px]"></i>
              </div>
              <h2 className="text-3xl font-black mb-8 text-accent uppercase tracking-tighter">CHÍNH SÁCH GIAO HÀNG</h2>
              <div className="space-y-8 text-gray-400 leading-relaxed">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0">
                    <i className="fas fa-bolt text-accent"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Giao hàng hỏa tốc (2H)</h4>
                    <p className="text-sm">Áp dụng cho khu vực nội thành TP.HCM và Hà Nội đối với các đơn hàng đặt trước 16:00.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0">
                    <i className="fas fa-box text-accent"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Giao hàng tiêu chuẩn</h4>
                    <p className="text-sm">Thời gian từ 2-4 ngày làm việc tùy khu vực. Miễn phí vận chuyển cho đơn hàng trên 500.000₫.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0">
                    <i className="fas fa-shield-alt text-accent"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Đóng gói chuẩn vận động viên</h4>
                    <p className="text-sm">Mọi sản phẩm đều được bọc túi chống sốc và đặt trong hộp cứng cao cấp để tránh hư hỏng form dáng.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/5 italic text-sm text-gray-500">
              * Lưu ý: Thời gian giao hàng không tính Chủ nhật và các ngày lễ Tết theo quy định.
            </div>
          </div>

          {/* Returns Section */}
          <div className="space-y-12 animate-fadeInRight">
            <div className="bg-primary/30 border border-white/5 p-10 rounded-[40px] backdrop-blur-md relative overflow-hidden group">
              <div className="absolute right-0 top-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <i className="fas fa-undo-alt text-[100px]"></i>
              </div>
              <h2 className="text-3xl font-black mb-8 text-accent uppercase tracking-tighter">CHÍNH SÁCH ĐỔI TRẢ</h2>
              <div className="space-y-8 text-gray-400 leading-relaxed">
                <div className="space-y-4">
                  <h4 className="text-white font-bold flex items-center gap-3">
                    <span className="w-6 h-6 bg-accent text-white flex items-center justify-center rounded-full text-[10px]">1</span>
                    Thời gian đổi trả
                  </h4>
                  <p className="text-sm ml-9">Khách hàng có quyền đổi trả sản phẩm trong vòng **07 ngày** kể từ ngày nhận hàng thành công.</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-bold flex items-center gap-3">
                    <span className="w-6 h-6 bg-accent text-white flex items-center justify-center rounded-full text-[10px]">2</span>
                    Điều kiện đổi trả
                  </h4>
                  <ul className="text-sm ml-9 space-y-2 list-disc list-outside">
                    <li>Sản phẩm còn nguyên tem mác, chưa qua sử dụng hoặc giặt là.</li>
                    <li>Sản phẩm bị lỗi do nhà sản xuất (đường may, khóa kéo, chất liệu).</li>
                    <li>Giao sai mẫu mã, màu sắc hoặc kích thước so với đơn đặt hàng.</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-bold flex items-center gap-3">
                    <span className="w-6 h-6 bg-accent text-white flex items-center justify-center rounded-full text-[10px]">3</span>
                    Quy trình thực hiện
                  </h4>
                  <p className="text-sm ml-9">Vui lòng liên hệ Hotline **0966 086 570** hoặc gửi yêu cầu qua email để được hướng dẫn gửi hàng về trung tâm bảo hành.</p>
                </div>
              </div>
            </div>

            {/* Refund Badge */}
            <div className="bg-accent p-10 rounded-[40px] shadow-2xl flex items-center gap-8 group">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <i className="fas fa-hand-holding-usd text-3xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-black uppercase mb-2">Hoàn tiền 100%</h4>
                <p className="text-white/80 text-sm">Chúng tôi cam kết hoàn tiền vào tài khoản của bạn trong vòng 3-5 ngày sau khi nhận hàng hoàn trả.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Support CTA */}
        <div className="mt-32 text-center bg-white/5 py-16 rounded-[50px] border border-white/5">
          <h3 className="text-2xl font-black uppercase mb-4">Bạn cần hỗ trợ thêm?</h3>
          <p className="text-gray-500 mb-8">Đội ngũ CSKH của Sporty luôn sẵn sàng giải đáp mọi thắc mắc của bạn.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:0966086570" className="bg-accent text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl">
              Gọi ngay: 0966 086 570
            </a>
            <a href="mailto:support@sporty.com" className="bg-white/10 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-white hover:text-primary-dark transition-all">
              Gửi Email hỗ trợ
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GiaoTra;

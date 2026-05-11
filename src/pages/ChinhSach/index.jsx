const ChinhSach = () => {
  return (
    <div className="bg-primary-dark min-h-screen pt-24 pb-20 text-white font-light">
      <div className="max-w-5xl mx-auto px-4 mt-10">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase tracking-tighter italic">CHÍNH SÁCH <span className="text-accent italic">SPORTY</span></h1>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
          <p className="mt-6 text-gray-400 font-medium">Cam kết bảo vệ quyền lợi và trải nghiệm mua sắm tuyệt vời nhất cho khách hàng</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Quick Nav Cards */}
          {[
            { icon: "fa-shield-alt", title: "Bảo mật", desc: "Dữ liệu của bạn luôn được mã hóa 100%" },
            { icon: "fa-shipping-fast", title: "Vận chuyển", desc: "Giao hàng nhanh trong vòng 24-48 giờ" },
            { icon: "fa-undo", title: "Đổi trả", desc: "Hỗ trợ đổi trả linh hoạt trong 7 ngày" }
          ].map((item, i) => (
            <div key={i} className="bg-primary border border-white/5 p-8 rounded-3xl text-center group hover:border-accent transition-all duration-300 shadow-xl">
              <i className={`fas ${item.icon} text-4xl text-accent mb-6 group-hover:scale-110 transition-transform`}></i>
              <h4 className="text-lg font-black uppercase mb-2 tracking-wider">{item.title}</h4>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-16">
          {/* Section 1 */}
          <section className="bg-primary/30 p-10 rounded-[40px] border border-white/5 backdrop-blur-sm">
            <h5 className="text-2xl font-black mb-8 text-accent uppercase flex items-center gap-4 tracking-tighter">
              <span className="w-8 h-8 bg-accent text-white flex items-center justify-center rounded-lg text-xs italic">01</span>
              Chính sách Chăm sóc khách hàng
            </h5>
            <div className="text-gray-400 leading-relaxed space-y-6 text-base">
              <p>
                Tại <span className="text-white font-bold">Sporty</span>, khách hàng là trọng tâm của mọi hoạt động. Chúng tôi xây dựng đội ngũ hỗ trợ chuyên nghiệp, sẵn sàng giải đáp mọi thắc mắc về kỹ thuật bơi lội cũng như lựa chọn trang thiết bị phù hợp nhất với trình độ của bạn.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-medium">
                <li className="flex items-center gap-3"><i className="fas fa-check-circle text-accent text-xs"></i> Hỗ trợ trực tuyến 24/7</li>
                <li className="flex items-center gap-3"><i className="fas fa-check-circle text-accent text-xs"></i> Tư vấn size chuẩn vận động viên</li>
                <li className="flex items-center gap-3"><i className="fas fa-check-circle text-accent text-xs"></i> Hotline phản hồi nhanh: 1900 6789</li>
                <li className="flex items-center gap-3"><i className="fas fa-check-circle text-accent text-xs"></i> Email: support@sporty.com</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-primary/30 p-10 rounded-[40px] border border-white/5 backdrop-blur-sm">
            <h5 className="text-2xl font-black mb-8 text-accent uppercase flex items-center gap-4 tracking-tighter">
              <span className="w-8 h-8 bg-accent text-white flex items-center justify-center rounded-lg text-xs italic">02</span>
              Quyền riêng tư & Bảo mật
            </h5>
            <div className="text-gray-400 leading-relaxed space-y-6 text-base">
              <p>
                Chúng tôi tôn trọng sự riêng tư của bạn. Mọi thông tin cá nhân thu thập được đều chỉ nhằm mục đích nâng cao chất lượng dịch vụ và cá nhân hóa trải nghiệm mua sắm.
              </p>
              <p className="bg-white/5 p-6 rounded-2xl italic text-sm border-l-4 border-accent">
                "Sporty cam kết không chia sẻ dữ liệu khách hàng cho bên thứ ba vì mục đích thương mại mà không có sự đồng ý của bạn."
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-primary/30 p-10 rounded-[40px] border border-white/5 backdrop-blur-sm">
            <h5 className="text-2xl font-black mb-8 text-accent uppercase flex items-center gap-4 tracking-tighter">
              <span className="w-8 h-8 bg-accent text-white flex items-center justify-center rounded-lg text-xs italic">03</span>
              Phương thức thanh toán & Giao dịch
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Thanh toán khi nhận hàng (COD)", icon: "fa-money-bill-wave" },
                { name: "Chuyển khoản Ngân hàng", icon: "fa-university" },
                { name: "Ví điện tử MoMo / VNPAY", icon: "fa-wallet" }
              ].map((method, i) => (
                <div key={i} className="flex flex-col items-center p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                  <i className={`fas ${method.icon} text-2xl text-accent mb-4`}></i>
                  <p className="text-xs font-bold text-center uppercase tracking-wider">{method.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-accent p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <i className="fas fa-handshake text-[200px]"></i>
            </div>
            <h5 className="text-2xl font-black mb-6 text-white uppercase tracking-tighter">Hợp tác bán lẻ & Phân phối</h5>
            <p className="text-white/80 leading-relaxed mb-8 max-w-2xl">
              Bạn đang sở hữu CLB bơi lội hoặc cửa hàng thể thao? Sporty luôn chào đón các đối tác kinh doanh với chính sách chiết khấu hấp dẫn và hỗ trợ Marketing toàn diện.
            </p>
            <button className="bg-white text-accent px-8 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all active:scale-95 shadow-xl">
              Liên hệ hợp tác ngay
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ChinhSach;

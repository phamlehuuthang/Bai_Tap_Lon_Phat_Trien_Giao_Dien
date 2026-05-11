import { Link } from 'react-router-dom';

const GioiThieu = () => {
  return (
    <div className="bg-primary-dark min-h-screen pt-16 text-white overflow-hidden">
      {/* Hero Section - Brand Identity */}
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/img/swimmerIntroduction.png" alt="Sporty Hero" className="w-full h-full object-cover opacity-40 scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-transparent to-primary-dark"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl animate-fadeInUp">
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic">
            SPORTY <span className="text-accent italic">SPIRIT</span>
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-80 tracking-widest uppercase">
            Nâng tầm trải nghiệm bơi lội chuyên nghiệp
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 py-20">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8 animate-fadeInLeft">
            <div className="inline-block px-4 py-1 bg-accent/20 border border-accent text-accent text-xs font-black tracking-widest uppercase rounded-full">
              Câu chuyện của chúng tôi
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
              TỪ ĐAM MÊ ĐẾN <br/> <span className="text-accent">BIỂU TƯỢNG</span> THỂ THAO
            </h2>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed font-light">
              <p>
                Được thành lập từ năm 2015 bởi những vận động viên bơi lội chuyên nghiệp, <span className="text-white font-bold">Sporty</span> không chỉ là một cửa hàng trang thiết bị. Chúng tôi là người bạn đồng hành, là nguồn cảm hứng cho mọi tín đồ yêu thích làn nước xanh.
              </p>
              <p>
                Với sứ mệnh mang đến những công nghệ tiên tiến nhất từ các thương hiệu hàng đầu thế giới, Sporty cam kết hỗ trợ bạn phá vỡ mọi giới hạn bản thân, đạt được những kỷ lục mới trong sự nghiệp thi đấu cũng như rèn luyện sức khỏe.
              </p>
            </div>
          </div>
          <div className="relative group animate-fadeInRight">
            <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl group-hover:bg-accent/30 transition-all duration-500"></div>
            <img 
              src="/img/swimmer1.png" 
              alt="Sporty Story" 
              className="relative rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover h-[500px]" 
            />
          </div>
        </div>

        {/* Core Values Section - Professional replacement for Dev section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">GIÁ TRỊ <span className="text-accent">CỐT LÕI</span></h2>
            <p className="text-gray-500 font-medium">Triết lý vận hành giúp Sporty vươn xa</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: "fa-gem", 
                title: "Chất lượng vượt trội", 
                desc: "Mọi sản phẩm tại Sporty đều trải qua quy trình kiểm định nghiêm ngặt từ các vận động viên chuyên nghiệp." 
              },
              { 
                icon: "fa-rocket", 
                title: "Đổi mới không ngừng", 
                desc: "Chúng tôi luôn cập nhật những công nghệ vật liệu mới nhất như sợi Carbon và vải kháng nước siêu nhẹ." 
              },
              { 
                icon: "fa-heart", 
                title: "Tận tâm phục vụ", 
                desc: "Hệ thống tư vấn viên hiểu rõ về bơi lội sẽ giúp bạn chọn được thiết bị tối ưu nhất cho từng phong cách bơi." 
              }
            ].map((value, i) => (
              <div key={i} className="bg-primary-dark border border-white/5 p-10 rounded-[40px] hover:border-accent transition-all duration-300 group">
                <i className={`fas ${value.icon} text-4xl text-accent mb-8 group-hover:scale-110 transition-transform`}></i>
                <h4 className="text-xl font-black mb-4 uppercase tracking-wider">{value.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm font-medium">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32 border-y border-white/5 py-16">
          {[
            { label: "Năm hoạt động", value: "08+" },
            { label: "Sản phẩm cao cấp", value: "500+" },
            { label: "Khách hàng tin dùng", value: "10K+" },
            { label: "Cửa hàng toàn quốc", value: "15+" }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-5xl font-black text-accent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Commitment Banner */}
        <div className="bg-accent rounded-[50px] p-12 md:p-20 relative overflow-hidden text-center md:text-left">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <i className="fas fa-medal text-[300px]"></i>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-none">
              CHÚNG TÔI KHÔNG CHỈ BÁN ĐỒ BƠI, <br/> CHÚNG TÔI BÁN <span className="text-primary-dark">SỰ TỰ TIN</span>
            </h2>
            <p className="text-white/80 text-lg mb-8 font-medium italic">
              "Sporty cam kết đồng hành cùng bạn trên mọi đường đua xanh."
            </p>
            <Link to="/san-pham/all" className="inline-block bg-white text-accent px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95 shadow-2xl">
              Khám phá ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GioiThieu;

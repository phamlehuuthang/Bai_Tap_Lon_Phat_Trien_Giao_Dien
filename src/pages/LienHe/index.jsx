import { useState } from 'react';

const LienHe = () => {
  const [formData, setFormData] = useState({
    ho: '',
    ten: '',
    email: '',
    note: ''
  });

  const contactInfo = {
    phone: "0966086570",
    email: "phamlehuuthang2005@gmail.com",
    address: "Số 12 Nguyễn Văn Bảo, Phường 1, Quận Gò Vấp, TP. Hồ Chí Minh"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.ho || !formData.ten || !formData.email || !formData.note) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }
    
    // Construct mailto link
    const subject = encodeURIComponent(`Liên hệ từ khách hàng: ${formData.ho} ${formData.ten}`);
    const body = encodeURIComponent(`Họ tên: ${formData.ho} ${formData.ten}\nEmail phản hồi: ${formData.email}\n\nNội dung:\n${formData.note}`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    
    alert("Hệ thống sẽ mở ứng dụng Mail của bạn để gửi tin nhắn!");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-primary-dark min-h-screen pt-16 text-white overflow-hidden">
      {/* Header Section */}
      <div className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="/img/glassesContact.png" alt="Contact Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-transparent to-primary-dark"></div>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-4 uppercase tracking-tighter italic">LIÊN <span className="text-accent italic">HỆ</span></h1>
          <p className="text-gray-400 font-medium uppercase tracking-[0.3em]">Kết nối với đội ngũ Sporty</p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info Side */}
          <div className="space-y-12 animate-fadeInLeft">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">CHÚNG TÔI LUÔN <br/><span className="text-accent">LẮNG NGHE</span> BẠN</h2>
              <p className="text-gray-400 text-lg font-light leading-relaxed">
                Bạn có thắc mắc về sản phẩm, đơn hàng hay muốn hợp tác? Đừng ngần ngại để lại lời nhắn, chúng tôi sẽ phản hồi trong vòng 2 giờ làm việc.
              </p>
            </div>

            <div className="space-y-8">
              {/* Phone */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-accent transition-all duration-300">
                  <i className="fas fa-phone-alt text-accent group-hover:text-white transition-colors"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Điện thoại</p>
                  <a href={`tel:${contactInfo.phone}`} className="text-2xl font-black hover:text-accent transition-colors">{contactInfo.phone}</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-accent transition-all duration-300">
                  <i className="fas fa-envelope text-accent group-hover:text-white transition-colors"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Email hỗ trợ</p>
                  <a href={`mailto:${contactInfo.email}`} className="text-xl font-black hover:text-accent transition-colors break-all">{contactInfo.email}</a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-accent transition-all duration-300">
                  <i className="fas fa-map-marker-alt text-accent group-hover:text-white transition-colors"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Địa chỉ văn phòng</p>
                  <p className="text-lg font-bold leading-tight">{contactInfo.address}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-white/5 flex gap-6">
              {['facebook-f', 'instagram', 'youtube', 'tiktok'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-accent hover:text-accent transition-all">
                  <i className={`fab fa-${icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="bg-primary/30 p-8 md:p-12 rounded-[40px] border border-white/5 backdrop-blur-md shadow-2xl animate-fadeInRight">
            <h3 className="text-2xl font-black mb-8 uppercase tracking-widest text-center">Gửi tin nhắn</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Họ</label>
                  <input 
                    type="text" 
                    name="ho" 
                    placeholder="VD: Phạm" 
                    className="w-full bg-primary-dark border-2 border-white/5 text-white px-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium"
                    value={formData.ho}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Tên</label>
                  <input 
                    type="text" 
                    name="ten" 
                    placeholder="VD: Thắng" 
                    className="w-full bg-primary-dark border-2 border-white/5 text-white px-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium"
                    value={formData.ten}
                    onChange={handleChange}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Email của bạn</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="name@example.com" 
                  className="w-full bg-primary-dark border-2 border-white/5 text-white px-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Nội dung thắc mắc</label>
                <textarea 
                  name="note" 
                  rows="4" 
                  placeholder="Gõ tin nhắn của bạn ở đây..." 
                  className="w-full bg-primary-dark border-2 border-white/5 text-white px-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium resize-none"
                  value={formData.note}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg transition-all hover:bg-accent/80 hover:scale-[1.02] active:scale-95 shadow-xl uppercase tracking-widest"
              >
                Gửi yêu cầu <i className="fas fa-paper-plane ml-2 text-sm"></i>
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Real Live Google Map */}
      <div className="max-w-[1200px] mx-auto px-4 pb-24 -mt-8 animate-fadeInUp">
        <div className="bg-primary/20 rounded-[40px] border border-white/5 p-4 backdrop-blur-md shadow-2xl overflow-hidden group hover:border-accent/30 transition-all duration-500">
          <div className="h-[500px] rounded-[50px] overflow-hidden relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.9556165509747!2d106.67784017589886!3d10.81852505848386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317528e1f24decbf%3A0xdbfbcf5e7f3!2zMTIgTmd1eeG7hW4gVsSDbiBC4bqjbywgUGjGsOG7nW5nIDQsIEfDsiBW4bqlcCwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaWV0bmFt!5e0!3m2!1sen!2s!4v1716300000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Văn phòng Sporty"
              className="w-full h-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LienHe;

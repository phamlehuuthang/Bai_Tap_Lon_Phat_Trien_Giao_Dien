import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const DangKy = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    ten: '',
    pass: '',
    repass: '',
    email: '',
    sdt: '',
    address: '',
    agree: false
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    if (isLogin) {
      const newErrors = {};
      if (formData.ten !== "Admin User" || formData.pass !== "admin123") {
        newErrors.login = "Tên đăng nhập hoặc mật khẩu không đúng!";
      }
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    }

    const newErrors = {};
    
    const tenRegex = /^[A-Z][a-z]*( [A-Z][a-z]*)+$/;
    if (!tenRegex.test(formData.ten)) {
      newErrors.ten = "Tên cần ít nhất 2 chữ, viết hoa chữ cái đầu.";
    }

    const passRegex = /^(?=.*[a-zA-Z])(?=.*[0-9]).{6,}$/;
    if (!passRegex.test(formData.pass)) {
      newErrors.pass = "Mật khẩu tối thiểu 6 ký tự, gồm chữ và số.";
    }

    if (formData.repass !== formData.pass) {
      newErrors.repass = "Mật khẩu xác nhận không khớp.";
    }

    const emailRegex = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Email không đúng định dạng.";
    }

    const sdtRegex = /^0[0-9]{3}(-[0-9]{3}){2}$/;
    if (!sdtRegex.test(formData.sdt)) {
      newErrors.sdt = "Định dạng SĐT: 0xxx-xxx-xxx";
    }

    if (formData.address.trim().length === 0) {
      newErrors.address = "Địa chỉ không được để trống.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      if (formData.ten === "Admin User" && formData.pass === "admin123") {
        alert("Đăng nhập thành công!");
        navigate('/');
      } else {
        alert("Tên đăng nhập hoặc mật khẩu không đúng! \n Gợi ý: Admin User / admin123");
      }
      return;
    }

    if (!validate()) {
      alert("Vui lòng kiểm tra lại thông tin đăng ký.");
      return;
    }
    if (!formData.agree) {
      alert("Vui lòng đồng ý với chính sách của Sporty.");
      return;
    }
    
    alert("Tạo tài khoản thành công! Chào mừng bạn gia nhập Sporty.");
    setIsLogin(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrors({});
  };

  return (
    <div className="bg-primary-dark min-h-screen pt-24 pb-24 text-white relative overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <img src="/img/water.png" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-2xl mx-auto px-4 relative z-10 animate-fadeInUp">
        <div className="bg-primary/30 border border-white/5 p-12 md:p-20 rounded-[60px] backdrop-blur-xl shadow-2xl">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic mb-6">
              {isLogin ? (
                <>ĐĂNG <span className="text-accent italic">NHẬP</span></>
              ) : (
                <>ĐĂNG <span className="text-accent italic">KÝ</span></>
              )}
            </h2>
            <p className="text-gray-500 font-medium uppercase tracking-[0.3em] text-[11px] leading-relaxed">
              {isLogin ? 'Chào mừng bạn quay trở lại đường đua' : 'Gia nhập đội ngũ vận động viên chuyên nghiệp'}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              {/* Tên đăng nhập */}
              <div className={`space-y-2 ${isLogin ? 'md:col-span-2' : ''}`}>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Tên đăng nhập</label>
                <div className="relative group">
                  <i className="fas fa-user absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                  <input 
                    type="text" 
                    name="ten" 
                    className={`w-full bg-primary-dark border-2 ${errors.ten ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                    placeholder="VD: Nguyen Van A"
                    value={formData.ten}
                    onChange={handleChange}
                  />
                </div>
                {errors.ten && <p className="text-[10px] text-accent font-bold mt-1 ml-1 uppercase italic">{errors.ten}</p>}
              </div>

              {/* Mật khẩu */}
              <div className={`space-y-2 ${isLogin ? 'md:col-span-2' : ''}`}>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Mật khẩu</label>
                <div className="relative group">
                  <i className="fas fa-lock absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                  <input 
                    type="password" 
                    name="pass" 
                    className={`w-full bg-primary-dark border-2 ${errors.pass ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                    placeholder="••••••••"
                    value={formData.pass}
                    onChange={handleChange}
                  />
                </div>
                {errors.pass && <p className="text-[10px] text-accent font-bold mt-1 ml-1 uppercase italic">{errors.pass}</p>}
              </div>

              {!isLogin && (
                <>
                  {/* Nhập lại Mật khẩu */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Xác nhận mật khẩu</label>
                    <div className="relative group">
                      <i className="fas fa-check-double absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                      <input 
                        type="password" 
                        name="repass" 
                        className={`w-full bg-primary-dark border-2 ${errors.repass ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                        placeholder="••••••••"
                        value={formData.repass}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Email</label>
                    <div className="relative group">
                      <i className="fas fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                      <input 
                        type="email" 
                        name="email" 
                        className={`w-full bg-primary-dark border-2 ${errors.email ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* SĐT */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Số điện thoại</label>
                    <div className="relative group">
                      <i className="fas fa-phone-alt absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                      <input 
                        type="tel" 
                        name="sdt" 
                        className={`w-full bg-primary-dark border-2 ${errors.sdt ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                        placeholder="0xxx-xxx-xxx"
                        value={formData.sdt}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Địa chỉ */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Địa chỉ</label>
                    <div className="relative group">
                      <i className="fas fa-map-marker-alt absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-accent transition-colors"></i>
                      <input 
                        type="text" 
                        name="address" 
                        className={`w-full bg-primary-dark border-2 ${errors.address ? 'border-accent' : 'border-white/5'} text-white pl-12 pr-5 py-4 rounded-2xl outline-none focus:border-accent transition-all font-medium`}
                        placeholder="Gò Vấp, TP.HCM"
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Agree Checkbox */}
                  <div className="md:col-span-2 flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <input 
                      type="checkbox" 
                      id="agree" 
                      name="agree" 
                      className="w-5 h-5 accent-accent cursor-pointer"
                      checked={formData.agree}
                      onChange={handleChange}
                    />
                    <label htmlFor="agree" className="text-xs cursor-pointer select-none font-medium text-gray-400">
                      Tôi đồng ý với <Link to="/chinh-sach" className="text-accent font-black hover:underline">Điều khoản & Chính sách</Link> của Sporty.
                    </label>
                  </div>
                </>
              )}
            </div>

            <div className="pt-6">
              <button 
                type="submit"
                className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg transition-all hover:bg-accent/80 hover:scale-[1.02] active:scale-95 shadow-2xl uppercase tracking-widest"
              >
                {isLogin ? 'Đăng nhập ngay' : 'Tạo tài khoản ngay'}
              </button>
            </div>
          </form>

          {/* Toggle Button */}
          <div className="mt-12 text-center pt-8 border-t border-white/5">
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6">
              {isLogin ? 'Bạn là vận động viên mới?' : 'Đã có tài khoản thành viên?'}
            </p>
            <button 
              onClick={() => {setIsLogin(!isLogin); setErrors({});}}
              className="text-white font-black uppercase tracking-widest text-xs hover:text-accent transition-colors border-2 border-white/10 px-10 py-3 rounded-xl hover:border-accent"
            >
              {isLogin ? 'Đăng ký tham gia' : 'Đăng nhập tại đây'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DangKy;

import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { fetchProductById, fetchProductsByCategory } from '../../api/productsApi';
import ProductCard from '../../components/product/ProductCard';

const SanPhamChiTiet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('info');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProductDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const foundProduct = await fetchProductById(id);
        setProduct(foundProduct);

        if (foundProduct) {
          // Load related products from the same category source
          const categoryProducts = await fetchProductsByCategory(foundProduct.categorySource);
          const related = categoryProducts
            .filter(p => p.type === foundProduct.type && p.id !== foundProduct.id)
            .slice(0, 4);
          setRelatedProducts(related);
        } else {
          setError('Sản phẩm không tồn tại');
        }
      } catch (err) {
        console.error('Error fetching product detail:', err);
        setError('Không thể tải chi tiết sản phẩm. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };
    loadProductDetail();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="bg-primary-dark min-h-screen pt-32 text-center text-white flex flex-col items-center justify-center animate-pulse">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-xl text-gray-400 font-light italic">Đang tải chi tiết sản phẩm...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-primary-dark min-h-screen pt-32 text-center text-white">
        <p className="text-2xl font-black mb-4 uppercase">{error || 'Sản phẩm không tồn tại'}</p>
        <Link to="/san-pham/all" className="text-accent hover:underline uppercase tracking-widest font-black">Khám phá sản phẩm khác</Link>
      </div>
    );
  }

  const imagePath = product.image.replace('../../imgs/', '/imgs/');
  const formattedPrice = new Intl.NumberFormat('vi-VN').format(product.price) + '₫';
  const formattedOriginalPrice = product.originalPrice ? new Intl.NumberFormat('vi-VN').format(product.originalPrice) + '₫' : null;

  return (
    <div className="bg-primary-dark min-h-screen pt-16 pb-32 text-white">
      <div className="max-w-[1400px] mx-auto px-4 xl:px-20 py-12">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-12">
          <Link to="/" className="hover:text-accent">Trang chủ</Link>
          <i className="fas fa-chevron-right text-[8px]"></i>
          <Link to="/san-pham/all" className="hover:text-accent">Sản phẩm</Link>
          <i className="fas fa-chevron-right text-[8px]"></i>
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          
          {/* Left Side: Image Presentation */}
          <div className="lg:col-span-7 space-y-8 animate-fadeInLeft">
            <div className="bg-white/5 rounded-[50px] p-12 aspect-square flex items-center justify-center relative group overflow-hidden border border-white/5">
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img 
                src={imagePath} 
                alt={product.name} 
                className="max-h-[600px] w-full object-contain transition-transform duration-700 group-hover:scale-105" 
              />
              {product.discount && (
                <div className="absolute top-10 left-10 bg-accent text-white px-6 py-2 rounded-full font-black uppercase tracking-widest shadow-2xl">
                  Giảm giá
                </div>
              )}
            </div>

            {/* Technical Tabs - Desktop View */}
            <div className="hidden lg:block bg-primary/30 border border-white/5 rounded-[40px] p-10 backdrop-blur-md">
              <div className="flex gap-8 border-b border-white/5 mb-8">
                {['info', 'description', 'policy'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-accent' : 'text-gray-500 hover:text-white'}`}
                  >
                    {tab === 'info' ? 'Kỹ thuật' : tab === 'description' ? 'Chi tiết' : 'Bảo hành'}
                    {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-full"></div>}
                  </button>
                ))}
              </div>

              <div className="animate-fadeIn">
                {activeTab === 'info' && (
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <p className="text-gray-500 text-[10px] font-black uppercase">Vật liệu</p>
                      <p className="text-sm font-bold text-gray-300">{product.info.material}</p>
                    </div>
                    <div className="space-y-4">
                      <p className="text-gray-500 text-[10px] font-black uppercase">Tính năng</p>
                      <p className="text-sm font-bold text-gray-300">{product.info.features}</p>
                    </div>
                    <div className="space-y-4 col-span-2">
                      <p className="text-gray-500 text-[10px] font-black uppercase">Công dụng</p>
                      <p className="text-sm font-bold text-gray-300">{product.info.usage}</p>
                    </div>
                  </div>
                )}
                {activeTab === 'description' && (
                  <p className="text-gray-400 leading-relaxed text-sm italic font-light">
                    {product.description}
                  </p>
                )}
                {activeTab === 'policy' && (
                  <div className="space-y-4 text-sm text-gray-400">
                    <p className="flex items-center gap-3"><i className="fas fa-shield-alt text-accent"></i> Bảo hành chính hãng 12 tháng.</p>
                    <p className="flex items-center gap-3"><i className="fas fa-undo text-accent"></i> Đổi trả trong 7 ngày nếu không vừa size.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Product Actions */}
          <div className="lg:col-span-5 sticky top-24 space-y-10 animate-fadeInRight">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-accent/20 border border-accent/40 text-accent text-[10px] font-black tracking-widest uppercase rounded-lg">
                Sản phẩm cao cấp
              </div>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none italic">{product.name}</h1>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-black text-accent">{formattedPrice}</span>
              {product.discount && formattedOriginalPrice && (
                <span className="text-xl text-gray-600 line-through font-bold">{formattedOriginalPrice}</span>
              )}
            </div>

            <p className="text-gray-400 text-sm leading-relaxed lg:hidden italic">
              {product.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <span className="text-xs font-black uppercase tracking-widest text-gray-500">Số lượng:</span>
                <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl p-1">
                  <button 
                    className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <i className="fas fa-minus text-xs"></i>
                  </button>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 bg-transparent text-center font-black text-lg outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button 
                    className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <i className="fas fa-plus text-xs"></i>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                <button 
                  className="sm:col-span-4 bg-accent text-white py-5 rounded-2xl font-black text-lg transition-all hover:bg-accent/80 hover:scale-[1.02] active:scale-95 shadow-2xl uppercase tracking-widest"
                  onClick={() => {
                    addToCart(product, quantity);
                    alert('Sản phẩm đã được thêm vào giỏ hàng!');
                  }}
                >
                  Thêm vào giỏ hàng
                </button>
                <button className="hidden sm:flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                  <i className="far fa-heart text-xl"></i>
                </button>
              </div>

              <button 
                className="w-full bg-white text-primary-dark py-5 rounded-2xl font-black text-lg transition-all hover:bg-gray-100 hover:scale-[1.02] active:scale-95 shadow-2xl uppercase tracking-widest"
                onClick={() => {
                  addToCart(product, quantity);
                  navigate('/gio-hang');
                }}
              >
                Mua ngay
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-white/5">
              {[
                { icon: 'fa-shipping-fast', label: 'Giao nhanh' },
                { icon: 'fa-box-open', label: 'Mở hộp xem' },
                { icon: 'fa-shield-check', label: 'Chính hãng' }
              ].map((item, i) => (
                <div key={i} className="text-center space-y-2">
                  <i className={`fas ${item.icon} text-accent text-xl`}></i>
                  <p className="text-[10px] font-black uppercase text-gray-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">SẢN PHẨM <span className="text-accent">LIÊN QUAN</span></h2>
                <p className="text-gray-500 font-medium">Có thể bạn cũng sẽ thích những trang bị này</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SanPhamChiTiet;

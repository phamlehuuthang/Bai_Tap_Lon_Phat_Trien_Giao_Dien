import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../../components/product/ProductCard';
import { fetchProductsByCategory } from '../../api/productsApi';

const SanPham = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [priceRange, setPriceRange] = useState(1000000);
  const [tempPrice, setTempPrice] = useState('1.000.000');
  const [activeCategory, setActiveCategory] = useState('tatca');
  const [sortOption, setSortOption] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState({ category: true, price: true });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProductsByCategory(category);
        setProducts(data);
        setFilteredProducts(data);
        setActiveCategory('tatca');
        setCurrentPage(1);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Không thể tải danh sách sản phẩm. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
    window.scrollTo(0, 0);
  }, [category]);

  useEffect(() => {
    let result = products;

    // Filter by search query
    const params = new URLSearchParams(window.location.search);
    const search = params.get('search');
    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    // Filter by category
    if (activeCategory !== 'tatca') {
      result = result.filter(p => p.type === activeCategory);
    }

    // Filter by price
    result = result.filter(p => p.price <= priceRange);

    // Handle 'Mới nhất' as a Filter instead of just Sort (as per user request)
    if (sortOption === 'newest') {
      result = result.filter(p => p.new === true);
    }

    // Apply Sorting
    const sortedResult = [...result];
    if (sortOption === 'price-asc') {
      sortedResult.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      sortedResult.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'best-selling') {
      sortedResult.sort((a, b) => (b.discount ? 1 : 0) - (a.discount ? 1 : 0));
    }

    setFilteredProducts(sortedResult);
    setCurrentPage(1);
  }, [activeCategory, priceRange, products, sortOption, window.location.search]);

  const typeMap = {
    'tatca': 'Tất cả sản phẩm',
    'doboinam': 'Đồ bơi nam',
    'doiboinu': 'Đồ bơi nữ',
    'kinhboi': 'Kính bơi chuyên nghiệp',
    'muboi': 'Mũ bơi cao cấp',
    'binhnuoc': 'Bình nước thể thao',
    'tuithethao': 'Túi đựng đồ bơi'
  };

  const categories = ['tatca', ...new Set(products.map(p => p.type))];

  const formatPrice = (price) => new Intl.NumberFormat('vi-VN').format(price) + ' ₫';

  const categoryInfo = {
    'do-boi': { title: 'Đồ bơi thi đấu', desc: 'Công nghệ vượt trội giúp bạn phá vỡ mọi kỷ lục.', bg: '/img/swimmer1.png' },
    'phu-kien': { title: 'Phụ kiện cao cấp', desc: 'Trang thiết bị đạt chuẩn vận động viên quốc tế.', bg: '/img/swimmer3.png' },
    'giam-gia': { title: 'Ưu đãi đặc biệt', desc: 'Sở hữu trang bị chuyên nghiệp với giá hấp dẫn.', bg: '/img/water.png' },
    'default': { title: 'Tất cả sản phẩm', desc: 'Khám phá trọn bộ sưu tập Sporty.', bg: '/img/swimmer1.png' }
  };

  const info = categoryInfo[category] || categoryInfo['default'];

  const ITEMS_PER_PAGE = 8;
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const displayedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="bg-primary-dark min-h-screen pt-16">
      {/* Category Hero */}
      <div className="relative h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={info.bg} alt={info.title} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-transparent to-primary-dark"></div>
        </div>
        <div className="container mx-auto px-4 xl:px-20 relative z-10">
          <div className="max-w-2xl animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter italic">{info.title}</h1>
            <p className="text-xl text-gray-400 font-light">{info.desc}</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 xl:px-20 py-12">
        <div className="flex flex-col xl:flex-row gap-12">

          {/* Sidebar Filters */}
          <aside className="w-full xl:w-[300px] shrink-0">
            <div className="sticky top-24 space-y-8 animate-fadeInLeft">
              {/* Category Filter */}
              <div className="bg-primary/30 border border-white/5 p-8 rounded-[30px] backdrop-blur-md">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-8">Danh mục</h3>
                <div className="space-y-4">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      className={`w-full text-left py-2 px-4 rounded-xl text-sm font-bold transition-all flex justify-between items-center group ${activeCategory === cat ? 'bg-accent text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {typeMap[cat] || cat}
                      <i className={`fas fa-chevron-right text-[10px] transition-transform ${activeCategory === cat ? 'translate-x-1' : 'opacity-0 group-hover:opacity-100'}`}></i>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="bg-primary/30 border border-white/5 p-8 rounded-[30px] backdrop-blur-md">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-8">Khoảng giá</h3>
                <div className="space-y-6">
                  <div className="bg-primary-dark border border-white/5 p-4 rounded-2xl text-center relative group">
                    <div className="flex items-center justify-center gap-1 ml-4">
                      <input
                        type="text"
                        className="bg-transparent text-center text-lg font-black text-white outline-none border-none w-auto min-w-[50px] max-w-[150px]"
                        value={tempPrice}
                        onChange={(e) => {
                          // Allow typing only numbers
                          const rawValue = e.target.value.replace(/\D/g, '');
                          if (rawValue === '') {
                            setTempPrice('');
                            setPriceRange(0);
                            return;
                          }
                          const numericValue = parseInt(rawValue);
                          // Limit to 10 million for sanity
                          if (numericValue > 10000000) return;

                          setPriceRange(numericValue);
                          setTempPrice(new Intl.NumberFormat('vi-VN').format(numericValue));
                        }}
                        onBlur={() => {
                          if (tempPrice === '' || priceRange < 200000) {
                            setPriceRange(200000);
                            setTempPrice('200.000');
                          }
                        }}
                      />
                      <span className="text-lg font-black text-white">₫</span>
                    </div>
                    <p className="text-[10px] uppercase font-bold text-gray-500 mt-1">Giá tối đa</p>
                  </div>
                  <input
                    type="range"
                    min="200000"
                    max="1000000"
                    step="10000"
                    value={priceRange}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setPriceRange(val);
                      setTempPrice(new Intl.NumberFormat('vi-VN').format(val));
                    }}
                    className="w-full accent-accent h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-500">
                    <span>200k ₫</span>
                    <span>1tr ₫</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 bg-primary/20 p-6 rounded-3xl border border-white/5">
              <p className="text-sm font-medium text-gray-400">
                Hiển thị <span className="text-white font-bold">{filteredProducts.length}</span> sản phẩm phù hợp
              </p>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black uppercase tracking-widest text-gray-500">Sắp xếp:</span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-primary-dark border border-white/10 text-white px-4 py-2 rounded-xl text-xs font-bold outline-none focus:border-accent"
                >
                  <option value="all">Tất cả</option>
                  <option value="newest">Mới nhất</option>
                  <option value="price-asc">Giá: Thấp đến Cao</option>
                  <option value="price-desc">Giá: Cao đến Thấp</option>
                  <option value="best-selling">Bán chạy nhất</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-32 bg-primary/20 rounded-[50px] border border-white/5 flex flex-col items-center justify-center animate-pulse">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-xl text-gray-400 font-light italic">Đang tải sản phẩm...</p>
              </div>
            ) : error ? (
              <div className="text-center py-32 bg-primary/20 rounded-[50px] border border-dashed border-red-500/20">
                <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-6 animate-bounce"></i>
                <p className="text-xl text-gray-400 font-light italic mb-6">{error}</p>
                <button
                  onClick={() => {
                    const reload = async () => {
                      setLoading(true);
                      setError(null);
                      try {
                        const data = await fetchProductsByCategory(category);
                        setProducts(data);
                        setFilteredProducts(data);
                        setActiveCategory('tatca');
                      } catch (err) {
                        setError('Không thể tải danh sách sản phẩm. Vui lòng thử lại sau.');
                      } finally {
                        setLoading(false);
                      }
                    };
                    reload();
                  }}
                  className="bg-accent text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-accent/80 transition-colors"
                >
                  Thử lại
                </button>
              </div>
            ) : (
              <>
                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fadeInUp">
                  {displayedProducts.map(product => (
                    <ProductCard key={`${product.type}-${product.id}`} product={product} />
                  ))}
                </div>

                {/* Premium Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-3 mt-16 animate-fadeInUp">
                    {/* Previous Button */}
                    <button
                      onClick={() => {
                        if (currentPage > 1) {
                          setCurrentPage(currentPage - 1);
                          window.scrollTo({ top: 400, behavior: 'smooth' });
                        }
                      }}
                      disabled={currentPage === 1}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 ${currentPage === 1 ? 'border-white/5 text-gray-600 cursor-not-allowed bg-white/2' : 'border-white/10 text-white bg-primary/30 hover:border-accent hover:text-accent shadow-lg hover:scale-105 active:scale-95 backdrop-blur-md'}`}
                    >
                      <i className="fas fa-chevron-left text-sm"></i>
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-2 bg-primary/30 border border-white/5 px-3 py-1.5 rounded-3xl backdrop-blur-md">
                      {Array.from({ length: totalPages }).map((_, index) => {
                        const pageNum = index + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => {
                              setCurrentPage(pageNum);
                              window.scrollTo({ top: 400, behavior: 'smooth' });
                            }}
                            className={`w-10 h-10 rounded-xl font-black text-sm transition-all duration-300 ${currentPage === pageNum ? 'bg-accent text-white shadow-[0_0_20px_rgba(231,76,60,0.5)] scale-110' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => {
                        if (currentPage < totalPages) {
                          setCurrentPage(currentPage + 1);
                          window.scrollTo({ top: 400, behavior: 'smooth' });
                        }
                      }}
                      disabled={currentPage === totalPages}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 ${currentPage === totalPages ? 'border-white/5 text-gray-600 cursor-not-allowed bg-white/2' : 'border-white/10 text-white bg-primary/30 hover:border-accent hover:text-accent shadow-lg hover:scale-105 active:scale-95 backdrop-blur-md'}`}
                    >
                      <i className="fas fa-chevron-right text-sm"></i>
                    </button>
                  </div>
                )}

                {filteredProducts.length === 0 && (
                  <div className="text-center py-32 bg-primary/20 rounded-[50px] border border-dashed border-white/10">
                    <i className="fas fa-search text-4xl text-gray-700 mb-6"></i>
                    <p className="text-xl text-gray-500 font-light italic">Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</p>
                    <button
                      onClick={() => { setActiveCategory('tatca'); setPriceRange(1000000); }}
                      className="mt-8 text-accent font-black uppercase tracking-widest text-sm hover:underline"
                    >
                      Xóa tất cả bộ lọc
                    </button>
                  </div>
                )}
              </>
            )}
          </main>

        </div>
      </div>
    </div>
  );
};

export default SanPham;

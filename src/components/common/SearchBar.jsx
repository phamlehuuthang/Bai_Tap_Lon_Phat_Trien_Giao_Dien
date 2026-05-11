import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import dataDoboi from '../../data/data_Doboi.json';
import dataPhukien from '../../data/data_PhuKien.json';
import dataGiamgia from '../../data/data_GiamGia.json';

const SearchBar = ({ placeholder = "Tìm kiếm sản phẩm...", className = "" }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    // Combine all products
    const combined = [
      ...dataDoboi.products,
      ...dataPhukien.products,
      ...dataGiamgia.products
    ];
    // Remove duplicates by ID (if any)
    const unique = Array.from(new Map(combined.map(p => [p.name + p.id, p])).values());
    setAllProducts(unique);

    // Handle click outside to close results
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Show top 5 results
      setResults(filtered);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  }, [query, allProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/san-pham/all?search=${encodeURIComponent(query)}`);
      setShowResults(false);
    }
  };

  const handleResultClick = (product) => {
    navigate(`/san-pham/chi-tiet/${product.id}`);
    setShowResults(false);
    setQuery('');
  };

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <form onSubmit={handleSearch} className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length > 0 && setShowResults(true)}
          placeholder={placeholder}
          className="w-full bg-white/10 border-2 border-white/20 text-white px-5 py-2.5 pr-12 rounded-full outline-none focus:border-accent focus:bg-white/20 transition-all text-sm font-medium placeholder:text-white/40"
        />
        <button 
          type="submit"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-accent transition-colors"
        >
          <i className="fas fa-search"></i>
        </button>
      </form>

      {/* Results Dropdown (Google Style) */}
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden z-[100] border border-gray-100 animate-fadeInUp">
          <div className="py-2">
            {results.map((product) => (
              <div 
                key={`${product.name}-${product.id}`}
                onClick={() => handleResultClick(product)}
                className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-none"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                  <img 
                    src={product.image.replace('../../', '/')} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{product.name}</h4>
                  <p className="text-xs text-accent font-black">
                    {product.price.toLocaleString('vi-VN')}đ
                  </p>
                </div>
              </div>
            ))}
            <button 
              onClick={handleSearch}
              className="w-full py-3 bg-gray-50 text-[11px] font-black text-gray-400 uppercase tracking-widest hover:text-accent transition-colors"
            >
              Xem tất cả kết quả cho "{query}"
            </button>
          </div>
        </div>
      )}

      {showResults && results.length === 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl p-4 z-[100] border border-gray-100 text-center">
          <p className="text-gray-400 text-xs italic">Không tìm thấy sản phẩm phù hợp</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;

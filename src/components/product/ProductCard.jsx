import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const labelTag = product.new ? (
    <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-black px-3 py-1 rounded-full z-10 uppercase tracking-widest shadow-lg">Mới</div>
  ) : product.discount ? (
    <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-black px-3 py-1 rounded-full z-10 uppercase tracking-widest shadow-lg">Giảm giá</div>
  ) : null;

  const formattedPrice = new Intl.NumberFormat('vi-VN').format(product.price) + '₫';
  const formattedOriginalPrice = product.originalPrice ? new Intl.NumberFormat('vi-VN').format(product.originalPrice) + '₫' : null;

  const imagePath = product.image.replace('../../imgs/', '/imgs/');

  return (
    <div className="group relative bg-primary-dark border border-white/5 rounded-3xl overflow-hidden transition-all duration-500 hover:border-accent/50 hover:shadow-[0_20px_50px_rgba(231,76,60,0.1)]">
      <Link to={`/san-pham/chi-tiet/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-white/5 p-4">
          <img 
            src={imagePath} 
            alt={product.name} 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110" 
          />
          {labelTag}
          
          {/* Action Buttons Overlay */}
          <div className="absolute inset-0 bg-primary-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <div className="bg-white text-primary-dark w-10 h-10 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
              <i className="fas fa-eye text-sm"></i>
            </div>
          </div>
        </div>

        {/* Info Container */}
        <div className="p-6">
          <h3 className="text-sm font-bold text-gray-300 mb-3 line-clamp-2 min-h-[40px] group-hover:text-white transition-colors uppercase tracking-tight">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between gap-2 mt-auto">
            <div className="flex flex-col">
              {product.discount && formattedOriginalPrice && (
                <span className="text-[10px] text-gray-500 line-through mb-1">{formattedOriginalPrice}</span>
              )}
              <span className="text-base font-black text-accent">{formattedPrice}</span>
            </div>
            
            <button className="bg-white/5 hover:bg-accent text-white w-10 h-10 rounded-xl flex items-center justify-center transition-all">
              <i className="fas fa-shopping-cart text-xs"></i>
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

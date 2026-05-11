import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import TrangChu from './pages/TrangChu';
import SanPham from './pages/SanPham';
import SanPhamChiTiet from './pages/SanPham/Detail';
import GioHang from './pages/GioHang';
import DangKy from './pages/DangKy';
import LienHe from './pages/LienHe';
import GioiThieu from './pages/GioiThieu';
import HoiDap from './pages/HoiDap';
import GiaoTra from './pages/GiaoTra';
import ChinhSach from './pages/ChinhSach';

import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<TrangChu />} />
          <Route path="san-pham/:category" element={<SanPham />} />
          <Route path="san-pham/chi-tiet/:id" element={<SanPhamChiTiet />} />
          <Route path="gio-hang" element={<GioHang />} />
          <Route path="dang-ky" element={<DangKy />} />
          <Route path="lien-he" element={<LienHe />} />
          <Route path="gioi-thieu" element={<GioiThieu />} />
          <Route path="hoai-dap" element={<HoiDap />} />
          <Route path="giao-tra" element={<GiaoTra />} />
          <Route path="chinh-sach" element={<ChinhSach />} />
        </Route>
      </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;

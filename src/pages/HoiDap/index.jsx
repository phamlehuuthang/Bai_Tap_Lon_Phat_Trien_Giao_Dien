import { useState } from 'react';

const HoiDap = () => {
  const [activeTab, setActiveTab] = useState('summary');
  const [openAccordion, setOpenAccordion] = useState({
    summary: 'P1Q1',
    frequent: 'P2Q1'
  });

  const toggleAccordion = (tab, id) => {
    setOpenAccordion(prev => ({
      ...prev,
      [tab]: prev[tab] === id ? null : id
    }));
  };

  const tabs = [
    { id: 'summary', label: 'Tổng quan' },
    { id: 'frequent', label: 'Thiết lập câu hỏi thường gặp' }
  ];

  const content = {
    summary: [
      { id: 'P1Q1', q: 'Phần Câu hỏi thường gặp là gì?', a: 'Phần Câu hỏi thường gặp có thể dùng để trả lời nhanh các câu hỏi phổ biến về doanh nghiệp của bạn như "Bạn giao hàng đến đâu?", "Bạn mở cửa vào lúc nào?" hoặc "Làm cách nào để đặt dịch vụ?".' },
      { id: 'P1Q2', q: 'Tại sao các câu hỏi thường gặp lại quan trọng?', a: 'Câu hỏi thường gặp là một cách tuyệt vời để giúp khách truy cập trang web nhanh chóng tìm thấy câu trả lời cho các câu hỏi phổ biến về doanh nghiệp của bạn và tạo ra trải nghiệm điều hướng tốt hơn.' },
      { id: 'P1Q3', q: 'Tôi có thể thêm các Câu hỏi thường gặp ở đâu?', a: 'Bạn có thể thêm các Câu hỏi thường gặp vào bất kỳ trang nào trên trang web hoặc vào ứng dụng di động Wix, để các thành viên đều có thể đọc được nhanh chóng, tiện lợi.' }
    ],
    frequent: [
      { id: 'P2Q1', q: 'Làm cách nào để thêm câu hỏi và câu trả lời mới?', a: 'Để thêm câu hỏi thường gặp mới, hãy làm theo các bước sau: \n 1. Quản lý Câu hỏi thường gặp từ trang tổng quan trang web hoặc trong Trình chỉnh sửa \n 2. Thêm câu hỏi và câu trả lời mới \n 3. Phân chia câu hỏi thường gặp vào danh mục \n 4. Lưu và xuất bản. \n\n Bạn luôn có thể quay lại và chỉnh sửa Câu hỏi thường gặp của mình.' },
      { id: 'P2Q2', q: 'Tôi có thể chèn hình ảnh, video hoặc ảnh GIF vào câu hỏi thường gặp không?', a: 'Được. Để thêm nội dung đa phương tiện, hãy làm theo các bước sau: \n 1. Quản lý Câu hỏi thường gặp từ trang tổng quan trang web hoặc trong Trình chỉnh sửa \n 2. Tạo câu hỏi thường gặp mới hoặc chỉnh sửa câu hỏi hiện có \n 3. Từ hộp văn bản trả lời, nhấp vào biểu tượng video, hình ảnh hoặc ảnh GIF \n 4. Thêm nội dung đa phương tiện từ thư viện và lưu.' },
      { id: 'P2Q3', q: 'Tôi có thể thay đổi tiêu đề Câu hỏi thường gặp không?', a: 'Bạn có thể chỉnh sửa tiêu đề từ thẻ "Thiết lập" câu hỏi thường gặp trong Trình chỉnh sửa. Để xóa tiêu đề khỏi ứng dụng di động của bạn, hãy đến thẻ "Trang web và Ứng dụng" trong ứng dụng Owner và tùy chỉnh.' }
    ]
  };

  return (
    <div className="bg-primary min-h-screen pt-24 pb-20 text-white">
      <div className="max-w-4xl mx-auto px-4 mt-10">
        <h1 className="text-4xl font-black mb-10 text-center uppercase">HỎI ĐÁP</h1>
        <h3 className="text-2xl font-bold mb-8 text-center text-gray-300">Câu hỏi thường gặp</h3>

        <div className="flex border-b border-white/20 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`px-6 py-3 font-bold transition-all border-b-2 ${activeTab === tab.id ? 'border-accent text-accent' : 'border-transparent text-gray-400 hover:text-white'}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {content[activeTab].map(item => (
            <div key={item.id} className="border border-white/10 rounded-lg overflow-hidden bg-primary-dark">
              <button
                className="w-full flex justify-between items-center p-5 text-left font-bold hover:bg-white/5 transition-colors"
                onClick={() => toggleAccordion(activeTab, item.id)}
              >
                <span>{item.q}</span>
                <span className="text-accent text-xl">{openAccordion[activeTab] === item.id ? '-' : '+'}</span>
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openAccordion[activeTab] === item.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-5 pt-0 text-gray-400 leading-relaxed whitespace-pre-line border-t border-white/5">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HoiDap;

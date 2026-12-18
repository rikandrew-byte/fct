"use client";

const testimonials = [
  {
    name: "Hoàng Nguyễn",
    role: "CTO Ngân hàng số",
    content:
      "Chúng tôi đã tin dùng DexGuard từ Guardsquare do FCT cung cấp để bảo vệ ứng dụng Mobile Banking. Giải pháp này ngăn chặn các nỗ lực dịch ngược và tấn công giả mạo bằng cách mã hóa mã nguồn và phát hiện Overlay trong thời gian thực, bảo vệ hàng triệu giao dịch mỗi ngày.",
  },
  {
    name: "Trần Anh",
    role: "Trưởng phòng R&D Phần mềm",
    content:
      "Từ khi triển khai quản lý license bằng khóa cứng Sentinel của Thales, vấn đề bản quyền không còn là nỗi lo. Hệ thống linh hoạt và bảo mật cực cao đã giúp chúng tôi an tâm mở rộng thị trường ra quốc tế.",
  },
  {
    name: "Lê Minh",
    role: "Giám đốc Vận hành Sản xuất",
    content:
      "Hệ thống Canary Historian đã giải quyết triệt để bài toán thu thập dữ liệu khổng lồ từ nhà máy. Khả năng nén dữ liệu mạnh mẽ và truy xuất thời gian thực giúp chúng tôi kiểm soát chất lượng chính xác đến từng mili giây.",
  },
  {
    name: "Đặng Tuấn",
    role: "Tech Lead tại Fintech Startup",
    content:
      "Việc tích hợp iXGuard cho ứng dụng iOS đã giúp chúng tôi vượt qua các đợt kiểm duyệt bảo mật khắt khe từ đối tác quốc tế. Giải pháp của Guardsquare thực sự là tấm khiên vững chắc cho mã nguồn của chúng tôi.",
  },
  {
    name: "Phạm Thành",
    role: "Trưởng phòng CNTT (Khối Nhà nước)",
    content:
      "Chúng tôi đánh giá cao dòng sản phẩm Token PKI của Longmai do FCT phân phối. Sự ổn định và khả năng tương thích với hệ thống chữ ký số hiện tại đã giúp quy trình hành chính công được bảo vệ bằng tiêu chuẩn FIPS 140-2 Level 3.",
  },
  {
    name: "Nguyễn Hương",
    role: "Giám đốc Công ty Phần mềm",
    content:
      "Hơn 5 năm hợp tác, FCT Vinh Thinh không chỉ là nhà cung cấp mà còn là đối tác tin cậy. Đội ngũ kỹ thuật luôn có mặt kịp thời để xử lý các vấn đề phát sinh trong việc quản lý license phức tạp.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Đánh giá từ Khách hàng Doanh nghiệp
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ghi nhận thực tế từ các đội ngũ kỹ thuật, R&amp;D và vận hành đang sử dụng giải pháp do FCT Vĩnh Thịnh triển khai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testi, idx) => (
            <figure
              key={idx}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-slate-700 text-sm leading-relaxed">
                &ldquo;{testi.content}&rdquo;
              </blockquote>

              <figcaption className="pt-4 border-t border-slate-100">
                <div className="font-semibold text-slate-900 text-sm">{testi.name}</div>
                <div className="text-xs text-cyan-700 font-medium mt-0.5">{testi.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

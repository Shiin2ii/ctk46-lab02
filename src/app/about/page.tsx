export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Giới thiệu</h1>
      <div className="space-y-4 text-gray-700">
        <p>
          Xin chào! Tôi là <strong>Ngô Hồ Tấn Toàn</strong>, sinh viên năm 4
          ngành Công nghệ Thông tin tại Đại học Đà Lạt.
        </p>
        <p>
          Tôi có niềm đam mê với phát triển web, đặc biệt là các công nghệ
          frontend hiện đại như React và Next.JS. Tôi luôn cố gắng học hỏi
          và cập nhật những xu hướng công nghệ mới nhất.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Kỹ năng</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>JavaScript / TypeScript</li>
          <li>React &amp; Next.JS</li>
          <li>Tailwind CSS</li>
          <li>Git &amp; GitHub</li>
          <li>SQL &amp; PostgreSQL</li>
          <li>Node.js &amp; Express</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Học vấn</h2>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="font-medium">Đại học Đà Lạt</p>
          <p className="text-gray-500">
            Cử nhân Công nghệ Thông tin (2021 — 2025)
          </p>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Kinh nghiệm</h2>
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="font-medium">Thực tập sinh Frontend</p>
            <p className="text-gray-500 text-sm">Công ty ABC — 06/2024 đến 09/2024</p>
            <p className="text-gray-600 mt-2">
              Tham gia phát triển giao diện người dùng cho ứng dụng quản lý nội bộ
              sử dụng React và Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

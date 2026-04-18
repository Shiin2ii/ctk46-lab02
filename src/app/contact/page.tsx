export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Liên hệ</h1>
      <p className="text-gray-600 mb-8">
        Bạn có thể liên hệ với tôi qua các kênh sau. Tôi sẽ phản hồi sớm nhất
        có thể!
      </p>
      <div className="space-y-4 text-gray-700">
        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-blue-600 text-xl">📧</span>
            <div>
              <p className="font-medium text-sm text-gray-500">Email</p>
              <a
                href="mailto:2212473@dlu.edu.vn"
                className="text-blue-600 hover:underline"
              >
                2212473@dlu.edu.vn
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-blue-600 text-xl">🐙</span>
            <div>
              <p className="font-medium text-sm text-gray-500">GitHub</p>
              <a
                href="https://github.com/shiin2ii"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                github.com/shiin2ii
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-blue-600 text-xl">📍</span>
            <div>
              <p className="font-medium text-sm text-gray-500">Địa chỉ</p>
              <p>Đại học Đà Lạt, 01 Phù Đổng Thiên Vương, Đà Lạt</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-blue-600 text-xl">💼</span>
            <div>
              <p className="font-medium text-sm text-gray-500">LinkedIn</p>
              <a
                href="https://linkedin.com/in/ngohotantoan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                linkedin.com/in/ngohotantoan
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

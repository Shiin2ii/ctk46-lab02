export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Nội dung chính */}
        <div className="flex-1 min-w-0">{children}</div>

        {/* Sidebar */}
        <aside className="w-full md:w-64 md:shrink-0">
          <div className="bg-gray-50 rounded-lg p-4 sticky top-4">
            <h3 className="font-semibold mb-3 text-gray-700">📂 Danh mục</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Công nghệ", "Học tập", "Dự án cá nhân", "Cuộc sống"].map(
                (cat) => (
                  <li
                    key={cat}
                    className="hover:text-blue-600 cursor-pointer flex items-center gap-2 py-1 border-b border-gray-100 last:border-0"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    {cat}
                  </li>
                )
              )}
            </ul>

            <h3 className="font-semibold mt-6 mb-3 text-gray-700">🏷️ Tags</h3>
            <div className="flex flex-wrap gap-2">
              {["Next.JS", "React", "CSS", "Git", "API"].map((tag) => (
                <span
                  key={tag}
                  className="bg-white border text-xs px-2 py-1 rounded-full hover:bg-blue-50 hover:border-blue-200 cursor-pointer transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

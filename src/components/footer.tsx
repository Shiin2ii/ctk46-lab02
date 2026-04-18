import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 — Ngô Hồ Tấn Toàn | CTK46 — Các công nghệ mới trong PTPM
          </p>
          <div className="flex gap-4 text-sm">
            <a
              href="https://github.com/shiin2ii"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:tantoan@sv.dlu.edu.vn"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Email
            </a>
            <Link
              href="/about"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Giới thiệu
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

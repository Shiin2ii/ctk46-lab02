"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-red-200 mb-4">Lỗi</h1>
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        Đã xảy ra lỗi không mong muốn!
      </h2>
      <p className="text-gray-600 mb-8">
        {error.message || "Vui lòng thử lại hoặc quay về trang chủ."}
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => reset()}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}

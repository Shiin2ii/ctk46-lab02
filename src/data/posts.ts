export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
}

export const posts: Post[] = [
  {
    slug: "gioi-thieu-nextjs",
    title: "Giới thiệu Next.JS — Framework React phổ biến nhất",
    excerpt:
      "Tìm hiểu tại sao Next.JS là lựa chọn hàng đầu cho phát triển web hiện đại.",
    content: `Next.JS là một React framework mạnh mẽ được phát triển bởi Vercel.
Nó cung cấp nhiều tính năng quan trọng như Server-Side Rendering (SSR),
Static Site Generation (SSG), và App Router.

Một số ưu điểm nổi bật của Next.JS:
- Routing tự động dựa trên cấu trúc thư mục
- Hỗ trợ Server Components và Client Components
- Tối ưu hóa hình ảnh, font, và scripts tự động
- API Routes tích hợp sẵn
- Hỗ trợ TypeScript ngay từ đầu

Kể từ phiên bản 13, Next.JS giới thiệu App Router — một hệ thống routing
mới dựa trên React Server Components, giúp ứng dụng tải nhanh hơn và
dễ tổ chức code hơn so với Pages Router trước đây.`,
    date: "2025-01-15",
    category: "Công nghệ",
    author: "Ngô Hồ Tấn Toàn",
  },
  {
    slug: "hoc-tailwind-css",
    title: "Tailwind CSS — Cách tiếp cận mới cho CSS",
    excerpt:
      "Khám phá phương pháp utility-first CSS và tại sao nó thay đổi cách viết CSS.",
    content: `Tailwind CSS là một utility-first CSS framework, nghĩa là thay vì viết
CSS tùy chỉnh, bạn sử dụng các class tiện ích có sẵn để xây dựng giao diện.

Ví dụ, thay vì viết:
  .card { padding: 16px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }

Bạn viết trực tiếp trong JSX/HTML:
  <div className="p-4 rounded-lg shadow-md">...</div>

Ưu điểm của Tailwind CSS:
- Không cần đặt tên class, tránh xung đột CSS
- Không cần chuyển qua lại giữa file HTML và CSS
- File CSS cuối cùng rất nhỏ (chỉ chứa class đã dùng)
- Responsive design dễ dàng với các prefix: sm:, md:, lg:
- Hỗ trợ dark mode với prefix dark:

Tailwind có thể kết hợp tốt với React và Next.JS, đặc biệt khi dùng
thư viện component như shadcn/ui để tăng tốc độ phát triển UI.`,
    date: "2025-01-20",
    category: "Công nghệ",
    author: "Ngô Hồ Tấn Toàn",
  },
  {
    slug: "kinh-nghiem-hoc-lap-trinh",
    title: "Chia sẻ kinh nghiệm tự học lập trình hiệu quả",
    excerpt:
      "Những bài học rút ra sau 3 năm tự học lập trình ở đại học.",
    content: `Sau 3 năm học tập và thực hành lập trình, tôi rút ra một số kinh
nghiệm quan trọng muốn chia sẻ:

1. Thực hành nhiều hơn đọc lý thuyết
Lập trình là kỹ năng thực hành. Đọc sách và xem video chỉ chiếm 30%,
70% còn lại là viết code. Hãy code mỗi ngày, dù chỉ 30 phút.

2. Xây dựng dự án thực tế
Không gì tốt hơn việc xây dựng một sản phẩm thực tế để học.
Hãy bắt đầu từ những dự án nhỏ và tăng dần độ phức tạp.

3. Tham gia cộng đồng
Tham gia các cộng đồng lập trình Việt Nam trên Facebook, Discord để
học hỏi và chia sẻ kinh nghiệm. Đặt câu hỏi khi bị kẹt, đừng ngại!

4. Đọc code của người khác
Đọc source code trên GitHub là cách học rất hiệu quả. Bạn sẽ học được
nhiều pattern và best practice mà sách không dạy.

5. Kiên nhẫn và nhất quán
Lập trình không phải học một sớm một chiều. Hãy kiên trì và học mỗi ngày.`,
    date: "2025-02-01",
    category: "Học tập",
    author: "Ngô Hồ Tấn Toàn",
  },
  {
    slug: "git-co-ban-cho-sinh-vien",
    title: "Git cơ bản — Công cụ không thể thiếu của lập trình viên",
    excerpt:
      "Hướng dẫn sử dụng Git từ cơ bản đến nâng cao dành cho sinh viên CNTT.",
    content: `Git là hệ thống quản lý phiên bản phân tán (Distributed Version Control System)
được sử dụng rộng rãi nhất thế giới. Hầu hết các công ty phần mềm đều yêu cầu
biết Git khi tuyển dụng.

Các lệnh Git cơ bản cần nhớ:

Khởi tạo và cấu hình:
  git init              — Khởi tạo repo mới
  git clone <url>       — Clone repo từ remote
  git config --global user.name "Tên"
  git config --global user.email "email"

Workflow hàng ngày:
  git status            — Xem trạng thái thay đổi
  git add .             — Stage tất cả thay đổi
  git commit -m "message" — Tạo commit
  git push origin main  — Đẩy code lên GitHub
  git pull              — Cập nhật code mới nhất

Branching:
  git branch feature/ten-tinh-nang   — Tạo branch mới
  git checkout feature/ten-tinh-nang — Chuyển sang branch
  git merge feature/ten-tinh-nang    — Merge branch

Conventional Commits — chuẩn viết commit message:
  feat: thêm tính năng mới
  fix: sửa bug
  docs: cập nhật tài liệu
  style: thay đổi format code
  refactor: tái cấu trúc code`,
    date: "2025-02-10",
    category: "Công nghệ",
    author: "Ngô Hồ Tấn Toàn",
  },
  {
    slug: "typescript-vs-javascript",
    title: "TypeScript vs JavaScript — Nên chọn cái nào?",
    excerpt:
      "So sánh TypeScript và JavaScript, khi nào nên dùng TypeScript trong dự án.",
    content: `TypeScript là một superset của JavaScript, nghĩa là mọi code JavaScript đều
hợp lệ trong TypeScript. TypeScript thêm vào hệ thống kiểu tĩnh (static typing)
giúp phát hiện lỗi sớm hơn trong quá trình phát triển.

Ưu điểm của TypeScript:
- Phát hiện lỗi type ngay khi viết code (không cần chạy mới biết)
- Autocompletion và IntelliSense tốt hơn trong VS Code
- Code dễ đọc và bảo trì hơn với interface và type rõ ràng
- Bắt buộc trong các dự án lớn và team đông người

Ví dụ thực tế:
  // JavaScript — lỗi chỉ phát hiện khi chạy
  function greet(name) {
    return "Xin chào " + name.toUpperCase();
  }
  greet(123); // Lỗi runtime!

  // TypeScript — lỗi phát hiện ngay khi viết
  function greet(name: string): string {
    return "Xin chào " + name.toUpperCase();
  }
  greet(123); // Lỗi ngay lập tức: Argument of type 'number'...

Kết luận: Với dự án nhỏ hoặc mới học, JavaScript là đủ. Với dự án thực tế,
team hoặc production, hãy dùng TypeScript — bạn sẽ tiết kiệm rất nhiều
thời gian debug về sau.`,
    date: "2025-02-20",
    category: "Công nghệ",
    author: "Ngô Hồ Tấn Toàn",
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

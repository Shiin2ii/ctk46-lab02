const projects = [
  {
    title: "Website Portfolio",
    description: "Website cá nhân xây dựng bằng Next.JS và Tailwind CSS, bao gồm trang blog với dynamic routes.",
    tech: ["Next.JS", "Tailwind CSS", "TypeScript"],
    status: "Đang phát triển",
    github: "https://github.com/shiin2ii/portfolio",
  },
  {
    title: "Ứng dụng Quản lý Công việc",
    description: "Ứng dụng Todo App với React và Local Storage, hỗ trợ thêm, sửa, xóa và lọc công việc.",
    tech: ["React", "CSS Modules", "JavaScript"],
    status: "Hoàn thành",
    github: "https://github.com/shiin2ii/todo-app",
  },
  {
    title: "API RESTful",
    description: "API quản lý sản phẩm với Node.js và Express, tích hợp MongoDB và xác thực JWT.",
    tech: ["Node.js", "Express", "MongoDB"],
    status: "Hoàn thành",
    github: "https://github.com/shiin2ii/rest-api",
  },
  {
    title: "Chat Realtime",
    description: "Ứng dụng chat realtime với Socket.IO, hỗ trợ nhiều phòng chat và gửi file.",
    tech: ["React", "Socket.IO", "Node.js"],
    status: "Đang phát triển",
    github: "https://github.com/shiin2ii/chat-app",
  },
  {
    title: "Hệ thống Quản lý Sinh viên",
    description: "Ứng dụng quản lý sinh viên với đầy đủ chức năng CRUD, báo cáo và xuất Excel.",
    tech: ["React", "Node.js", "PostgreSQL"],
    status: "Hoàn thành",
    github: "https://github.com/shiin2ii/student-management",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Dự án</h1>
      <p className="text-gray-500 mb-8">Một số dự án tôi đã và đang thực hiện</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <span
                className={`text-xs px-2 py-1 rounded-full shrink-0 ml-2 ${
                  project.status === "Hoàn thành"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {project.status}
              </span>
            </div>
            <p className="text-gray-600 mb-4 flex-1">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
            >
              🔗 Xem trên GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

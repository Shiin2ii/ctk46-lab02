# CTK46 Lab02

Website portfolio cá nhân được xây dựng bằng Next.js, React, TypeScript và Tailwind CSS.

## Tính năng

- Trang chủ giới thiệu cá nhân và kỹ năng
- Trang giới thiệu, liên hệ và dự án
- Blog với dynamic routes
- Avatar cá nhân từ thư mục `public/images`
- Giao diện responsive cơ bản với Tailwind CSS

## Công nghệ sử dụng

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- PostCSS

## Cài đặt và chạy dự án

Yêu cầu: Node.js 18.18+ hoặc 20+

```bash
npm install
npm run dev
```

Sau khi chạy, mở:

```bash
http://localhost:3000
```

## Scripts

- `npm run dev`: chạy môi trường phát triển
- `npm run build`: build production
- `npm run start`: chạy bản build production
- `npm run lint`: chạy lint

## Cấu trúc thư mục chính

```text
src/
  app/
    about/
    blog/
    contact/
    projects/
    page.tsx
    layout.tsx
  components/
  data/
public/
  images/
```

## Tùy chỉnh avatar

Avatar đang được hiển thị tại file `src/app/page.tsx` bằng ảnh trong thư mục `public/images`.

Bạn có thể thay ảnh bằng cách:

1. Thêm file ảnh vào `public/images`
2. Cập nhật đường dẫn `src` trong `src/app/page.tsx`

Ví dụ:

```tsx
<Image src="/images/avatar.jpg" alt="Avatar" fill priority className="object-cover" />
```

## Tác giả

- GitHub: https://github.com/Shiin2ii

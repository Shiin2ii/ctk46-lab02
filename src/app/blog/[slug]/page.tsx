import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/data/posts";
import LikeButton from "@/components/like-button";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/blog"
        className="text-blue-600 hover:underline text-sm mb-6 inline-block"
      >
        ← Quay lại danh sách
      </Link>

      <article>
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
            {post.category}
          </span>
          <span className="text-sm text-gray-400">{post.date}</span>
          <span className="text-sm text-gray-400">✍️ {post.author}</span>
        </div>

        <h1 className="text-3xl font-bold mb-6">{post.title}</h1>

        <p className="text-gray-500 italic mb-6 border-l-4 border-blue-200 pl-4">
          {post.excerpt}
        </p>

        <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed mb-8">
          {post.content}
        </div>

        <div className="border-t pt-6 flex items-center justify-between flex-wrap gap-4">
          <LikeButton />
          <Link
            href="/blog"
            className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            ← Xem bài viết khác
          </Link>
        </div>
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

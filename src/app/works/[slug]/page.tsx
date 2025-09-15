// このページはサーバー側で静的に生成されます
import Image from "next/image";
import { FaGithub, FaLink } from "react-icons/fa";

// サンプルの全作品データ（実際はCMSやDBから取得）
const allWorks = [
  {
    slug: "ecommerce-site",
    title: "E-commerce Site",
    imageUrl: "/images/work1.jpg",
    description: "...",
    techStack: ["Next.js", "TypeScript", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    slug: "corporate-website",
    title: "Corporate Website",
    imageUrl: "/images/work2.jpg",
    description: "...",
    techStack: ["React", "Gatsby", "Contentful"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

// 表示するページのパスを事前に生成する
export async function generateStaticParams() {
  return allWorks.map((work) => ({
    slug: work.slug,
  }));
}

// params から slug を受け取り、該当する作品データを取得
const getWork = (slug: string) => {
  return allWorks.find((work) => work.slug === slug);
};

export default function WorkDetail({ params }: { params: { slug: string } }) {
  const work = getWork(params.slug);

  if (!work) {
    return <div>Work not found.</div>;
  }

  return (
    <div className="py-12">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-cyan-400">{work.title}</h1>
      
      <div className="flex space-x-4 mb-8">
        {work.liveUrl && (
          <a href={work.liveUrl} target="_blank" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
            <FaLink /> <span>Live Demo</span>
          </a>
        )}
        {work.githubUrl && (
          <a href={work.githubUrl} target="_blank" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
            <FaGithub /> <span>GitHub</span>
          </a>
        )}
      </div>

      <Image
        src={work.imageUrl}
        alt={work.title}
        width={1200}
        height={800}
        className="rounded-lg mb-8"
      />

      <div className="prose prose-invert max-w-full">
        <p>{work.description}</p>
        {/* ここにマークダウンなどで書いた詳細な説明を追加 */}
      </div>

      <div className="mt-8">
        <h3 className="text-2xl font-bold mb-4">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {work.techStack.map((tech) => (
            <span key={tech} className="bg-gray-700 text-cyan-300 px-3 py-1 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}